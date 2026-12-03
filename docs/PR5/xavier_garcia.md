# Xavier Garcia

**Team:** 10  
**Project:** PushNPull  
**Feature:** Saved workout history

## Risk estimates

These are planning estimates for the feature build through December 10, not measured failure rates. Cost means the estimated additional work if the risk happens. Exposure is probability multiplied by cost in days. The risk IDs below are proposed for the shared register; the team still needs to combine and rank everyone's risks and set the cutoff.

| ID | Category | Probability | Impact | Cost (days) | Exposure (days) |
|---|---|---:|---|---:|---:|
| XG-01 | Technical | 0.5 | 2 Critical | 2 | 1.0 |
| XG-02 | Technical | 0.4 | 3 Marginal | 2 | 0.8 |

## XG-01: Completed workout is not saved

**CTC:** Given that the inherited workout session methods are unfinished and the Finish button does not save a session, then there is concern that the new history feature will show a workout as completed without storing it, leaving the user with a missing history entry.

**Basis:** In the reviewed repository, `src/WorkoutSessions.js` has unfinished start, end, and save methods. The Finish button in `src/pages/Workout.jsx` advances to a completion screen without saving a record. These are current implementation gaps; the risk is carrying that behavior into the new history feature.

**Sizing:** I estimated a 0.5 probability because saving still needs to be connected and tested. I rated the impact Critical because saving completed workouts is the main purpose of the feature. The estimated two-day cost includes investigating, fixing, and retesting the save flow. Exposure: 0.5 x 2 = 1.0 day.

### RMMM plan

- **Owner:** Xavier Garcia
- **Response:** Mitigate
- **Mitigation:** Before integration, agree on what counts as a completed workout and what must be saved. Include checks that the app only reports a successful save after the database confirms it, and that a failed request leaves a clear error and a retry option. Test a successful save, a rejected save, and repeated Finish clicks.
- **Monitoring:** During integration testing, finish a test workout and reload its history. The trigger is any missing record, duplicate record, or success message after a rejected save request.
- **Management:** If the trigger occurs, record the failure as an issue and block release of the affected save flow. Work with the implementation owner to fix the request and confirmation handling, then repeat the save, reload, failure, and duplicate checks before release. Do not claim an unsaved workout is in history.
- **Status:** Open

## XG-02: Past workout details change after profile edits

**CTC:** Given that workout plans depend on profile settings that users can change, then there is concern that rebuilding past workouts from current settings will display different exercises or prescriptions from those originally completed, making the saved history inaccurate.

**Basis:** The existing workout page gets its plan from `usePlan(profile)`. This is a design risk for the new history feature, not a confirmed bug in an existing history screen. It could happen if history stores only a reference to a plan and later rebuilds its details using the user's current profile.

**Sizing:** I estimated a 0.4 probability because the risk depends on how the team designs history storage. I rated the impact Marginal because records could remain available while showing incorrect details. The estimated two-day cost covers changing the saved fields, updating the history display, and retesting. Exposure: 0.4 x 2 = 0.8 day.

### RMMM plan

- **Owner:** Xavier Garcia
- **Response:** Mitigate
- **Mitigation:** Review the proposed saved fields with the implementation owner before the history display is built. Store the workout details needed by the agreed acceptance criteria at completion time instead of rebuilding old entries from current profile settings. Clearly distinguish prescribed values from any actual performance values the feature collects.
- **Monitoring:** Save a test workout and record its displayed details. Change the profile's goal, experience, or equipment settings, then reload the saved entry. The trigger is any change to the original entry's exercise details caused by the profile update.
- **Management:** If the trigger occurs, open an issue and pause release of the affected history display. Update storage and retrieval to preserve the original workout details and rerun the profile-change test. If an older record lacks the original details, mark those details unavailable rather than inventing them from the current plan.
- **Status:** Open

## Register coordination

I have included RMMM plans for both risks so either can be used if it falls above the team's cutoff. The shared register should use the same estimates, response, trigger, owner, and status as this report. Final ranking and cutoff placement require the other team members' risks.

## AI disclosure

I used ChatGPT to help inspect the supplied repository, draft the CTC risks and RMMM plans, and suggest probability and cost estimates.
