# Daniel Elias

## Risk 1 – Feature might be ineffective for users with the goal to get stronger or build muscle, specifically those who choose at least one of the following: dumbbells, machines, and cable exercises due to lack of load/weight in workout structure

**CTC:** 
Given that the inherited handoff doesn't provide any progressive-overload guidance that can be measured through the incremental addition of weight, then there is a concern that individuals with the goal of getting stronger or building muscle, who chose at least one of the following: dumbbells, machines, and cable exercises won't be able to visualize their progress from the workout history logs.

**Category:** Business  
**Probability (P):** 0.5  
**Impact:** 2 — Critical  
**Cost:** 2 days  
**Exposure:** 1.0  

### RMMM

**Response:** Escalate  

**Mitigation:** Provide the full details of my proposed solution to and design choice including the integration process between the backend and the frontend. Prioritize the risks that have a higher risk exposure, and have every team member give a predicted time allotment for the project to the best of their ability. 

**Monitoring:** Watch the scope of the project to ensure that there isn't scope creep. Continuously size this risk throughout the final project to see whether it drops or goes above the cutoff line. At the halfway mark on December 6th, make a final decision on whether we create a plan for it or revisit it. 

**Management:** Talk with my entire team first, submit a change request and go through the change control process when I am certain that we are in great pace to finish the scope of our feature. On the flip side, if I don't submit a change request or it gets rejected by my team, I will accept the risk and revise my RMMM for this risk.  

**Owner:** Daniel Elias  

**Status:** Watching

---

## Risk 2 – Workout History could be too complex or time-consuming for the user to read

**CTC:** Given that users are able to complete multiple workout sessions and their workout logs are preserved without a bounded limit, there is a concern that the sheer amount of workout logs will overwhelm the user when they want to navigate the workout history page.

**Category:** Business  
**Probability (P):** 0.3  
**Impact:** 3 — Marginal  
**Cost:** 2 days  
**Exposure:** 0.6 days

### RMMM

- **Response:** Mitigate
- **Mitigation:** Implement pagination, and filter workout sessions by workout split and completion dates in addition to the default sort of newest to oldest. Ensure that the workout data that is visible to the user is useful for their tracking of their workout progress.  
- **Monitoring:** Create a large batch of 1000 dummy data records that include every type of value in each column to participate in acceptance testing where pagination and filters noticeably alter the organization of the workout history. 
- **Management:** Archive workout logs from earlier years where they can still be accessed by the user if desired. 
- **Owner:** Chris Jahner 
- **Status:** Open

---

## AI Disclosure
- Used AI to help format this Markdown file and sentences that were wordy and had poor readibility
