// Every Supabase query the app makes lives here, so pages stay simple
// and the next group can see the whole data layer in one file.
import { supabase } from '../supabaseClient'

export async function getProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle()

  if (error) throw error
  return data
}

export async function saveProfile(userId, fields) {
  // Only normalize an explicit null; partial updates must not erase a saved name.
  const profileFields = { ...fields }
  if (profileFields.display_name === null) profileFields.display_name = ''

  const { data, error } = await supabase
    .from('profiles')
    .upsert({ id: userId, ...profileFields })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getAllExercises() {
  const { data, error } = await supabase
    .from('exercises')
    .select('*')
    .order('name')

  if (error) throw error
  return data
}

export async function getExercisesByMuscle(muscleGroup) {
  const { data, error } = await supabase
    .from('exercises')
    .select('*')
    .eq('muscle_group', muscleGroup)
    .order('name')

  if (error) throw error
  return data
}

export async function getRoutine(routineId) {
  const { data, error } = await supabase
    .from('routines')
    .select('id, name, description, days_per_week, routine_days(day_number, label, routine_exercises(position, exercise_id))')
    .eq('id', routineId)
    .single()

  if (error) throw error
  return data
}

export async function saveWorkoutSession(
  profileId,
  startedAt,
  endedAt,
  workoutSplit,
  sessionId,
  onboardingSnapshot
) {
  const session = {
    profile_id: profileId,
    started_at: startedAt,
    ended_at: endedAt,
    workout_split: workoutSplit
  }

  // The workout screen supplies one ID and keeps it for every retry.
  // Existing callers can still let the database generate an ID.
  if (sessionId) session.id = sessionId

  // Save the onboarding answers used for this workout.
  if (onboardingSnapshot) {
    session.onboarding_snapshot = onboardingSnapshot
  }

  const { data, error } = await supabase
    .from('workout_sessions')
    .insert(session)
    .select()
    .single()

  if (!error) {
    if (!data) throw new Error('The database did not confirm the saved workout.')
    return data
  }

  // A previous request may have saved successfully even if its response
  // never reached the browser. Confirm that record instead of adding another.
  if (sessionId && error.code === '23505') {
    const { data: existing, error: lookupError } = await supabase
      .from('workout_sessions')
      .select('*')
      .eq('id', sessionId)
      .eq('profile_id', profileId)
      .maybeSingle()

    if (lookupError) throw lookupError
    if (existing) return existing
  }

  throw error
}