import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { saveWorkoutSession } from '../lib/api'
import { usePlan } from '../lib/usePlan'
import { EQUIPMENT, formatRest, labelFor } from '../lib/plan'

// Show one exercise at a time.
export default function Workout() {
  const { day } = useParams()
  const { user, profile } = useAuth()
  const { days, loading, error } = usePlan(profile)

  if (loading) return <p className="status">Loading workout…</p>
  if (error) {
    return (
      <p className="error">
        Couldn't load this workout: {error.message}
      </p>
    )
  }

  const workout = days?.find((d) => String(d.dayNumber) === day)

  if (!workout) {
    return (
      <p className="error">
        That workout doesn't exist. <Link to="/">Back to my plan</Link>
      </p>
    )
  }

  if (!user?.id) {
    return (
      <p className="error">
        Please <Link to="/login">sign in</Link> before starting a workout.
      </p>
    )
  }

  return (
    <WorkoutSteps
      key={`${user.id}:${workout.dayNumber}`}
      workout={workout}
      profileId={user.id}
      profile={profile}
    />
  )
}

function WorkoutSteps({ workout, profileId, profile }) {
  const [index, setIndex] = useState(0)
  const [startedAt] = useState(() => new Date().toISOString())
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [completionStarted, setCompletionStarted] = useState(false)

  const requestInFlight = useRef(false)
  const completedSession = useRef(null)

  const total = workout.steps.length

  async function finishWorkout() {
    // A ref blocks rapid clicks before React updates the disabled button.
    if (requestInFlight.current || saved) return

    requestInFlight.current = true
    setSaving(true)
    setSaveError('')
    setCompletionStarted(true)

    try {
      // Capture these values once. A retry represents the same workout.
      if (!completedSession.current) {
        completedSession.current = {
          id: crypto.randomUUID(),
          profileId,
          startedAt,
          endedAt: new Date().toISOString(),
          workoutSplit: workout.label,
          onboardingSnapshot: {
            goal: profile?.goal ?? null,
            experience: profile?.experience ?? null,
            days_per_week: profile?.days_per_week ?? null,
            equipment: profile?.equipment ?? [],
            routine_id: profile?.routine_id ?? null,
          },
        }
      }

      const session = completedSession.current

      await saveWorkoutSession(
        session.profileId,
        session.startedAt,
        session.endedAt,
        session.workoutSplit,
        session.id,
        session.onboardingSnapshot,
      )

      setSaved(true)
    } catch {
      setSaveError(
        'We could not confirm that your workout was saved. Stay on this page and try again.'
      )
    } finally {
      requestInFlight.current = false
      setSaving(false)
    }
  }

  if (total === 0) {
    return <p className="muted">This workout has no exercises yet.</p>
  }

  if (saved) {
    return (
      <section className="card narrow center">
        <p className="eyebrow">{workout.label}</p>
        <h1>Workout done</h1>
        <p role="status">Your workout was saved to your history.</p>
        <p className="muted">
          Nice work showing up. Consistency beats intensity.
        </p>
        <Link className="button primary" to="/history">
          View workout history
        </Link>
        <p>
          <Link to="/">Back to my plan</Link>
        </p>
      </section>
    )
  }

  const step = workout.steps[index]
  const lastExercise = index === total - 1

  return (
    <section className="stack" aria-busy={saving}>
      <div className="progress-head">
        <p className="eyebrow">
          {workout.label} · Exercise {index + 1} of {total}
        </p>
        <div className="progress" aria-hidden="true">
          <div style={{ width: `${((index + 1) / total) * 100}%` }} />
        </div>
      </div>

      <article className="card exercise">
        <p className="tag">{step.muscle_group}</p>
        <h1>{step.name}</h1>

        <dl className="prescription">
          <div>
            <dt>Sets</dt>
            <dd>{step.sets}</dd>
          </div>
          <div>
            <dt>Reps</dt>
            <dd>{step.reps}</dd>
          </div>
          <div>
            <dt>Rest</dt>
            <dd>{formatRest(step.rest_seconds)}</dd>
          </div>
        </dl>

        <h2 className="small-heading">How to do it</h2>
        <p>{step.form_cue}</p>

        {step.goalMessage && (
          <p className="notice">{step.goalMessage}</p>
        )}

        <p className="muted">
          Equipment: {labelFor(EQUIPMENT, step.equipment)}
        </p>

        {step.usedDefaultEquipment && (
          <p className="notice">
            No equipment was selected, so we used bodyweight exercises
            as the default equipment configuration.
          </p>
        )}

        {!step.usedDefaultEquipment && step.swappedFrom && (
          <p className="notice">
            Swapped in for {step.swappedFrom} to match the equipment you picked.
          </p>
        )}

        {!step.usedDefaultEquipment && step.missingEquipment && (
          <p className="notice">
            This one uses equipment you didn't pick. Try it with help
            from ARC staff, or skip it.
          </p>
        )}
      </article>

      {saving && <p role="status">Saving your workout…</p>}

      {saveError && (
        <p className="error" role="alert">
          {saveError}
        </p>
      )}

      <div className="step-buttons">
        <button
          type="button"
          disabled={index === 0 || saving || completionStarted}
          onClick={() => setIndex((current) => current - 1)}
        >
          Back
        </button>

        <button
          type="button"
          className="primary"
          disabled={saving}
          onClick={
            lastExercise
              ? finishWorkout
              : () => setIndex((current) => Math.min(current + 1, total - 1))
          }
        >
          {saving
            ? 'Saving…'
            : saveError
              ? 'Retry save'
              : lastExercise
                ? 'Finish'
                : 'Next exercise'}
        </button>
      </div>
    </section>
  )
}