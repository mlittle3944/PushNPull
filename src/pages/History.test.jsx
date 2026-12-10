import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { HistoryTable, HistoryControls } from './History'

describe('Workout History', () => {
  it('Acceptance Criteron 2: render multiple completed workout sessions from the same day with onboarding values', () => {
  const sessions = [
    {
      id: 'session-1',
      started_at: '2026-12-09T18:00:00Z',
      ended_at: '2026-12-09T18:30:00Z',
      workout_split: 'Upper',
      onboarding_snapshot: {
        goal: 'build_muscle',
        experience: 'new',
      },
    },
    {
      id: 'session-2',
      started_at: '2026-12-09T20:00:00Z',
      ended_at: '2026-12-09T20:45:00Z',
      workout_split: 'Lower',
      onboarding_snapshot: {
        goal: 'get_stronger',
        experience: 'some',
      },
    },
  ]

  const html = renderToStaticMarkup(
    <HistoryTable sessions={sessions} />,
  )

    // Both same-day workouts are rendered independently.
    expect(html).toContain('Upper')
    expect(html).toContain('Lower')

    // Their saved onboarding values are displayed independently.
    expect(html).toContain('build_muscle')
    expect(html).toContain('get_stronger')
    expect(html).toContain('new')
    expect(html).toContain('some')

    // Their saved durations are displayed.
    expect(html).toContain('30 min')
    expect(html).toContain('45 min')

    // Required history fields are present.
    expect(html).toContain('Date')
    expect(html).toContain('Workout')
    expect(html).toContain('Goal')
    expect(html).toContain('Experience')
    expect(html).toContain('Duration')
  })
})

it('Acceptance Criterion 3: provide workout history sorting, filtering, and pagination ui elements', () => {
  const html = renderToStaticMarkup(
    <HistoryControls
      splits={['Upper', 'Lower']}
      splitFilter="all"
      dateFilter=""
      sortAscending={false}
      page={1}
      pageCount={3}
    />
  )

  expect(html).toContain('All workouts')
  expect(html).toContain('Upper')
  expect(html).toContain('Lower')
  expect(html).toContain('type="date"')
  expect(html).toContain('Date ↓')
  expect(html).toContain('Previous')
  expect(html).toContain('Next')
  expect(html).toContain('Page 1 of 3')
})
