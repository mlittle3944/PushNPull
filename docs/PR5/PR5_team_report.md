# PR5 Team Report - Group 10

Project: PushNPull

Team Members:
- Aria Toryalai
- Xavier Garcia
- Daniel Elias
- Chris Jahner

## 1. Feature Scope

Our team is planning to add a workout tracking feature
to PushNPull. This feature will let users save their
completed workouts and look back at their workout history.

### User Story

As a user, I want to see my past workouts so I can
keep track of what I have completed and see my progress.

### Acceptance Criteria

1. Users can save their completed workouts.
2. Users can see their past workouts in their history.
3. Users can see the date and details of each workout.
4. Users can only see their own workout history.

### In Scope

- Saving completed workouts
- Showing workout history
- Displaying workout dates and details
- Connecting workout history to Supabase

### Out of Scope

- Automatic workout recommendations
- Advanced progress charts
- Weight tracking and progress calculations
- Other features not included in our current plan

Feature Issue: [ issue link from PR4]

## 2. Top Risks

During PR5, our team found several risks that could
affect the workout tracking feature. We added them
to the risk register and ranked them by exposure.

### Risk 1: Database Changes

Saving workout history might require changes to
our Supabase database. If the database and app
do not work together correctly, users may have
problems saving or viewing their workouts.

Exposure: 1.5 days

This is our highest risk because the workout history
depends on the database working correctly.

### Risk 2: Workout History Not Saving

There is a chance that workout information might not
save correctly in Supabase. If this happens, users
could lose their workout history.

Exposure: 1.2 days

This is important because users need their past
workouts to be saved correctly.

### Risk 3: Duplicate Workout Records

Sometimes a completed workout might be saved
more than once. This could happen if users
click the complete button multiple times.

Exposure: 1.2 days

We should test this so users do not see duplicate
workouts in their history.

The full list of risks, their owners, and the
cutoff are in risk_register.md.

## 3. Change Control

If someone wants to add or change a feature,
we will first create a GitHub Issue explaining
what needs to be changed.

We will discuss the change as a team and estimate
how many days it might take to finish. After that,
we will decide if we have enough time to include it.

If we approve the change, we will update our risk
register and assign someone to work on it.

We will also update our GitHub board so everyone
can see what still needs to be done.

## 4. Board Snapshot

We are using GitHub Issues to keep track of
the tasks for our workout tracking feature.

Each task should have an owner and be placed
in the Todo column before work begins.

(screenshots )

## 5. Build Plan

Our goal is to finish the workout tracking feature
by December 10. We will divide the work between
our team members and test the feature before
the final submission.

### Planned Tasks

1. Save completed workout information in Supabase.
   Owner: 

2. Connect the workout tracking feature to the
   database and make sure the information saves.
   Owner: 

3. Show completed workouts on the workout
   history page.
   Owner: 

4. Test the feature and fix any problems
   before the deadline.
   Owner: 

### Team Plan

We will work on our assigned tasks and push our
changes to GitHub. Each pull request will be
reviewed by another team member before merging.

We will also run tests to make sure everything
works correctly before the final submission.

Our goal is to finish the required features first
and avoid adding too many new changes close to
the deadline.

Deadline: December 10, 2026

## AI Disclosure
Used AI to help organize the work.
