# PR5 Risk Register - Group 10

Project: PushNPull

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure | Response | Trigger | Owner | Status |
|---|---|---|---:|---|---:|---:|---|---|---|---|
| CJ-02 | Given that saving workout history requires changes to our database schema, then there is concern that the application and the database schema could become out of sync. | Technical | 0.5 | 2 - Critical | 3 | 1.5 | Mitigate | Missing tables, columns, or schema-related errors during integration testing or deployment. | Daniel Elias | Watching |
| R1 | Given that our app saves workout history in Supabase, there is concern that users might lose their workout information if it does not save correctly. | Technical | 0.4 | 2 - Critical | 3 | 1.2 | Mitigate | Workout history does not save. | Aria Toryalai | Closed |
| CJ-01 | Given that the workout completion screen is controlled by local React state and does not currently manage workout logging, then there is concern that repeated completion actions or retried requests could create duplicate entries in workout history. | Technical | 0.4 | 3 - Marginal | 3 | 1.2 | Mitigate | More than one database record is created for the same workout session. | Chris Jahner | Closed |
| R2 | Given that we have limited time before the deadline, there is concern that we might not finish testing the workout-tracking feature. | Project | 0.5 | 3 - Marginal | 2 | 1.0 | Mitigate | Some tests remain unfinished near the deadline. | Aria Toryalai | Closed |
| CUTOFF | Risks above this line receive priority RMMM planning. |  |  |  |  |  |  |  |  |  |
| DE-01 | Given that the inherited handoff does not provide progressive-overload guidance measured through increases in weight, then there is concern that users whose goals are gaining strength or building muscle, and who select dumbbell, machine, or cable exercises, may be unable to visualize their progress through workout history. | Business | 0.5 | 2 - Critical | 2 | 1.0 | Escalate | Progess on project during December 6th towards the in scope features. | Daniel Elias | Closed |
| XG-01 | Given that workout history will contain records belonging to different signed-in users, then there is concern that an incorrect user filter or database access rule could allow one user to view another user's workout history. | Technical | 0.3 | 2 - Critical | 3 | 0.9 | Mitigate | A request request that returns a workout record to someone other than its owner, including a signed-out request. | Xavier Garcia | Open |
| XG-02 | Given that workout plans depend on profile settings that users can change, then there is concern that rebuilding past workouts from current settings will display different exercises or prescriptions from those originally completed. | Technical | 0.4 | 3 - Marginal | 2 | 0.8 | Mitigate | Change to the original entity's exercise detailes caused by the profile update. | Xavier Garcia | Open |
| DE-02 | Given that users may complete multiple workout sessions and their workout logs are preserved without a bounded limit, then there is concern that the amount of workout history could overwhelm users when they navigate the history page. | Business | 0.3 | 3 - Marginal | 2 | 0.6 | Mitigate | Acceptance testing with 1,000 varied workout records shows that users cannot easily find or understand a workout session. | Chris Jahner | Open |

## AI Disclosure
Used AI to help format the risk register and the cutoff line.
