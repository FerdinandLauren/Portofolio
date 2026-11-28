import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  resolveMode,
  handleProviderFailure,
  recordAnswer,
  scorePrompt,
  compareScores,
  runScenario,
  SCENARIOS,
  DEMO_LABEL,
} from '../src/lib/promptscope-lab.mjs';

// These assertions mirror the behaviour documented and tested in the PromptScope repository.
// If the rules in the lab ever drift from that behaviour, this test fails.

test('no usable provider key falls back to Demo Mode and transmits nothing', () => {
  const r = resolveMode({ hasUsableKey: false });
  assert.equal(r.mode, 'demo');
  assert.equal(r.requestLeaves, false);
  assert.equal(r.sourceLabel, DEMO_LABEL);
});

test('a usable provider key selects Live AI Mode', () => {
  const r = resolveMode({ hasUsableKey: true });
  assert.equal(r.mode, 'live');
  assert.equal(r.requestLeaves, true);
  assert.equal(r.sourceLabel, null);
});

test('a retryable error switches provider when a fallback exists', () => {
  const r = handleProviderFailure({ errorCode: 'rate_limit', fallbackAvailable: true });
  assert.equal(r.action, 'fallback');
  assert.equal(r.retried, true);
});

test('a retryable error with no provider left produces a labelled local draft', () => {
  const r = handleProviderFailure({ errorCode: 'timeout', fallbackAvailable: false });
  assert.equal(r.action, 'draft');
  assert.match(r.label, /Local draft/);
  assert.match(r.label, /not an AI response/);
});

test('a rejected key is reported, not retried', () => {
  const r = handleProviderFailure({ errorCode: 'invalid_api_key', fallbackAvailable: true });
  assert.equal(r.action, 'report');
  assert.equal(r.retried, false);
});

test('a quota problem is not treated as a retryable rate limit', () => {
  const r = handleProviderFailure({ errorCode: 'quota_exceeded', fallbackAvailable: true });
  assert.equal(r.action, 'report');
  assert.equal(r.retried, false);
});

test('an unknown answer is recorded as an assumption, never a confirmed requirement', () => {
  const r = recordAnswer({ status: 'unknown' });
  assert.equal(r.classification, 'assumption');
  assert.equal(r.confirmed, false);
  assert.equal(r.open, false);
});

test('a skipped answer stays open and out of confirmed requirements', () => {
  const r = recordAnswer({ status: 'skipped' });
  assert.equal(r.classification, 'open');
  assert.equal(r.confirmed, false);
  assert.equal(r.open, true);
});

test('text supplied by the writer becomes confirmed input', () => {
  const r = recordAnswer({ status: 'answered', answer: 'Every request needs manager approval.' });
  assert.equal(r.classification, 'input');
  assert.equal(r.confirmed, true);
});

test('the overall score is the rounded mean of the eight dimensions', () => {
  const r = scorePrompt({ dimensions: [45, 60, 55, 40, 50, 35, 75, 50] });
  assert.equal(r.overall, 51);
  assert.equal(r.band, 'developing');
});

test('the model-reported total is ignored rather than trusted', () => {
  const r = scorePrompt({ dimensions: [50, 50, 50, 50, 50, 50, 50, 50], modelReportedTotal: 99 });
  assert.equal(r.overall, 50);
  assert.equal(r.modelTotalIgnored, true);
});

test('out-of-range dimension scores are rejected, not clamped', () => {
  assert.throws(() => scorePrompt({ dimensions: [101, 0, 0, 0, 0, 0, 0, 0] }), /0 and 100/);
  assert.throws(() => scorePrompt({ dimensions: [1, 2, 3] }), /eight/);
});

test('a revision can score lower, and the delta says so', () => {
  const r = compareScores({ original: 68, improved: 60 });
  assert.equal(r.delta, -8);
  assert.equal(r.direction, 'declined');
});

test('every scenario in the lab runs and produces complete frames', () => {
  for (const { id } of SCENARIOS) {
    const frames = runScenario(id);
    assert.ok(frames.length > 0, `${id} produced no frames`);
    for (const frame of frames) {
      assert.ok(frame.requests.length > 0, `${id} frame has no requests`);
      for (const request of frame.requests) {
        assert.ok(['ok', 'stop', 'warn'].includes(request.tone), `${id} has an unknown tone`);
        assert.ok(request.verdict.length > 0, `${id} has an empty verdict`);
        assert.ok(request.note.length > 0, `${id} has an empty note`);
      }
      assert.ok(frame.states.length > 0, `${id} frame has no state`);
    }
  }
});