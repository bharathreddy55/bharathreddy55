// Run with Node 24+. Pass the path to a local GateLabs checkout.
import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.argv[2];
if (!root) throw new Error('Usage: node score-paper.mjs <GateLabs directory>');
const { scorePaper } = await import(pathToFileURL(resolve(root, 'src/utils/examEngine.js')).href);

// A deterministic mix of correct, wrong and omitted single-choice answers.
const answers = {};
const questions = Array.from({ length: 100 }, (_, i) => {
  const id = 'q' + i;
  if (i % 10 < 6) answers[id] = 0;
  else if (i % 10 < 9) answers[id] = 1;
  return { id, type: 'MCQ', marks: 1, correctAnswer: 0 };
});
const score = () => scorePaper('rrb', questions, answers);
const sample = score();
assert.deepEqual([sample.correctCount, sample.wrongCount, sample.skippedCount], [60, 30, 10]);
assert.ok(Math.abs(sample.score - 50) < 1e-8);
const warmup = 500, batches = 200, perBatch = 100;
for (let i = 0; i < warmup; i++) score();
const timings = [];
let checksum = 0;
for (let b = 0; b < batches; b++) {
  const start = performance.now();
  for (let i = 0; i < perBatch; i++) checksum += score().score;
  timings.push(1000 * (performance.now() - start) / perBatch);
}
assert.ok(Math.abs(checksum - 50 * batches * perBatch) < 0.001);
timings.sort((a, b) => a - b);
const percentile = p => Number(timings[Math.ceil(p * timings.length) - 1].toFixed(2));
console.log(JSON.stringify({
  node: process.version, platform: process.platform, arch: process.arch,
  warmup, batches, perBatch, questions: questions.length, expectedScore: 50,
  unit: 'microseconds per paper, batch averages',
  median: percentile(0.5), p95: percentile(0.95)
}));
