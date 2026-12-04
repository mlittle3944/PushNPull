PR5 Team Report — Group 10
Project: PushNPull

Team members: Aria Toryalai, Xavier Garcia, Daniel Elias, Chris Jahner
1. Feature Scope
Feature: Saved Workout History

User Story: As a user of the workout tracker, I want my workout history to be saved, so that I can track my progress over time.

PR4 Feature Issue: [Issue #16](https://github.com/mlittle3944/PushNPull/issues/16)
Acceptance Criteria
1. Given that the user is logged in their account, and completed their onboarding questions, when the user submits a form submission by completing a workout, then the duration of workout, workout split chosen, and date that the workout was completed (MM/DD/YYYY) will be shown in the workout history page and saved in the database.
2. Given that the user completes multiple workout sessions in the same day and can change the onboarding values, when the user navigates to the workout history page, then multiple logs will be displayed with the values based on the onboarding answers from that particular session.
3. Given that there are workout logs that exist in the workout history page, when the user wants to open the page and filter by newest to oldest or by workout split and completed workout session date, then pagination and the chosen filters should be present to organize the data and provide the workout sessions that correspond with their filter choice.
In Scope
- Saving completed workout sessions with workout date, duration, and workout split
- Simple Pagination for extensive workout logs
- Displaying the user’s workout session
- Filtering workout sessions by the workout data and workout split
- Sorting from newest to oldest by default
- Allowing the user to do multiple workout sessions in one day
Out of Scope
- Exporting their workout progress to share their progress with other individuals
- Allowing users to input body weight and calories to personalize their experience
- Weight tracking for bodyweight exercises for those who want to gain muscle or get stronger
2. Top Risks
Our team ranked the risks by exposure (probability multiplied by cost in days). The three highest risks in risk_register.md are:
Risk 1: Database changes (CJ-02) — Exposure: 1.5 days
Saving workout history might require changes to our Supabase database. If the database and app do not match, users may not be able to save or see their workout history. This ranks highest because the feature depends on the database working properly.
Risk 2: Workout history not saving (R1) — Exposure: 1.2 days
Completed workouts might not save correctly in Supabase. Users could lose their workout history, so we need to test that workouts save and load correctly.
Risk 3: Duplicate workout records (CJ-01) — Exposure: 1.2 days
If the user clicks Complete multiple times, the app might save the same workout more than once. We need to test this so users don't see duplicate records.

These are the top three risks by exposure. The full risk register includes owners, triggers, responses, and the cutoff.
3. Change Control
When someone wants to change a feature, our team first discusses the reason in Discord and creates a GitHub Issue describing the request. We estimate how many days the change might take, discuss any new risks, and decide together whether it fits the schedule. If we approve the change, we update the risk register, RMMM plan, feature scope, build plan, and GitHub Project board. We plan to avoid approving new scope changes after December 7 so we can focus on finishing and testing the feature.
4. Board Snapshot

5. Build Plan
Our goal is to finish the Saved Workout History feature by December 10, 2026. We will split the work into smaller tasks, use GitHub Issues to track them, and test the feature before releasing it.
| Planned task | Owner | Deadline |
| --- | --- | --- |
| Save completed workout data (date, duration, and workout split) in Supabase | aria  | Dec 10 |
| Connect workout completion to the database and handle save errors | Xavier | Dec 10 |
| Display workout history with sorting, filters, and pagination | Daniel | Dec 10 |
| Test completed workouts, multiple sessions per day, and duplicate records; fix problems | Chris | Dec 10 |

## AI Disclosur
Used AI to help organize the work.
