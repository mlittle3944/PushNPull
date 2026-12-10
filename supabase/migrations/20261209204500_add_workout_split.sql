
ALTER TABLE public.workout_sessions
    ADD COLUMN IF NOT EXISTS workout_split TEXT;
