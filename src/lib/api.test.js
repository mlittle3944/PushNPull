import { describe, it, expect, vi, beforeEach } from 'vitest'
import { saveWorkoutSession } from './api.js'

const mocks = vi.hoisted(() => ({
    insert: vi.fn(),
    single: vi.fn(),
    from: vi.fn(),
    select: vi.fn(),
    eq: vi.fn(),
    maybeSingle: vi.fn()
}))

vi.mock('../supabaseClient', () => ({
    supabase: { from: mocks.from }
}))

beforeEach(() => {
    vi.clearAllMocks()

    const lookup = {
        eq: mocks.eq,
        maybeSingle: mocks.maybeSingle
    }

    mocks.from.mockReturnValue({
        insert: mocks.insert,
        select: mocks.select
    })

    mocks.select.mockReturnValue(lookup)
    mocks.eq.mockReturnValue(lookup)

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

    it('Onboarding Values are saved once the workout is completed.', async () => {
        const snapshot = {
            goal: 'build_muscle',
            experience: 'new',
            days_per_week: 4,
            equipment: ['dumbbells'],
            routine_id: 'upper_lower_4'
        }

        const workout = {
            id: 'session-2',
            profile_id: 'user-1',
            started_at: '2026-12-09T10:00:00Z',
            ended_at: '2026-12-09T10:30:00Z',
            workout_split: 'Upper',
            onboarding_snapshot: snapshot
        }

        mocks.single.mockResolvedValue({
            data: workout,
            error: null
        })

        const result = await saveWorkoutSession(
            'user-1',
            workout.started_at,
            workout.ended_at,
            'Upper',
            'session-2',
            snapshot
        )

        expect(mocks.insert).toHaveBeenCalledWith({
            id: 'session-2',
            profile_id: 'user-1',
            started_at: workout.started_at,
            ended_at: workout.ended_at,
            workout_split: 'Upper',
            onboarding_snapshot: snapshot
        })
        expect(result).toEqual(workout)
    })

    it('Multiple finish attempts do not create multiple records ', async () => {
        const existingWorkout = {
            id: 'session-3',
            profile_id: 'user-1',
            started_at: '2026-12-09T10:00:00Z',
            ended_at: '2026-12-09T10:30:00Z',
            workout_split: 'Upper'
        }

        mocks.single.mockResolvedValue({
            data: null,
            error: { code: '23505' }
        })

        mocks.maybeSingle.mockResolvedValue({
            data: existingWorkout,
            error: null
        })

        const result = await saveWorkoutSession(
            'user-1',
            existingWorkout.started_at,
            existingWorkout.ended_at,
            'Upper',
            'session-3'
        )

        expect(mocks.insert).toHaveBeenCalledWith({
            id: 'session-3',
            profile_id: 'user-1',
            started_at: existingWorkout.started_at,
            ended_at: existingWorkout.ended_at,
            workout_split: 'Upper'
        })
        expect(result).toEqual(existingWorkout)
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