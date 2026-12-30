# ResearchAgent · Recovering a stalled report

A reader reconnects to a report and sees no progress. Before starting a second paid research run, how can we tell whether the worker stopped or the browser missed an update?

[Try the evidence review](https://bharath-reddy-mu.vercel.app/#researchagent) · [Sample PDF](evidence-example.pdf) · [Agent workflow](workflows.md#researchagent)

## Why progress survives a disconnect

Spring Boot saves a run and its publication request in one PostgreSQL transaction. A dispatcher sends the request to RabbitMQ and waits for confirmation. The worker stores progress events in sequence. Redis signals the streaming API to fetch them.

Each event costs a database write. In return, the browser can replay missed updates after a temporary disconnect. Finished runs retain progress events for seven days.

## Troubleshooting guide

| Symptom | Check | Response |
| --- | --- | --- |
| The process is up but refuses work | Compare `/actuator/health/liveness` and `/actuator/health/readiness`. | If only readiness fails, inspect PostgreSQL, RabbitMQ, Redis and migration logs before routing traffic. |
| Work stays queued | Look for `operations_signal=outbox_overdue` on two consecutive checks. | A publication request is over ten minutes old. Check broker connectivity, confirmations and claim expiry. |
| Progress freezes after reconnect | Use the last event sequence as N in `GET /api/runs/{id}/stream?after=N` in the owner's session. | Replay later events and ignore duplicates. If the stream reports `GAP`, inspect the stored run before retrying. |
| No sources appear | Inspect the Tavily search trace and any secondary search. | Distinguish `EMPTY` from `UNAVAILABLE`. A provider outage calls for a different response from a query with no matches. |

The [runbook](https://github.com/bharathreddy55/Research-Agent/blob/main/OPERATIONS_RUNBOOK.md) specifies a 60-second monitor interval by default. Route `monitor_query_failed` immediately because the database check itself failed. Hosted alert delivery still needs configuration.

## Evaluating the report

[The test run](https://github.com/bharathreddy55/Research-Agent/actions/runs/52699099710) passed 177 Java tests, frontend lint and build. In [seven synthetic cases](https://github.com/bharathreddy55/Research-Agent/tree/main/evaluation/v1), six quotations matched the text, five citation structures were valid and two claim selections matched the reviewer’s choices. These deliberate test cases do not measure live model accuracy.

For example, an excerpt about a 4% laboratory change cannot support a claim about 4% improved patient survival. The percentage matches while the outcome changes. Reproduce the checks with `mvn -Dtest=SavedFixtureEvaluationTest test`.

## Before a hosted pilot

1. Record the previous image and schema version. Restore a backup to a separate staging database and apply Flyway migrations there.
2. Check both probes, then use two test accounts to check report ownership, reconnect and PDF retrieval.
3. Verify alert delivery and review a live provider run. If an older image requires an older schema, restore into a separate database and reconcile new writes before moving traffic.

[Outstanding pilot checks](https://github.com/bharathreddy55/Research-Agent/blob/main/SPRINT6_ACCEPTANCE.md) · [Source](https://github.com/bharathreddy55/Research-Agent) · [Profile](../README.md)
