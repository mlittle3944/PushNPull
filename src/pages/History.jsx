import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { supabase } from '../supabaseClient'

const PAGE_SIZE = 10

export function HistoryTable({ sessions }) {
  function formatDuration(session) {
    const milliseconds =
      new Date(session.ended_at) - new Date(session.started_at)

    return `${Math.round(milliseconds / 60000)} min`
  }

  return (
    <div className="card">
      <table className="history-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Workout</th>
            <th>Goal</th>
            <th>Experience</th>
            <th>Duration</th>
          </tr>
        </thead>

        <tbody>
          {sessions.map((session) => (
            <tr key={session.id}>
              <td>{new Date(session.ended_at).toLocaleDateString()}</td>
              <td>{session.workout_split || '—'}</td>
              <td>{session.onboarding_snapshot?.goal || '—'}</td>
              <td>{session.onboarding_snapshot?.experience || '—'}</td>
              <td>{formatDuration(session)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {sessions.length === 0 && (
        <p className="muted">No workouts found.</p>
      )}
    </div>
  )
}

export function HistoryControls({
  splits,
  splitFilter,
  dateFilter,
  sortAscending,
  page,
  pageCount,
  onSplitChange = () => {},
  onDateChange = () => {},
  onSortChange = () => {},
  onPrevious = () => {},
  onNext = () => {},
}) {
  return (
    <>
      <div className="card">
        <div className="history-filters">
          <label>
            Workout
            <select
              value={splitFilter}
              onChange={(event) => onSplitChange(event.target.value)}
            >
              <option value="all">All workouts</option>

              {splits.map((split) => (
                <option key={split} value={split}>
                  {split}
                </option>
              ))}
            </select>
          </label>

          <label>
            Date
            <input
              type="date"
              value={dateFilter}
              onChange={(event) => onDateChange(event.target.value)}
            />
          </label>

          <button
            type="button"
            onClick={onSortChange}
          >
            Date {sortAscending ? '↑' : '↓'}
          </button>
        </div>
      </div>

      <div className="history-pages">
        <button
          type="button"
          disabled={page === 1}
          onClick={onPrevious}
        >
          Previous
        </button>

        <span>
          Page {page} of {pageCount}
        </span>

        <button
          type="button"
          disabled={page === pageCount}
          onClick={onNext}
        >
          Next
        </button>
      </div>
    </>
  )
}

export default function History() {
  const { user } = useAuth()

  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [sortAscending, setSortAscending] = useState(false)
  const [splitFilter, setSplitFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('')
  const [page, setPage] = useState(1)

  useEffect(() => {
    async function loadHistory() {
      setLoading(true)

      const { data, error } = await supabase
        .from('workout_sessions')
        .select('id, profile_id, started_at, ended_at, workout_split, onboarding_snapshot')
        .eq('profile_id', user.id)

      if (error) {
        setError(error)
      } else {
        setSessions(data ?? [])
      }

      setLoading(false)
    }

    if (user) loadHistory()
  }, [user])

  const splits = useMemo(
    () => [...new Set(sessions.map((session) => session.workout_split).filter(Boolean))],
    [sessions],
  )

  const filteredSessions = useMemo(() => {
    return sessions
      .filter(
        (session) =>
          splitFilter === 'all' || session.workout_split === splitFilter,
      )
      .filter(
        (session) =>
          !dateFilter ||
          new Date(session.ended_at).toLocaleDateString('en-CA') === dateFilter,
      )
      .sort((a, b) => {
        const difference =
          new Date(a.ended_at).getTime() - new Date(b.ended_at).getTime()

        return sortAscending ? difference : -difference
      })
  }, [sessions, splitFilter, dateFilter, sortAscending])

  const pageCount = Math.max(
    1,
    Math.ceil(filteredSessions.length / PAGE_SIZE),
  )

  const visibleSessions = filteredSessions.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  )

  function changeFilter(setter, value) {
    setter(value)
    setPage(1)
  }

  if (loading) {
    return <p className="status">Loading workout history…</p>
  }

  if (error) {
    return <p className="error">Couldn't load workout history: {error.message}</p>
  }

  return (
    <section className="stack">
      <div>
        <h1>Workout History</h1>
        <p className="muted">Your completed workout sessions.</p>
      </div>

      <HistoryControls
        splits={splits}
        splitFilter={splitFilter}
        dateFilter={dateFilter}
        sortAscending={sortAscending}
        page={page}
        pageCount={pageCount}
        onSplitChange={(value) =>
          changeFilter(setSplitFilter, value)
        }
        onDateChange={(value) =>
          changeFilter(setDateFilter, value)
        }
        onSortChange={() =>
          setSortAscending((current) => !current)
        }
        onPrevious={() =>
          setPage((current) => current - 1)
        }
        onNext={() =>
          setPage((current) => current + 1)
        }
      />
      <HistoryTable sessions={visibleSessions} />
    
    </section>

  )
}
