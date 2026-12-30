# GateLabs · Can a student trust a saved result?

A student completes a timed paper, sees a success message and opens another device. If only the local write succeeded, the result may be missing there.

[Guest workspace](https://gatelabs-taupe.vercel.app/#/demo) · [Scoring workflow](workflows.md#gatelabs) · [Source](https://github.com/bharathreddy55/GateLabs)

## How feedback changed the design

The [QA review, finding QA-02](https://github.com/bharathreddy55/GateLabs/blob/4b6cd66a577e1605e1fc66f86796688bc7a89d48/docs/qa-review-2026-11-17.md) found that a failed save could look successful. The [remediation record](https://github.com/bharathreddy55/GateLabs/blob/4b6cd66a577e1605e1fc66f86796688bc7a89d48/docs/qa-resolution-2026-11-18.md) documents separate device and cloud status, retry and export. A local copy helps during an outage but cannot guarantee access from a second device.

**Support check** · Confirm the browser and account. Guest attempts stay on that device. For a signed-in attempt, check the save indicator and preserve a local export before retrying synchronization. Compare attempt IDs across history and analytics. Avoid clearing browser storage during diagnosis.

## Diagnosing an exam edition mismatch

A browser test expected four railway reading questions in model 17. [The first run](https://github.com/bharathreddy55/GateLabs/actions/runs/52699253247) returned zero. The paper card and the launched exam used the same heading, so waiting for that heading could read the previous paper.

1. Wait for the exam route before checking the active paper. [The retry](https://github.com/bharathreddy55/GateLabs/actions/runs/52699740686) found all four questions and exposed a second problem. The test expected an older edition.
2. Compare [edition selection](https://github.com/bharathreddy55/GateLabs/blob/4b6cd66a577e1605e1fc66f86796688bc7a89d48/src/utils/railwayPaperEdition.js) with the saved history. Test the original paper (14), a saved reading revision (11) and a fresh paper (17) separately.
3. Run [the revised test](https://github.com/bharathreddy55/GateLabs/blob/4b6cd66a577e1605e1fc66f86796688bc7a89d48/tests/workspace.browser.mjs) alongside guest and Firestore checks. [The successful run](https://github.com/bharathreddy55/GateLabs/actions/runs/52700087748) passed 102 unit tests and both CI jobs. The change left exam content and scoring rules intact.

## Measuring scoring cost

[The benchmark](score-paper.mjs) calls the [actual scoring function](https://github.com/bharathreddy55/GateLabs/blob/4b6cd66a577e1605e1fc66f86796688bc7a89d48/src/utils/examEngine.js) with 100 synthetic single-choice questions. It checks 60 correct, 30 wrong and 10 skipped. At one-third negative marking, the expected score is 50.

| Run | Median µs per paper | p95 µs per paper |
| --- | ---: | ---: |
| 1 | 18.87 | 38.42 |
| 2 | 19.44 | 27.82 |
| 3 | 18.60 | 24.02 |

Each run used a fresh Node.js 24.11.1 process on Windows x64, 500 warm-up calls and 200 timed batches of 100 calls. Percentiles use nearest ranks across **batch averages**. The 60,000 measured calls exclude browser rendering, storage and network time. Results apply only to this fixture and machine.

### Reproduce locally

Save [score-paper.mjs](score-paper.mjs) beside the checkout. The script uses built-in Node.js modules and imports the scoring source directly.

```sh
git clone https://github.com/bharathreddy55/GateLabs.git
git -C GateLabs checkout --detach 4b6cd66a577e1605e1fc66f86796688bc7a89d48
node score-paper.mjs GateLabs
```

For the full application, follow the [development requirements](https://github.com/bharathreddy55/GateLabs/blob/4b6cd66a577e1605e1fc66f86796688bc7a89d48/README.md#development). Before releasing a build, open `/#/demo` in a fresh browser, submit a sample attempt and reopen it. Verify signed-in sync separately with test accounts. Fixtures cannot confirm deployed account permissions.

[Profile](../README.md)
