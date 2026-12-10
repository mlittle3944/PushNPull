alter table public.workout_sessions
add column if not exists onboarding_snapshot jsonb;