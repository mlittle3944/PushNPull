# Xavier Garcia

**Team:** 10  
**Project:** PushNPull  
**Feature:** Saved workout history

## Risk estimates

These are planning estimates for the feature build through December 10. Cost is the estimated additional work if the risk happens. Exposure is probability multiplied by cost in days. The team will combine these risks with the other members' entries and decide the cutoff.

| ID | Category | Probability | Impact | Cost (days) | Exposure (days) |
|---|---|---:|---|---:|---:|
| XG-01 | Technical | 0.3 | 2 Critical | 3 | 0.9 |
| XG-02 | Technical | 0.4 | 3 Marginal | 2 | 0.8 |

## XG-01: A user can access another user's workout history

**CTC:** Given that workout history will contain records belonging to different signed-in users, then there is concern that an incorrect user filter or database access rule could let one user view another user's workout history.

**Basis:** The new history feature needs to keep each user's records separate. This is a risk to check during development, not a confirmed security bug in the current app. Filtering the history screen alone would not prove that the database blocks access to another user's records.

**Sizing:** I estimated a 0.3 probability because the new history queries and access rules still need to be implemented and tested together. I rated the impact Critical because users should not be able to access someone else's records. The estimated three-day cost covers investigating the access problem, correcting the queries or database rules, and retesting. Exposure: 0.3 x 3 = 0.9 day.

### RMMM plan

- **Owner:** Xavier Garcia
- **Response:** Mitigate
- **Mitigation:** Review how each history record is linked to its owner and how the database checks access. Prepare two test accounts with different workout records. Verify that each account can read its own history but cannot read the other account's records, including through a direct request using the normal client credentials. Also check that signed-out requests cannot read either account's history.
- **Monitoring:** Run the access checks when history queries or database access rules change and before release. The trigger is any request that returns a workout record to someone other than its owner, including a signed-out request.
- **Management:** If the trigger occurs, mark the risk as Became an issue and notify the team. Block release of the affected history feature, or disable access to it if already deployed. Work with the implementation owner to correct the access rules and queries, then repeat the two-account and signed-out checks before restoring access.
- **Status:** Open

## XG-02: Past workout details change after profile edits

**CTC:** Given that workout plans depend on profile settings that users can change, then there is concern that rebuilding past workouts from current settings will display different exercises or prescriptions from those originally completed, making the saved history inaccurate.

**Basis:** In the repository version reviewed, the workout page gets its plan from `usePlan(profile)`. This is a design risk for the new history feature, not a confirmed bug in an existing history screen. It could happen if history stores only a reference to a plan and later rebuilds its details using the user's current profile.

**Sizing:** I estimated a 0.4 probability because the risk depends on how the team designs history storage. I rated the impact Marginal because records could remain available while showing incorrect details. The estimated two-day cost covers changing the saved fields, updating the history display, and retesting. Exposure: 0.4 x 2 = 0.8 day.

### RMMM plan

- **Owner:** Xavier Garcia
- **Response:** Mitigate
- **Mitigation:** Review the proposed saved fields with the implementation owner before the history display is built. Store the workout details required by the agreed scope at completion time instead of rebuilding old entries from current profile settings. Clearly distinguish prescribed values from any actual performance values the feature collects. Weight tracking remains a proposed change request unless the team approves it.
- **Monitoring:** Save a test workout and record its displayed details. Change the profile's goal, experience, or equipment settings, then reload the saved entry. Run this check when profile, planning, or history code changes. The trigger is any change to the original entry's exercise details caused by the profile update.
- **Management:** If the trigger occurs, mark the risk as Became an issue and notify the team. Pause release of the affected history display. Work with the implementation owner to preserve the original workout details in storage and retrieval, then repeat the profile-change test. If an older record lacks the original details, mark those details unavailable rather than filling them in from the current plan.
- **Status:** Open

## Register coordination

Both risks have RMMM plans ready if they fall above the team's cutoff. My rows in the shared register should use the same estimates, response, trigger, owner, and status as this report. Final ranking and cutoff placement depend on the complete team register.

## AI disclosure

