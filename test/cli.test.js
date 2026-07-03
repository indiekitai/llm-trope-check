import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const BIN = fileURLToPath(new URL('../bin/ltc.js', import.meta.url));

function run(args, input) {
  try {
    const stdout = execFileSync('node', [BIN, ...args], {
      input: input ?? '',
      encoding: 'utf8',
    });
    return { stdout, code: 0 };
  } catch (err) {
    // execFileSync throws on non-zero exit; capture stdout + code
    return { stdout: err.stdout ?? '', code: err.status ?? 1 };
  }
}

describe('ltc CLI', () => {
  it('--help prints usage and exits 0', () => {
    const { stdout, code } = run(['--help']);
    assert.equal(code, 0);
    assert.match(stdout, /USAGE/);
  });

  it('--list prints trope categories', () => {
    const { stdout, code } = run(['--list']);
    assert.equal(code, 0);
    assert.match(stdout, /LLM Vocabulary/);
  });

  it('--list --json emits valid JSON array', () => {
    const { stdout, code } = run(['--list', '--json']);
    assert.equal(code, 0);
    const parsed = JSON.parse(stdout);
    assert.ok(Array.isArray(parsed));
    assert.ok(parsed.length > 0);
    assert.ok(parsed[0].id && parsed[0].name);
  });

  it('scans stdin and exits 1 on heavy AI text', () => {
    const { stdout, code } = run(
      [],
      "Certainly! Let's delve into the tapestry of camaraderie."
    );
    assert.equal(code, 1);
    assert.match(stdout, /LLM Trope Check/);
  });

  it('exits 0 on clean text', () => {
    const { code } = run([], 'The meeting ran long. We shipped on Tuesday.');
    assert.equal(code, 0);
  });

  it('--json on clean text emits a numeric score and exits 0', () => {
    const { stdout, code } = run(
      ['--json'],
      'The meeting ran long. We shipped on Tuesday.'
    );
    assert.equal(code, 0);
    const parsed = JSON.parse(stdout);
    assert.equal(typeof parsed.score, 'number');
  });
});
