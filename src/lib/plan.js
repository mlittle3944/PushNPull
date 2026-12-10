// Workout-plan logic. Pure functions only (no Supabase, no React), so it's easy to test.

export const GOALS = [
  { value: 'build_muscle', label: 'Build muscle' },
  { value: 'get_stronger', label: 'Get stronger' },
  { value: 'lose_fat', label: 'Lose fat' },
  { value: 'general_fitness', label: 'Get healthier overall' },
]

export const EXPERIENCE = [
  { value: 'new', label: "I'm brand new to the gym" },
  { value: 'some', label: "I've lifted a few times before" },
]

export const EQUIPMENT = [
  { value: 'machines', label: 'Machines' },
  { value: 'dumbbells', label: 'Dumbbells' },
  { value: 'cables', label: 'Cable station' },
  { value: 'bodyweight', label: 'Bodyweight (mat space)' },
]

export const DAYS_PER_WEEK = [2, 3, 4, 5, 6]

export const MUSCLE_GROUPS = ['chest', 'back', 'legs', 'glutes', 'shoulders', 'arms', 'core']

export function labelFor(options, value) {
  return options.find((o) => o.value === value)?.label ?? value
}

/**
 * Pick a routine id (matches `routines.id` in supabase/seed.sql).
 * Fewer days → full body. 4 days, or brand new → upper/lower. 5+ days → push/pull/legs.
 */
export function pickRoutineId({ days_per_week, experience }) {
  if (!Number.isInteger(days_per_week) || days_per_week < 2 || days_per_week > 6) {
    throw new RangeError('Days per week must be between 2 and 6')
  }

  if (days_per_week <= 3) return 'full_body_3'
  if (days_per_week === 4 || experience === 'new') return 'upper_lower_4'
  return 'push_pull_legs'
}

/**
 * Adjust sets/reps/rest for the user's who want to get stronger
 * Reduce the sets per each workout by 4 for non-compound exercises that are non-timed
 * Timed exercises stay unchanged.
 */
function reduceReps(reps) {
  if (reps.includes('sec')) {
    return reps
  }

  const numbers = reps.match(/\d+/g)

  if (!numbers) {
    return reps
  }

  const reducedNumbers = numbers.map((number) =>
    Math.max(1, Number(number) - 4)
  )

  let index = 0

  return reps.replace(/\d+/g, () => {
    const newNumber = reducedNumbers[index]
    index += 1
    return newNumber
  })
}

/**
 * Adjust sets/reps/rest for the user's goal.
 * Timed exercises stay unchanged.
 */
export function prescribe(exercise, goal, experience) {
  const base = {
    sets: exercise.sets,
    reps: exercise.reps,
    rest_seconds: exercise.rest_seconds,
  }

  if (exercise.reps.includes('sec')) return base

  const shorterRest =
    experience === 'some'
      ? Math.max(30, exercise.rest_seconds - 15)
      : exercise.rest_seconds

  switch (goal) {
    case 'get_stronger':
      return experience === 'some'
        ? {
            ...base,
            reps: exercise.is_compound
              ? '6-8'
              : reduceReps(base.reps),
          }
        : base

    case 'lose_fat':
      return experience === 'some'
        ? {
            ...base,
            reps: base.reps.includes('each')
              ? base.reps
              : '12-15',
            rest_seconds: shorterRest,
          }
        : base

    case 'build_muscle':
      return experience === 'some'
        ? { ...base, sets: base.sets + 1 }
        : base

    case 'general_fitness':
    default:
      return base
  }
}
/**
 * Add advice for those who are more experienced.
 */
export function goalMessage(goal, experience) {
  if (goal === 'get_stronger' && experience === 'some') {
    return 'Make sure that you adjust the weight over time so that you are struggling during the last rep.'
  }

  if (goal === 'general_fitness') {
    return 'Slow down the tempo and ensure that you have a clean form to target the correct muscle(s). Consider switching your goal in the onboarding once the workout becomes easy.'
  }

  return null
}

/**
 * If the user doesn't use this exercise's equipment, swap in another exercise for the
 * same muscle group that they can do. Bodyweight is always available.
 * `used` is the set of exercise ids already in today's workout, so we don't repeat one.
 */
export function chooseExercise(exercise, allExercises, equipment = [], used = new Set()) {
  const available = new Set([...equipment, 'bodyweight'])
  if (available.has(exercise.equipment) && !used.has(exercise.id)) {
    return { exercise, swappedFrom: null, missingEquipment: false }
  }
  const alternative = allExercises.find(
    (e) =>
      e.muscle_group === exercise.muscle_group &&
      e.id !== exercise.id &&
      !used.has(e.id) &&
      available.has(e.equipment),
  )
  if (alternative) return { exercise: alternative, swappedFrom: exercise, missingEquipment: false }
  return { exercise, swappedFrom: null, missingEquipment: !available.has(exercise.equipment) }
}

/**
 * Turn a routine (from Supabase, with nested routine_days → routine_exercises) into
 * the list of workout days the app shows, personalised for the profile.
 */
export function buildPlan(routine, allExercises, profile) {
  const byId = new Map(allExercises.map((e) => [e.id, e]))
  const days = [...(routine?.routine_days ?? [])].sort((a, b) => a.day_number - b.day_number)
  const usedDefaultEquipment = (profile?.equipment ?? []).length === 0
  return days.map((day) => {
    const used = new Set()
    const steps = [...(day.routine_exercises ?? [])]
      .sort((a, b) => a.position - b.position)
      .map((slot) => byId.get(slot.exercise_id))
      .filter(Boolean)
      .map((original) => {
        const { exercise, swappedFrom, missingEquipment } = chooseExercise(
          original,
          allExercises,
          profile?.equipment ?? [],
          used,
        )
        used.add(exercise.id)
        return {
          ...exercise,
          ...prescribe(exercise, profile?.goal, profile?.experience),
          swappedFrom: swappedFrom?.name ?? null,
          missingEquipment, usedDefaultEquipment,
          goalMessage: goalMessage(profile?.goal, profile?.experience),
        }
      })
    return { dayNumber: day.day_number, label: day.label, steps }
  })
}

/** 90 → "1 min 30 sec", 60 → "1 min", 45 → "45 sec" */

export function formatRest(seconds) {
  if (typeof seconds !== 'number' || !Number.isFinite(seconds)) {
    throw new RangeError('Rest time must be a finite number')
  }

  const totalSeconds = Math.max(0, seconds)
  const min = Math.floor(totalSeconds / 60)
  const sec = totalSeconds % 60

  if (min && sec) return `${min} min ${sec} sec`
  if (min) return `${min} min`
  return `${sec} sec`
}