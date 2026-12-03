## 1. Feature Scope

**Feature:** Saved Workout History

**User Story:** As a user of the workout tracker, I want my workout history to be saved, so that I can track my progress over time. 

**PR4 Feature Issue:** [Issue #__](PASTE-PR4-ISSUE-LINK-HERE)

### Acceptance Criteria

1. **Given that the user is logged in their account, and completed their onboarding questions, when the user submits a form submission by completing a workout, then the duration of workout, workout split chosen, and date that the workout was completed (MM/DD/YYYY) will be shown in the workout history page and saved in the database.**

2. **Given that the user completes multiple workout sessiosn in the same day and can change the onboarding values, when the user navigates to the workout history page, then multiple logs will be displayed with the values based on the onboarding answers from that particular session.** 

3. **Given that there are workout logs that exist in the workout history page, when the user wants to open the page and filter by newest to oldest or by workout split and completed workout session date, then pagination and the chosen filters should be present to organize the data and provide the workout sessions that correspond with their filter choice.**

### In Scope

- Saving completed workout sessions with workout date, duration, and workout split
- Simple Pagination for extensive workout logs
- Displaying the user’s workout session
- Filtering workout sessions by the workout data and workout split
- Sorting from newest to oldest by default 
- Allowing the user to do multiple workout sessions in one day

### Out of Scope
- Exporting their workout progess to share their progess with other individuals
- Allowing users to input body weight and calories to personalize their experience
- Weight tracking for bodyweight exercises for those who want to gain muscle or get stronger

## 3. Change Control

A change request must be first be initally sent in Discord with a quick 2-3 sentence reasoning so that it doesn't seem abrupt and then written as a issue in Github. Once the Github issues is written and every team member has a time to be present for communication, then we will all spend some time as a team assessing the impact and cost with an emphasis on indicating known risks, residual, and secondary risks. Based on other external factors such as schedule, time before the deadline, how important it is for basic functionality of the feature; We all make a final decision that is irreversible after December 7th or can be pushed if this change request process is done before the deadline. After this, we size the risk, create the RMMM, place the risk in the register, adjust scope, and update the build plan and Github Project board. 

## 4. Board Snapshot


![Board Snapshot](screenshots/board.png)

## AI Disclosure
Used AI to help format this markdown file. 
