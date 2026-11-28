import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

test('Lab deep links, keyboard selection, announcements and browser Back stay in sync', () => {
  const source = readFileSync(new URL('../src/components/DecisionLab.astro', import.meta.url), 'utf8');
  const script = source.match(/<script>([\s\S]*?)<\/script>/)[1];
  const ids = ['mode', 'failure', 'unknown', 'score'];
  const buttons = ids.map(id => ({
    dataset: { scenario: id }, listeners: {},
    setAttribute(name, value) { this[name] = value; },
    addEventListener(name, callback) { this.listeners[name] = callback; },
    querySelector() { return { textContent: id }; },
    focus() { this.focused = true; },
  }));
  const panels = ids.map(id => ({ dataset: { panel: id } }));
  const status = { textContent: '' };
  const listeners = {};
  const location = { href: 'https://example.com/?other=keep&case=score#doc-lab' };
  const root = { querySelector: () => status, classList: { add() {} } };
  const historyEntries = [];
  const context = {
    URL,
    document: {
      querySelector: () => root,
      querySelectorAll: selector => selector === '.scen__btn' ? buttons : panels,
    },
    window: { location, addEventListener: (name, cb) => { listeners[name] = cb; } },
    history: { pushState(_state, _unused, url) { historyEntries.push(location.href); location.href = String(url); } },
  };
  vm.runInNewContext(ts.transpile(script, { target: ts.ScriptTarget.ES2022 }), context);
  assert.equal(panels[3].dataset.active, 'true');
  assert.equal(status.textContent, '');
  buttons[1].listeners.click();
  assert.equal(new URL(location.href).searchParams.get('case'), 'failure');
  assert.equal(new URL(location.href).searchParams.get('other'), 'keep');
  assert.match(status.textContent, /Case 2 of 4/);
  location.href = historyEntries.pop();
  listeners.popstate();
  assert.equal(panels[3].dataset.active, 'true');
  buttons[3].listeners.keydown({ key: 'ArrowRight', preventDefault() {} });
  assert.equal(buttons[0].focused, true);
  assert.equal(panels[0].dataset.active, 'true');
  location.href = 'https://example.com/?case=invalid';
  listeners.popstate();
  assert.equal(panels[0].dataset.active, 'true');
});
