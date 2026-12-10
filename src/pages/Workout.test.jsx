// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen
} from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Workout from './Workout'

const mocks = vi.hoisted(() => ({
  useAuth: vi.fn(),
  usePlan: vi.fn(),
  saveWorkoutSession: vi.fn()
}))

vi.mock('../auth/AuthContext', () => ({
  useAuth: mocks.useAuth
}))

vi.mock('../lib/usePlan', () => ({
  usePlan: mocks.usePlan
}))

vi.mock('../lib/api', () => ({
  saveWorkoutSession: mocks.saveWorkoutSession
}))

const sessionId = '12345678-1234-4234-8234-123456789abc'

function makeWorkout() {
  return {
    dayNumber: 1,
    label: 'Push',
    steps: [
      {
        name: 'Push-up',
        muscle_group: 'chest',
        sets: 3,
        reps: '8-12',
        rest_seconds: 60,
        form_cue: 'Keep your body straight.',
        equipment: 'bodyweight'
      },
      {
        name: 'Pike push-up',
        muscle_group: 'shoulders',
        sets: 3,
        reps: '8-12',
        rest_seconds: 60,
        form_cue: 'Lower your head slowly.',
        equipment: 'bodyweight'
      }
    ]
  }
}

function renderWorkout() {
  return render(
    <MemoryRouter initialEntries={['/workout/1']}>
      <Routes>
        <Route path="/workout/:day" element={<Workout />} />
      </Routes>
    </MemoryRouter>
  )
}

function reachFinish() {
  fireEvent.click(screen.getByRole('button', { name: 'Next exercise' }))
  return screen.getByRole('button', { name: 'Finish' })
}

function pendingSave() {
  let resolve
  const promise = new Promise((done) => {
    resolve = done
  })
  return { promise, resolve }
}

beforeEach(() => {
  vi.resetAllMocks()

  mocks.useAuth.mockReturnValue({
    user: { id: 'user-1' },
    profile: { id: 'user-1' }
  })

  mocks.usePlan.mockReturnValue({
    days: [makeWorkout()],
    loading: false,
    error: null
  })

  vi.spyOn(crypto, 'randomUUID').mockReturnValue(sessionId)
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('Workout completion', () => {
  it('does not save while moving between exercises', () => {
    renderWorkout()

    expect(
      screen.getByRole('heading', { name: 'Push-up' })
    ).toBeTruthy()

    reachFinish()

    expect(
      screen.getByRole('heading', { name: 'Pike push-up' })
    ).toBeTruthy()
    expect(mocks.saveWorkoutSession).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('button', { name: 'Back' }))

    expect(
      screen.getByRole('heading', { name: 'Push-up' })
    ).toBeTruthy()
    expect(mocks.saveWorkoutSession).not.toHaveBeenCalled()
  })

  it('waits for save confirmation before showing success', async () => {
    const pending = pendingSave()
    mocks.saveWorkoutSession.mockReturnValue(pending.promise)

    const beforeStart = Date.now()
    renderWorkout()
    const afterStart = Date.now()

    fireEvent.click(reachFinish())

    expect(screen.getByRole('status').textContent).toContain(
      'Saving your workout'
    )
    expect(
      screen.queryByRole('heading', { name: 'Workout done' })
    ).toBeNull()
    expect(
      screen.getByRole('button', { name: 'Saving…' }).disabled
    ).toBe(true)

    expect(mocks.saveWorkoutSession).toHaveBeenCalledTimes(1)

    const [profileId, startedAt, endedAt, split, id] =
      mocks.saveWorkoutSession.mock.calls[0]

    expect(profileId).toBe('user-1')
    expect(split).toBe('Push')
    expect(id).toBe(sessionId)
    expect(Date.parse(startedAt)).toBeGreaterThanOrEqual(beforeStart)
    expect(Date.parse(startedAt)).toBeLessThanOrEqual(afterStart)
    expect(Date.parse(endedAt)).toBeGreaterThanOrEqual(
      Date.parse(startedAt)
    )

    await act(async () => {
      pending.resolve({ id: sessionId })
      await pending.promise
    })

    expect(
      screen.getByRole('heading', { name: 'Workout done' })
    ).toBeTruthy()
    expect(screen.getByRole('status').textContent).toContain(
      'Your workout was saved'
    )
    expect(
      screen.getByRole('link', {
        name: 'View workout history'
      }).getAttribute('href')
    ).toBe('/history')
  })

  it('shows a save error and retries with the same ID and timestamps', async () => {
    mocks.saveWorkoutSession
      .mockRejectedValueOnce(new Error('Network unavailable'))
      .mockResolvedValueOnce({ id: sessionId })

    renderWorkout()
    fireEvent.click(reachFinish())

    const alert = await screen.findByRole('alert')

    expect(alert.textContent).toContain(
      'We could not confirm that your workout was saved'
    )
    expect(
      screen.queryByRole('heading', { name: 'Workout done' })
    ).toBeNull()
    expect(
      screen.getByRole('button', { name: 'Back' }).disabled
    ).toBe(true)

    const firstAttempt = [...mocks.saveWorkoutSession.mock.calls[0]]

    fireEvent.click(screen.getByRole('button', { name: 'Retry save' }))

    await screen.findByRole('heading', { name: 'Workout done' })

    expect(mocks.saveWorkoutSession).toHaveBeenCalledTimes(2)
    expect(mocks.saveWorkoutSession.mock.calls[1]).toEqual(firstAttempt)
    expect(crypto.randomUUID).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('sends only one request for repeated Finish clicks', async () => {
    const pending = pendingSave()
    mocks.saveWorkoutSession.mockReturnValue(pending.promise)

    renderWorkout()
    const finish = reachFinish()

    // Dispatch both clicks before React completes its next render.
    act(() => {
      finish.click()
      finish.click()
    })

    expect(mocks.saveWorkoutSession).toHaveBeenCalledTimes(1)
    expect(
      screen.getByRole('button', { name: 'Saving…' }).disabled
    ).toBe(true)

    await act(async () => {
      pending.resolve({ id: sessionId })
      await pending.promise
    })

    expect(
      screen.getByRole('heading', { name: 'Workout done' })
    ).toBeTruthy()
    expect(mocks.saveWorkoutSession).toHaveBeenCalledTimes(1)
  })

  it('does not allow a signed-out user to start or save', () => {
    mocks.useAuth.mockReturnValue({
      user: null,
      profile: null
    })

    renderWorkout()

    expect(
      screen.getByRole('link', { name: 'sign in' }).getAttribute('href')
    ).toBe('/login')
    expect(screen.queryByRole('button', { name: 'Finish' })).toBeNull()
    expect(mocks.saveWorkoutSession).not.toHaveBeenCalled()
  })

  it('does not offer to save a workout with no exercises', () => {
    mocks.usePlan.mockReturnValue({
      days: [{ dayNumber: 1, label: 'Push', steps: [] }],
      loading: false,
      error: null
    })

    renderWorkout()

    expect(
      screen.getByText('This workout has no exercises yet.')
    ).toBeTruthy()
    expect(screen.queryByRole('button', { name: 'Finish' })).toBeNull()
    expect(mocks.saveWorkoutSession).not.toHaveBeenCalled()
  })
})