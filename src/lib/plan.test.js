import { describe, it, expect } from 'vitest'
import { pickRoutineId, prescribe, goalMessage, chooseExercise, buildPlan, formatRest } from './plan'

const ex = (id, muscle_group, equipment, extra = {}) => ({
  id,
  name: id,
  muscle_group,
  equipment,
  is_compound: true,
  sets: 3,
  reps: '8-12',
  rest_seconds: 90,
  form_cue: '',
  ...extra,
})

const catalog = [
  ex('goblet_squat', 'legs', 'dumbbells'),
  ex('leg_press', 'legs', 'machines'),
  ex('bodyweight_squat', 'legs', 'bodyweight'),
  ex('lat_pulldown', 'back', 'cables'),
  ex('plank', 'core', 'bodyweight', { reps: '20-40 sec', rest_seconds: 45, is_compound: false }),
]

describe('pickRoutineId', () => {
  it('gives full body for 2-3 days', () => {
    expect(pickRoutineId({ days_per_week: 2, experience: 'some' })).toBe('full_body_3')
    expect(pickRoutineId({ days_per_week: 3, experience: 'new' })).toBe('full_body_3')
  })
  it('gives upper/lower for 4 days', () => {
    expect(pickRoutineId({ days_per_week: 4, experience: 'some' })).toBe('upper_lower_4')
  })
  it('keeps brand-new lifters on upper/lower even at 5+ days', () => {
    expect(pickRoutineId({ days_per_week: 6, experience: 'new' })).toBe('upper_lower_4')
  })
  it('gives push/pull/legs for 5+ days with some experience', () => {
    expect(pickRoutineId({ days_per_week: 5, experience: 'some' })).toBe('push_pull_legs')
  })
})

describe('prescribe', () => {
  it('lowers reps for those with some experience and select the goal of getting stronger', () => {
    expect(prescribe(catalog[1], 'get_stronger', 'some')).toEqual({ sets: 3, reps: '6-8', rest_seconds: 90 })
  })

  it('Keeps the reps default for a user with no experience and select the goal of getting stronger', () => {
    expect(prescribe(catalog[1], 'get_stronger', 'new')).toEqual({ sets: 3, reps: '8-12', rest_seconds: 90 })
  })

  it('Reduces rest time for those with some experience and select the goal of losing fat ', () => {
    expect(prescribe(catalog[1], 'lose_fat', 'some')).toEqual({ sets: 3, reps: '12-15', rest_seconds: 75 })
  })

  it('Keeps the rest time default for a user with no experience and select the goal of losing fat', () => {
    expect(prescribe(catalog[1], 'lose_fat', 'new')).toEqual({ sets: 3, reps: '8-12', rest_seconds: 90 })
  })

  it('Adds a set for those with some experience and select the goal of building muscle ', () => {
    expect(prescribe(catalog[1], 'build_muscle', 'some')).toEqual({ sets: 4, reps: '8-12', rest_seconds: 90 })
  })

  it('Keeps the sets default for a user with no experience and select the goal of building muscle', () => {
    expect(prescribe(catalog[1], 'build_muscle', 'new')).toEqual({ sets: 3, reps: '8-12', rest_seconds: 90 })
  })
  
  it('Reduces non-compound reps by 4 for those with some experience and select the goal of getting stronger', () => {
    const nonCompoundExercise = { ...catalog[1], is_compound: false, reps: '10-15' }
    expect(prescribe(nonCompoundExercise, 'get_stronger', 'some')).toEqual({ sets: 3, reps: '6-11', rest_seconds: 90 })
  })

  it('Reduces per-side reps by 4 for those with some experience and select the goal of getting stronger', () => {
    const perSideExercise = { ...catalog[1], is_compound: false, reps: '8 each side' }
    expect(prescribe(perSideExercise, 'get_stronger', 'some')).toEqual({ sets: 3, reps: '4 each side', rest_seconds: 90 })
  })

  it('Keeps timed reps unchanged for those with some experience and select the goal of getting stronger', () => {
    expect(prescribe(catalog[4], 'get_stronger', 'some')).toEqual({ sets: 3, reps: '20-40 sec', rest_seconds: 45 })
  })

  it('Keeps non-compound reps default for a user with no experience and select the goal of getting stronger', () => {
    const nonCompoundExercise = { ...catalog[1], is_compound: false, reps: '10-15' }
    expect(prescribe(nonCompoundExercise, 'get_stronger', 'new')).toEqual({ sets: 3, reps: '10-15', rest_seconds: 90 })
  })
})

describe('goalMessage', () => {
  it('For users who choose some experience, it shows the message with advice', () => {
    expect(goalMessage('get_stronger', 'some')).toBe('Make sure that you adjust the weight over time so that you are struggling during the last rep.')
  })

  it('For users who choose some experience, it shows the message with advice', () => {
    expect(goalMessage('general_fitness', 'new')).toBe('Slow down the tempo and ensure that you have a clean form to target the correct muscle(s). Consider switching your goal in the onboarding once the workout becomes easy.')
  })

  it('The goal message is not being shown to users who choose that they are new to the gym.', () => {
    expect(goalMessage('get_stronger', 'new')).toBeNull()
  })

  it('The goal message is not being shown to those who do not have the goal to get stronger or get healthier overall.', () => {
    expect(goalMessage('lose_fat', 'some')).toBeNull()
  })
})

describe('chooseExercise', () => {
  it('keeps the exercise when the user has the equipment', () => {
    expect(chooseExercise(catalog[0], catalog, ['dumbbells']).exercise.id).toBe('goblet_squat')
  })
  it('swaps to an available exercise for the same muscle', () => {
    const result = chooseExercise(catalog[0], catalog, ['machines'])
    expect(result.exercise.id).toBe('leg_press')
    expect(result.swappedFrom.id).toBe('goblet_squat')
  })
  it('flags missing equipment when nothing else fits', () => {
    const result = chooseExercise(catalog[3], catalog, [])
    expect(result.exercise.id).toBe('lat_pulldown')
    expect(result.missingEquipment).toBe(true)
  })
})

describe('buildPlan', () => {
  const routine = {
    routine_days: [
      {
        day_number: 2,
        label: 'B',
        routine_exercises: [{ position: 1, exercise_id: 'plank' }],
      },
      {
        day_number: 1,
        label: 'A',
        routine_exercises: [
          { position: 2, exercise_id: 'leg_press' },
          { position: 1, exercise_id: 'goblet_squat' },
        ],
      },
    ],
  }

  it('sorts days and exercises and never repeats an exercise in a day', () => {
    const plan = buildPlan(routine, catalog, { equipment: [], goal: 'build_muscle' })
    expect(plan.map((d) => d.label)).toEqual(['A', 'B'])
    // Both leg moves need equipment the user doesn't have; the second can't reuse the first swap.
    expect(plan[0].steps.map((s) => s.id)).toEqual(['bodyweight_squat', 'leg_press'])
    expect(plan[0].steps[0].usedDefaultEquipment).toBe(true)
    expect(plan[0].steps[1].missingEquipment).toBe(true)
  })
})

describe('formatRest', () => {
  it('formats seconds for people', () => {
    expect(formatRest(90)).toBe('1 min 30 sec')
    expect(formatRest(60)).toBe('1 min')
    expect(formatRest(45)).toBe('45 sec')
  })

  it('rejects invalid rest time inputs', () => {
    expect(() => formatRest(undefined)).toThrow(RangeError)
    expect(() => formatRest(null)).toThrow(RangeError)
    expect(() => formatRest(NaN)).toThrow(RangeError)
    expect(() => formatRest('invalid')).toThrow(RangeError)
  })
})

describe('PR4 edge-case tests', () => {
  it('rejects zero workout days', () => {
    expect(() =>
        pickRoutineId({
          days_per_week: 0,
          experience: 'new'
        })
    ).toThrow(RangeError)
  })


  it('rejects negative workout days', () => {
    expect(() =>
        pickRoutineId({
          days_per_week: -1,
          experience: 'new'
        })
    ).toThrow(RangeError)
  })

  it('rejects seven workout days', () => {
    expect(() =>
        pickRoutineId({
          days_per_week: 7,
          experience: 'some'
        })
    ).toThrow(RangeError)
  })
  it('checks zero seconds of rest', () => {
    const result = formatRest(0)
    expect(result).toBe('0 sec')
  })
  
  it('checks negative rest time', () => {
    const result = formatRest(-10)
    expect(result).toBe('0 sec')
  })

  it('formats negative rest time correctly', () => {
    expect(formatRest(-10)).toBe('0 sec')
  })
})
describe('PR4 edge-case tests', () => {
  it('rejects zero workout days', () => {
    expect(() =>
        pickRoutineId({
          days_per_week: 0,
          experience: 'new'
        })
    ).toThrow(RangeError)
  })


  it('rejects negative workout days', () => {
    expect(() =>
        pickRoutineId({
          days_per_week: -1,
          experience: 'new'
        })
    ).toThrow(RangeError)
  })

  it('rejects seven workout days', () => {
    expect(() =>
        pickRoutineId({
          days_per_week: 7,
          experience: 'some'
        })
    ).toThrow(RangeError)
  })
  it('checks zero seconds of rest', () => {
    const result = formatRest(0)

    expect(result).toBe('0 sec')
  })

  it('checks negative rest time', () => {
    const result = formatRest(-10)

      expect(result).toBe('0 sec')
  })
})

  it('formats negative rest time correctly', () => {
      expect(formatRest(-10)).toBe('0 sec')
  })
