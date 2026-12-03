# Chris Jahner
## CS 250 — PR5 Individual Risks

### Risk 1: Duplicate workout history entries

**Category:** Technical

**CTC:** Given that the workout completion screen is controlled by the local React state and does not currently manage workout logging, then there is concern that repeated complete actions or retried requests could create duplicate entries in the workout history.

**Probability:** 0.4

**Impact:** 2 - Critical

**Cost:** 3 days

**Exposure:** 0.4 × 3 = 1.2 days

**Owner:** Chris Jahner

**Response:** Mitigate

**Mitigation:** Assign each workout session a unique identifier on creation to prevent multiple database entries being made for the same session.

**Monitoring:** Write an automated test for repeated completion tests.

**Management:** If duplicate entries are created, correct the entry submission flow, and remove the confirmed duplicate.

**Status:** Open

### Risk 2: Database schema and deployment mismatch

**Category:** Project

**CTC:** Given that saving workout history requires changes to our database schema, then there is concern that the application and the deployed database's schema could become out of sync.

**Probability:** 0.5

**Impact:** 3 - Critical

**Cost:** 3 days

**Exposure:** 0.5 × 3 = 1.5 day

**Owner:** Daniel Elias

**Response:** Mitigate

**Mitigation:** Version control database migrations and test the app against the updated schema before merging changes.

**Monitoring:** Check for missing tables, columns, or schema mismatch errors during testing and deployment.

**Management:** If a mismatch occurs, do not release the change, migrate the enviornment to the correct schecma, and rerun integration tests.

**Status:** Open
