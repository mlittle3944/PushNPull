
# Final Deliverable - Aria Toryalai

**Group 10 - PushNPull**

## 1. My Part

I worked on saving completed workout sessions in Supabase. I added a function that saves the user ID, workout start time, and end time. The workout split and connection to the workout completion page still need to be completed.

**Feature Issue:** https://github.com/mlittle3944/PushNPull/issues/16

## 2. My Code

**Pull Request:** https://github.com/mlittle3944/PushNPull/pull/109

I added `saveWorkoutSession()` in `src/lib/api.js`.

**PR Status:** Approved and merged into `main`.

## 3. My Tests

I wrote two tests in `src/lib/api.test.js`.

**Test 1:** Checks that workout information is sent to Supabase correctly.

**Test 2:** Checks that the function reports an error when saving fails.

Both tests passed using a mocked Supabase client.

**Before Screenshot:** Not captured.

**After Screenshot:**

![Passing Tests](screenshots/aria_toryalai_test_after.png)

## 4. Full Suite

I ran the full test suite on my feature branch.

**Results:** 45 tests passed, 0 failed.

I ran the full test suite on main after my PR was merged. All 45 tests passed with no failures.

![Full Test Suite](screenshots/aria_toryalai_full_suite.png)

## 5. My Risk

**Risk ID:** R1

**Risk:** Workout history might not save correctly in Supabase.

**Trigger:** Not confirmed because real database integration has not been tested yet.

**Action:** I added a workout-saving function and two unit tests. Both tests passed.

**Final Status:** Watching - real database integration still needs testing.

## 6. AI Disclosure

I used AI to help organize my code