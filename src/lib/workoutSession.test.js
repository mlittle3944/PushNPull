import { beforeEach, describe, expect, it, vi } from 'vitest'
import { saveWorkoutSession } from './api'

const mocks = vi.hoisted(() => ({
  from: vi.fn(),
  insert: vi.fn(),
  select: vi.fn(),
  single: vi.fn(),
  eq: vi.fn(),
  maybeSingle: vi.fn()
}))

vi.mock('../supabaseClient', () => ({
  supabase: { from: mocks.from }
}))

const session = {
  id: '12345678-1234-4234-8234-123456789abc',
  profile_id: 'user-1',
  started_at: '2026-12-09T10:00:00Z',
  ended_at: '2026-12-09T10:30:00Z',
  workout_split: 'Push'
}

function saveSession() {
  return saveWorkoutSession(
    session.profile_id,
    session.started_at,
    session.ended_at,
    session.workout_split,
    session.id
  )
}

beforeEach(() => {
  vi.resetAllMocks()

  const query = {
    insert: mocks.insert,
    select: mocks.select,
    single: mocks.single,
    eq: mocks.eq,
    maybeSingle: mocks.maybeSingle
  }

  mocks.from.mockReturnValue(query)
  mocks.insert.mockReturnValue(query)
  mocks.select.mockReturnValue(query)
  mocks.eq.mockReturnValue(query)
})

describe('Workout session save and retry', () => {
  it('includes the session ID supplied by the workout screen', async () => {
    mocks.single.mockResolvedValue({
      data: session,
      error: null
    })

    const result = await saveSession()

    expect(mocks.from).toHaveBeenCalledWith('workout_sessions')
    expect(mocks.insert).toHaveBeenCalledWith(session)
    expect(result).toEqual(session)
    expect(mocks.maybeSingle).not.toHaveBeenCalled()
  })

  it('recovers when a saved request lost its response and is retried', async () => {
    // Simulate a saved request whose response did not reach the browser.
    mocks.single.mockResolvedValueOnce({
      data: null,
      error: new Error('Connection lost')
    })

    await expect(saveSession()).rejects.toThrow('Connection lost')

    // Retrying the same ID encounters the existing database record.
    mocks.single.mockResolvedValueOnce({
      data: null,
      error: { code: '23505', message: 'Duplicate key' }
    })
    mocks.maybeSingle.mockResolvedValueOnce({
      data: session,
      error: null
    })

    await expect(saveSession()).resolves.toEqual(session)

    expect(mocks.insert).toHaveBeenCalledTimes(2)
    expect(mocks.insert).toHaveBeenNthCalledWith(1, session)
    expect(mocks.insert).toHaveBeenNthCalledWith(2, session)
    expect(mocks.eq).toHaveBeenCalledWith('id', session.id)
    expect(mocks.eq).toHaveBeenCalledWith(
      'profile_id',
      session.profile_id
    )
  })

  it('does not report success if a duplicate record cannot be found', async () => {
    const duplicateError = {
      code: '23505',
      message: 'Duplicate key'
    }

    mocks.single.mockResolvedValue({
      data: null,
      error: duplicateError
    })
    mocks.maybeSingle.mockResolvedValue({
      data: null,
      error: null
    })

    await expect(saveSession()).rejects.toEqual(duplicateError)
  })

  it('reports an error if checking the existing record fails', async () => {
    mocks.single.mockResolvedValue({
      data: null,
      error: { code: '23505', message: 'Duplicate key' }
    })
    mocks.maybeSingle.mockResolvedValue({
      data: null,
      error: new Error('Could not verify saved workout')
    })

    await expect(saveSession()).rejects.toThrow(
      'Could not verify saved workout'
    )
  })

  it('does not report success without a returned record', async () => {
    mocks.single.mockResolvedValue({
      data: null,
      error: null
    })

    await expect(saveSession()).rejects.toThrow(
      'The database did not confirm the saved workout.'
    )
  })
})