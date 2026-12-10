
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { saveWorkoutSession } from './api.js'

const mocks = vi.hoisted(() => ({
    insert: vi.fn(),
    single: vi.fn(),
    from: vi.fn()
}))

vi.mock('../supabaseClient', () => ({
    supabase: { from: mocks.from }
}))

beforeEach(() => {
    vi.clearAllMocks()

    mocks.from.mockReturnValue({
        insert: mocks.insert
    })

    mocks.insert.mockReturnValue({
        select: () => ({
            single: mocks.single
        })
    })
})

describe('Save Workout Session', () => {
    it('saves a completed workout in Supabase', async () => {
        const workout = {
            id: 'session-1',
            profile_id: 'user-1',
            started_at: '2026-12-09T10:00:00Z',
            ended_at: '2026-12-09T10:30:00Z',
            workout_split: 'Push'
        }

        mocks.single.mockResolvedValue({
            data: workout,
            error: null
        })

        const result = await saveWorkoutSession(
            'user-1',
            workout.started_at,
            workout.ended_at,
            'Push'
        )

        expect(mocks.insert).toHaveBeenCalledWith({
            profile_id: 'user-1',
            started_at: workout.started_at,
            ended_at: workout.ended_at,
            workout_split: 'Push'
        })
        expect(result).toEqual(workout)
    })

    it('reports an error when saving fails', async () => {
        mocks.single.mockResolvedValue({
            data: null,
            error: new Error('Database error')
        })

        await expect(
            saveWorkoutSession(
                'user-1',
                '2026-12-09T10:00:00Z',
                '2026-12-09T10:30:00Z'
            )
        ).rejects.toThrow('Database error')
    })
})
