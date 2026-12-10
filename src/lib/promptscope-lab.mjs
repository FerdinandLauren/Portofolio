/**
 * Decision rules for PromptScope, used by The Decision Lab.
 *
 * These rules re-implement the behaviour documented in the PromptScope repository so it can be
 * walked in the browser and checked by a test:
 *   - Demo Mode when no provider key is usable:         README, "Live AI Mode, Demo Mode"
 *   - provider fallback and error classification:       lib/ai/errors.ts, lib/ai/router.ts
 *   - unknown answers recorded as assumptions:          lib/ai/discovery.ts, brief sections
 *   - overall score = rounded mean of eight dimensions: lib/scoring/calculate-score.ts
 *   - append-only version history:                      lib/storage/prompt-storage.ts
 *
 * The application remains the source of truth. This module exists so the same rules can be
 * exercised without running the app.
 */

export const DEMO_LABEL = 'DEMO DATA';
export const DRAFT_LABEL = 'Local draft: not an AI response';

const RETRYABLE = new Set([
  'rate_limit',
  'provider_overloaded',
  'provider_error',
  'timeout',
  'network',
]);

/**
 * Choose the mode for a request, based on whether any provider key is usable.
 * @param {{hasUsableKey: boolean}} input
 */
export function resolveMode({ hasUsableKey }) {
  if (hasUsableKey) {
    return {
      mode: 'live',
      label: 'Live AI Mode',
      requestLeaves: true,
      sourceLabel: null,
      note: 'At least one provider is usable, so discovery and generation go through the server route.',
    };
  }
  return {
    mode: 'demo',
    label: 'Demo Mode',
    requestLeaves: false,
    sourceLabel: DEMO_LABEL,
    note: 'No provider is usable, so the deterministic engine runs locally and every result is labelled DEMO DATA.',
  };
}

/**
 * Decide what happens after a provider error.
 * Retryable errors switch provider; with no provider left, the app composes a labelled local draft.
 * Rejected keys, bad requests, unknown models and invalid output are reported, not retried.
 * @param {{errorCode: string, fallbackAvailable?: boolean}} input
 */
export function handleProviderFailure({ errorCode, fallbackAvailable = false }) {
  const retryable = RETRYABLE.has(errorCode);
  if (retryable && fallbackAvailable) {
    return {
      action: 'fallback',
      label: 'Next provider',
      retried: true,
      tone: 'warn',
      note: 'Retryable error: switch provider while keeping the same prompt, system instruction and validation.',
    };
  }
  if (retryable) {
    return {
      action: 'draft',
      label: DRAFT_LABEL,
      retried: true,
      tone: 'warn',
      note: 'No provider left: compose a local draft and label it, so a failure never looks like model output.',
    };
  }
  return {
    action: 'report',
    label: 'Reported, not retried',
    retried: false,
    tone: 'stop',
    note: 'A rejected key, bad request, unknown model or invalid output is reported instead of retried.',
  };
}

/**
 * Classify an interview answer. Only text the writer supplied becomes a confirmed requirement.
 * @param {{status: 'unknown'|'skipped'|'answered', answer?: string}} input
 */
export function recordAnswer({ status, answer = '' }) {
  if (status === 'unknown') {
    return {
      classification: 'assumption',
      confirmed: false,
      open: false,
      note: 'A recommendation with its rationale is recorded as an assumption, never as a confirmed requirement.',
    };
  }
  if (status === 'skipped' || answer.trim() === '') {
    return {
      classification: 'open',
      confirmed: false,
      open: true,
      note: 'The area stays under open questions and is never written into confirmed requirements.',
    };
  }
  return {
    classification: 'input',
    confirmed: true,
    open: false,
    note: 'Recorded as Your input, because the writer supplied it.',
  };
}

/**
 * Compute the overall score from exactly eight dimension scores.
 * The model's self-reported total is kept only for display and never trusted.
 * @param {{dimensions: number[], modelReportedTotal?: number|null}} input
 */
export function scorePrompt({ dimensions, modelReportedTotal = null }) {
  if (!Array.isArray(dimensions) || dimensions.length !== 8) {
    throw new Error('Expected exactly eight dimension scores.');
  }
  for (const value of dimensions) {
    if (!Number.isFinite(value) || value < 0 || value > 100) {
      throw new Error('Dimension scores must be between 0 and 100.');
    }
  }
  const overall = Math.round(dimensions.reduce((sum, value) => sum + value, 0) / 8);
  const band =
    overall >= 80
      ? 'strong prompt'
      : overall >= 60
        ? 'good foundation'
        : overall >= 40
          ? 'developing'
          : 'needs significant improvement';

  return {
    dimensions: [...dimensions],
    overall,
    band,
    modelReportedTotal,
    modelTotalIgnored: modelReportedTotal !== null,
    note: 'Overall score is the rounded mean of the eight dimensions, computed by the server.',
  };
}

/**
 * Compare two overall scores. The delta may be negative; length alone never raises a score.
 * @param {{original: number, improved: number}} input
 */
export function compareScores({ original, improved }) {
  const delta = improved - original;
  return {
    delta,
    direction: delta > 0 ? 'improved' : delta < 0 ? 'declined' : 'unchanged',
    note: 'Delta = improved − original. A revision is allowed to score lower, and the interface says so.',
  };
}

/**
 * The four cases shown in The Decision Lab. Each step is one request against the rules above.
 */
export const SCENARIOS = [
  {
    id: 'mode',
    title: 'Open the studio with no API key',
    question: 'Does the tool still work when nobody has a provider key?',
    preconditions: [
      'No provider key in the environment',
      'No key saved in Settings',
      'The visitor opens the guided builder',
    ],
    rules: [
      'C1 Demo Mode must run the whole workflow locally',
      'Both modes share one rubric, schema and interface',
      'Every demo result is labelled DEMO DATA',
    ],
    requirement: 'C1, C2',
    checkedBy: 'Demo engine and discovery tests',
    test: 'tests/ai/discovery.test.ts',
    edges: [
      'The same idea produces the same demo output twice, so a reviewer can reproduce it.',
      'Two prompts are comparable only when they were evaluated in the same mode.',
    ],
    evidence: 'verified',
  },
  {
    id: 'failure',
    title: 'The live provider fails mid-generation',
    question: 'What does the writer see when a live call fails?',
    preconditions: [
      'Live AI Mode is active',
      'The first provider answers 429 rate limit',
    ],
    rules: [
      'Retryable errors switch provider, keeping the same prompt and validation',
      'With no provider left, compose a local draft',
      'A failed call must never look like model output',
    ],
    requirement: 'C5',
    checkedBy: 'Error mapping and routing tests',
    test: 'tests/ai/errors.test.ts',
    edges: [
      'A rejected key, bad request, unknown model or invalid output is reported instead of retried.',
      'A rate limit and a quota problem are classified differently, so a quota is not retried forever.',
    ],
    evidence: 'verified',
  },
  {
    id: 'unknown',
    title: 'The writer answers “I don’t know”',
    question: 'Does an unanswered question quietly become a fact?',
    preconditions: [
      'The guided interview is running',
      'One question has no known answer',
      'The brief is about to be assembled',
    ],
    rules: [
      '“I don’t know” returns a recommendation recorded as an assumption',
      '“Skip” leaves the area open',
      'Only Your input becomes a confirmed requirement',
    ],
    requirement: 'C4',
    checkedBy: 'Unknown and skipped answer tests',
    test: 'tests/ai/discovery.test.ts',
    edges: [
      'An assumption section is marked as an assumption in the brief, not merged into requirements.',
      'A skipped question never appears among the confirmed user sections.',
    ],
    evidence: 'verified',
  },
  {
    id: 'score',
    title: 'A longer revision scores lower',
    question: 'Will the tool admit that a revision made the prompt worse?',
    preconditions: [
      'The original prompt scored 68',
      'The revision is longer but adds no constraints',
      'The model reports a total of 92 for the revision',
    ],
    rules: [
      'Overall score = rounded mean of the eight dimensions, computed by the server',
      'A model-reported total is not trusted',
      'Delta can be negative; length alone never raises a score',
    ],
    requirement: 'C3',
    checkedBy: 'Scoring and comparison tests',
    test: 'tests/scoring/calculate-score.test.ts',
    edges: [
      'Scores outside 0 to 100 are rejected instead of being clamped silently.',
      'A score of 100 requires all eight dimensions to be at least 96, not one perfect axis.',
    ],
    evidence: 'verified',
  },
];

/**
 * Run one scenario and return the frames to display: request, decision, resulting state.
 * @param {string} id
 */
export function runScenario(id) {
  const scenario = SCENARIOS.find((s) => s.id === id);
  if (!scenario) throw new Error(`Unknown scenario: ${id}`);

  const frames = [];

  if (id === 'mode') {
    const first = resolveMode({ hasUsableKey: false });
    const second = resolveMode({ hasUsableKey: false });
    frames.push({
      label: 'Open the guided builder',
      requests: [{ who: 'Server', tone: 'ok', verdict: first.label, note: first.note }],
      states: [
        { label: 'mode', value: first.mode },
        { label: 'data', value: DEMO_LABEL },
        { label: 'request', value: 'stays local' },
      ],
    });
    frames.push({
      label: 'Score the draft',
      requests: [
        {
          who: 'Analyzer',
          tone: 'ok',
          verdict: 'scored in Demo Mode',
          note: second.note + ' The result is still labelled DEMO DATA.',
        },
      ],
      states: [
        { label: 'mode', value: second.mode },
        { label: 'score', value: 'available' },
        { label: 'provider', value: 'none' },
      ],
    });
    return frames;
  }

  if (id === 'failure') {
    const steps = [
      { label: 'Provider answers 429', input: { errorCode: 'rate_limit', fallbackAvailable: true } },
      { label: 'Last provider also fails', input: { errorCode: 'rate_limit', fallbackAvailable: false } },
      { label: 'A rejected key arrives', input: { errorCode: 'invalid_api_key', fallbackAvailable: true } },
    ];
    for (const step of steps) {
      const result = handleProviderFailure(step.input);
      const states =
        result.action === 'report'
          ? [
              { label: 'retried', value: 'no' },
              { label: 'reason', value: step.input.errorCode },
            ]
          : result.action === 'draft'
            ? [
                { label: 'output', value: 'labelled draft' },
                { label: 'claim', value: 'not AI' },
              ]
            : [
                { label: 'mode', value: 'live' },
                { label: 'prompt', value: 'unchanged' },
                { label: 'provider', value: 'switched' },
              ];
      frames.push({
        label: step.label,
        requests: [{ who: 'Router', tone: result.tone, verdict: result.label, note: result.note }],
        states,
      });
    }
    return frames;
  }

  if (id === 'unknown') {
    let assumptions = 0;
    let open = 0;
    let confirmed = 0;
    const steps = [
      { label: 'Answer “I don’t know”', input: { status: 'unknown' } },
      { label: 'Answer “Skip”', input: { status: 'skipped' } },
      {
        label: 'Answer with a real note',
        input: { status: 'answered', answer: 'Every request needs department manager approval.' },
      },
    ];
    for (const step of steps) {
      const result = recordAnswer(step.input);
      if (result.classification === 'assumption') assumptions += 1;
      if (result.open) open += 1;
      if (result.confirmed) confirmed += 1;
      frames.push({
        label: step.label,
        requests: [
          {
            who: 'Brief',
            tone: result.confirmed ? 'ok' : result.open ? 'stop' : 'warn',
            verdict:
              result.classification === 'assumption'
                ? 'assumption recorded'
                : result.classification === 'open'
                  ? 'open question'
                  : 'Your input',
            note: result.note,
          },
        ],
        states: [
          { label: 'confirmed', value: String(confirmed) },
          { label: 'assumptions', value: String(assumptions) },
          { label: 'open', value: String(open) },
        ],
      });
    }
    return frames;
  }

  // score
  const originalScores = [70, 75, 65, 60, 55, 65, 80, 70];
  const revisionScores = [62, 70, 58, 55, 50, 60, 64, 58];
  const original = scorePrompt({ dimensions: originalScores, modelReportedTotal: 88 });
  const revision = scorePrompt({ dimensions: revisionScores, modelReportedTotal: 92 });
  const comparison = compareScores({ original: original.overall, improved: revision.overall });

  frames.push({
    label: 'Score the original',
    requests: [
      {
        who: 'Analyzer',
        tone: 'ok',
        verdict: `${original.overall} · ${original.band}`,
        note: `${original.note} The model reported 88; that total is ignored.`,
      },
    ],
    states: [
      { label: 'overall', value: String(original.overall) },
      { label: 'band', value: original.band },
      { label: 'model total', value: 'ignored' },
    ],
  });
  frames.push({
    label: 'Score the longer revision',
    requests: [
      {
        who: 'Analyzer',
        tone: 'warn',
        verdict: `${revision.overall} · ${comparison.direction}`,
        note: `${comparison.note} The model reported 92; the interface still shows a decline.`,
      },
    ],
    states: [
      { label: 'overall', value: String(revision.overall) },
      { label: 'delta', value: String(comparison.delta) },
      { label: 'direction', value: comparison.direction },
    ],
  });
  return frames;
}
