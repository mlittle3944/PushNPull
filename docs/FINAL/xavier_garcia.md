# Xavier Garcia: Final Contribution Report

## Feature
Connect workout completion to Supabase so completed workouts save
reliably and appear in Workout History.

## What I did
I connected workout completion to Supabase so a finished workout is
saved to the signed-in user's history. Before my change, the Finish
button on the last exercise only advanced the step and did not save
anything. In src/pages/Workout.jsx, finishing a workout now saves the
signed-in user's profile ID, workout split, start time, and end time.
Each workout uses one session ID supplied by the workout screen, and
repeated clicks on Finish send only one request. The success message
appears only after the save is confirmed, and nothing is saved while
the user is moving between exercises. A signed-out user cannot start
or save a workout, and a workout with no exercises does not offer to
save.

If a save fails, the user sees an error and can retry with the same
session ID and timestamps, so the retry describes the same workout. In
src/lib/api.js, saveWorkoutSession inserts the session ID with the
row. If Supabase reports a duplicate key (error 23505), the function
looks up the existing row and treats it as a successful save instead of
creating a second row. This handles the case where Supabase saved the
row but the response never reached the browser. If the existing row
cannot be found, or the lookup itself fails, the function reports an
error instead of claiming success.

I added 11 automated tests: 6 in src/pages/Workout.test.jsx for the
workout screen (no save while moving between exercises, success only
after confirmation, error and retry with the same ID and timestamps,
one request for repeated Finish clicks, signed-out users, and empty
workouts) and 5 in src/lib/workoutSession.test.js for the save logic
(session ID included, recovery when a saved request lost its response,
and error handling when the duplicate record is missing, the lookup
fails, or no record is returned). I also ran npm audit fix without
--force to resolve 9 dependency vulnerabilities, including a critical
one in cross-spawn, which updated package.json and package-lock.json.
The full suite (66 tests across 8 files), the production build, and
ESLint on my changed files passed afterward.

## Tests and evidence

### Automated
- 66 tests across 8 files passing, including 6 workout interaction
  tests covering failed-save retries and repeated Finish clicks.
- Production build succeeds. ESLint on my changed files printed
  no output.
- npm audit reported 9 vulnerabilities, including 1 critical in
  cross-spawn. After running npm audit fix (without --force), it
  reports 0, and the tests and build still pass.

![Full test suite: 8 files, 66 tests passed](xavier_garcia_workout_tests.png)

### Manual testing against the team's Supabase project
The results below were observed during manual testing in a browser,
signed in as a test account. I kept a screenshot only of the
automated test run.
- Finishing a workout showed a success message, and History showed
  one correct entry with date, workout, and duration.
- A second workout on the same day appeared as a separate entry.
- With the network set to Offline, the save failed and no success
  message was shown. After restoring the network, retry succeeded
  and History showed one entry for that workout, with no duplicate.
- Clicking Finish repeatedly produced one entry.
- A second test account did not see the first account's workouts.

### Not covered by manual testing
- The case where Supabase saves the row but the response is lost.
  This path is covered by the automated tests only.
- I did not check the Supabase table directly. History was my
  confirmation of what was saved.

## Risks
- Duplicate saves Evidence: the automated
  tests, plus the manual retry and repeated-click checks above.
- XG-01 cross-user history access Evidence:
  the second-account check and the row-level security policy
  "Users manage their own sessions".
- XG-02 historical workout details changing after profile edits:
  Open. Not tested in this work.

## AI disclosure
No AI was used in testing or preparation of documents.