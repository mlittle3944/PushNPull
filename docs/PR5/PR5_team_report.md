# PR5 Team Report - Group 10

**Project:** PushNPull

**Team Members:**
- Aria Toryalai
- Xavier Garcia
- Daniel Elias
- Chris Jahner

## 1. Feature Scope

**Feature:** Saved Workout History

**User Story:** As a user of the workout tracker, I want my workout history to be saved, so that I can track my progress over time.

**PR4 Feature Issue:** [Issue #16](https://github.com/mlittle3944/PushNPull/issues/16)

### Acceptance Criteria

1. **Given** that the user is logged in to their account and has completed their onboarding questions, **when** the user completes a workout, **then** the duration of the workout, workout split chosen, and date completed (MM/DD/YYYY) will be shown on the workout history page and saved in the database.

2. **Given** that the user completes multiple workout sessions on the same day and can change their onboarding values, **when** the user navigates to the workout history page, **then** multiple logs will be displayed with the values based on the onboarding answers from each particular session.

3. **Given** that workout logs exist on the workout history page, **when** the user filters by newest to oldest, workout split, or completed workout session date, **then** pagination and the chosen filters will organize the data and display the matching workout sessions.

### In Scope

- Saving completed workout sessions with workout date, duration, and workout split
- Simple pagination for extensive workout logs
- Displaying the user's workout sessions
- Filtering workout sessions by workout date and workout split
- Sorting from newest to oldest by default
- Allowing the user to complete multiple workout sessions in one day

### Out of Scope

- Exporting workout progress to share with other individuals
- Allowing users to input body weight and calories to personalize their experience
- Weight tracking for bodyweight exercises for those who want to gain muscle or get stronger

## 2. Top Risks

Our team identified several risks that could affect the Saved Workout History feature. We ranked these risks by exposure, calculated as probability multiplied by cost in days.

### Risk 1: Database Changes (CJ-02)

**Exposure:** 1.5 days

Saving workout history might require changes to the Supabase database schema. If the application and database are not properly connected, users might have problems saving or viewing their completed workouts.

This is our highest risk because the workout history feature depends on the database working correctly.

### Risk 2: Workout History Not Saving (R1)

**Exposure:** 1.2 days

There is a chance that completed workout information might not save correctly in Supabase. If this happens, users could lose their workout history.

This risk is important because users depend on the application to save their completed workouts and track their progress.

### Risk 3: Duplicate Workout Records (CJ-01)

**Exposure:** 1.2 days

If users click the Complete button multiple times or retry a request, the application might save the same workout more than once.

We need to test the workout completion process to prevent duplicate records from appearing in workout history.

The complete list of risks, including probability, impact, cost, response, trigger, owner, status, and cutoff, is documented in `risk_register.md`.

## 3. Change Control

A change request must first be sent through Discord with a short explanation of why the change is needed, and then it must be documented as a GitHub Issue.

Once the issue is created, our team will review the request together and estimate its impact, cost in days, and any known, residual, or secondary risks.

Based on the project schedule, remaining time, and importance of the feature, our team will decide whether to approve the change or move it to a later release.

After approval, we will update the risk register, RMMM plan, feature scope, build plan, and GitHub Project board.

Our team plans to avoid approving additional scope changes after December 7 so we can focus on finishing and testing the feature.

## 4. Board Snapshot

Our team uses the GitHub Project board to organize tasks for the Saved Workout History feature. Each feature task should have an assigned owner and be placed in the Todo column before development begins.


## 5. Build Plan

Our team plans to complete the Saved Workout History feature by December 10, 2026.

The work will be divided among our four team members based on the parts required to complete the feature.

### Planned Tasks

| Task | Owner | Deadline |
|---|---|---|
| Save completed workout data, including date, duration, and workout split, in Supabase | Aria Toryalai | Dec 10 |
| Connect workout completion to the database and handle save errors | Xavier Garcia | Dec 10 |
| Display workout history with sorting, filters, and pagination | Chris Jahner | Dec 10 |
| Test completed workouts, multiple sessions per day, and duplicate records, and fix problems | Daniel Elias | Dec 10 |

### Team Plan

Each team member will work on their assigned task and push their changes to their own GitHub branch.

Pull requests will be reviewed by another team member before being merged into the main branch.

Our team will also run tests to verify that the workout history feature saves, displays, and organizes completed workouts correctly.

We will focus on finishing the required features before adding optional changes.

**Deadline:** December 10, 2026

## AI Disclosure

We used AI to help organize and format the team report.
