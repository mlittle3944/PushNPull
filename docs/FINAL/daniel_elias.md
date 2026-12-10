# Daniel Elias — Group 10

## 1. My Part
I provided automated testing to ensure that the onboarding answers are preserved during any change of goal, experience, days_per_week, and equipment by using a snapshot that records the value upon workout completion. To display the goal and experience in the workout history feature, I used javascript to implement and to retrieve the data from the onboarding snapshot. Additionally, I provided automated testing where I confirmed that they can be multiple workout records in the same day, that the onboarding snapshot saved with the accurate data values, and that there aren't multiple records with the same session id due to fast presses on the finish button or network issues. 
.

**Feature Issue:** [Issue #117](https://github.com/mlittle3944/PushNPull/issues/117)

## 2. My Code

**Pull Request:** [PR #110](https://github.com/mlittle3944/PushNPull/pull/110)

My changes included:

- Added a swap notice message with progressive overload guidance for those who want to get stronger and build muscle
-  Added a swap notice message with general guidance for those who want to get healthier
- Reduced sets for non compound exercises for those who are experienced
- Ensured that workouts that with a reduction in rest time would make the workout's easier would maintain a consistent rest time

**Pull Request:** [PR #118](https://github.com/mlittle3944/PushNPull/pull/118)

My changes included:

- Creating onboarding snapshots that are preserved during workout completion
- Display the goal and experience to user's in the workout history dashboard
- Automating testing for duplicate error handling
- Automating testing for multiple workout sessions on the same day.

## 3. My Tests

## Test 1 & 2 based on this acceptance criterion in verbatim: 

**Given** that the user completes multiple workout sessions on the same day and can change their onboarding values, **when** the user navigates to the workout history page, **then** multiple logs will be displayed with the values based on the onboarding answers from each particular session.

## 3. My Tests

### Test 1 — Acceptance Criterion 2: Onboarding Snapshot Preservation

**Test file:** [api.test.js](../../src/lib/api.test.js)

This test verifies that the onboarding answers are saved with the completed workout session.

**Checks:**

- [x] The goal is saved.
- [x] The experience level is saved.
- [x] The number of workout days is saved.
- [x] The equipment selection is saved.
- [x] The routine ID is saved.
- [x] The onboarding snapshot is included in the Supabase insert.

**Expected result:**

The completed workout stores the onboarding values that were active when the user pressed Finish.

**Result:** Passed.

**Before screenshot:** Not captured before implementation because the feature code existed before the test was added.

![Test after](screenshots/daniel_elias_test_after.png)

### Test 2 — Acceptance Criterion 2: Multiple Same-Day History Sessions

**Test file:** [History.test.jsx](../../src/pages/History.test.jsx)

This test verifies that multiple workout sessions completed on the same day appear separately and display their own onboarding values.

**Checks:**

- [x] Two sessions can have the same date.
- [x] Each session appears as a separate history row.
- [x] Each session displays its own workout split.
- [x] Each session displays its own goal.
- [x] Each session displays its own experience level.
- [x] Each session displays its correct duration.

**Expected result:**

Both sessions appear separately in workout history, and each session preserves the onboarding answers used when it was completed.

**Result:** Passed.

**Before screenshot:** Not captured before implementation because the feature code existed before the test was added.

![Test after](screenshots/daniel_elias_test_after.png)

### Additional Risk Test — CJ-01 Duplicate Finish Attempts

**Test file:** [api.test.js](../../src/lib/api.test.js)

This test verifies that retrying the same session ID returns the existing workout instead of creating a duplicate record.

**Checks:**

- [x] The same session ID is reused during a retry.
- [x] A duplicate-key error is detected.
- [x] The existing session is found.
- [x] The existing session is returned.
- [x] A second workout record is not created.

**Expected result:**

Repeated Finish attempts return the original workout session and create only one database record.

**Result:** Passed.

## 4. Full Suite

I ran the full test suite with:

```text
npm test
```

Results:

- Test files passed: 8
- Tests passed: 68
- Tests failed: 0

![Full test suite results](screenshots/daniel_elias_full_suite.png)

I also ran:

```text
npm run lint
npm run build
```

No remaining test failures were found.

## 5. My Risk

### Risk DE-01 — Progressive-Overload Guidance

**Trigger:** The scope deadline came up which was December 7th, and we confirmed our roles in terms of what part of the feature we would focus on. 

**What I did:** I communicated with the team and we came with a compromise to not implement a a way for the user to track their weight on the app but give them a quick suggestion message instead to gradually increase the weight or to have cleaner form depending on their goals.  

**Final status:** Watching

The risk status is watching because it is partially done where I mitigate a part of the risk and accepted a part of the risk. 

### Risk CJ-02 — Database Schema Synchronization

**Trigger:** Issues with environmental variables during a new schema migration push by Aria and undMissing tables or columns cause schema-related errors during testing or deployment.

**What I did:** Sent a resource to this link: https://supabase.com/docs/guides/deployment/database-migrations , where I communicated with those who will push their database changes to read the Working with Team Section and the beginning as their are important practices to avoid any collision. 

 I tested the migration locally with Docker and `supabase db reset`. I verified that `workout_split` and `onboarding_snapshot` exist in the local `workout_sessions` table. I also tested saving and displaying workout history using the updated schema.

**Final status:** Watching

Remains watching until the migration is applied to the live database and the live demo is complete without any hiccups. 


## 6. AI Disclosure

I used AI to help format this markdown file and to write section 3 and 4.