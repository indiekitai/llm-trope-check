import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { scan } from '../src/index.js';

describe('scan()', () => {
  it('returns score 0 for clean human text', () => {
    const result = scan(
      'The meeting ran long. We decided to ship next Tuesday. ' +
      'Nobody agreed on the font. Classic. The code works now.'
    );
    assert.equal(result.grade, 'A');
    assert.equal(result.findingCount, 0);
  });

  it('detects "Certainly!" opener', () => {
    const result = scan('Certainly! Here is what you need to know.');
    const found = result.findings.some(f => f.trope === 'certainly');
    assert.ok(found, 'Should detect "Certainly!" opener');
  });

  it('detects "delve" usage', () => {
    const result = scan("Let's delve into the details of this approach.");
    const found = result.findings.some(f => f.trope === 'delve');
    assert.ok(found, 'Should detect "delve"');
  });

  it('detects "it\'s worth noting"', () => {
    const result = scan("It's worth noting that the API has a rate limit.");
    const found = result.findings.some(f => f.trope === 'worth_noting');
    assert.ok(found, 'Should detect "it\'s worth noting"');
  });

  it('detects em-dash reframe pattern', () => {
    const result = scan("It's not a bug — it's a feature that adds character.");
    const found = result.findings.some(f => f.trope === 'em_dash_reframe');
    assert.ok(found, 'Should detect em-dash reframe');
  });

  it('detects "tapestry"', () => {
    const result = scan('This forms a rich tapestry of modern solutions.');
    const found = result.findings.some(f => f.trope === 'tapestry');
    assert.ok(found);
  });

  it('gives F grade to heavy AI text', () => {
    const aiText = [
      'Certainly! Great question. It\'s worth noting that this is a fascinating challenge.',
      "Let's delve into the rich tapestry of camaraderie and foster collaboration.",
      'It\'s not a problem — it\'s an opportunity to navigate the complexities.',
      'In the realm of cutting-edge technology, we can unlock the full potential.',
      'To summarize, this comprehensive and robust solution is a game-changer.',
      'Here are 5 ways to embark on a journey of nuanced understanding.',
      'Moreover, it\'s important to note that this leverages state-of-the-art techniques.',
      'As an AI language model, I can absolutely provide a comprehensive overview.',
    ].join(' ');
    const result = scan(aiText);
    assert.ok(result.score > 30, `Expected score > 30, got ${result.score}`);
    assert.ok(['D', 'F'].includes(result.grade), `Expected D or F grade, got ${result.grade}`);
  });

  it('detects "leverage" as a verb (regression: pattern was missing leading "l")', () => {
    const result = scan('We should leverage our resources to win.');
    const found = result.findings.some(f => f.trope === 'leverage');
    assert.ok(found, 'Should detect "leverage"');
    // Guard against accidental matches on unrelated words like "everage"/"beverage"
    const beverage = scan('I poured a cold beverage.');
    assert.ok(
      !beverage.findings.some(f => f.trope === 'leverage'),
      'Should not flag "beverage" as leverage'
    );
  });

  it('deduplicates findings of the same trope on the same line', () => {
    const result = scan('delve delve delve');
    const delveFindings = result.findings.filter(f => f.trope === 'delve');
    assert.equal(delveFindings.length, 1, 'Same trope on one line counts once');
  });

  it('reports line numbers for findings', () => {
    const result = scan('clean first line.\nLet us delve here.');
    const delve = result.findings.find(f => f.trope === 'delve');
    assert.ok(delve);
    assert.equal(delve.line, 2);
  });

  it('handles empty input without throwing', () => {
    const result = scan('');
    assert.equal(result.wordCount, 0);
    assert.equal(result.score, 0);
    assert.equal(result.grade, 'A');
    assert.equal(result.findingCount, 0);
  });

  it('groups findings by category', () => {
    const result = scan("Certainly! Let's delve into this.");
    assert.ok(result.byCategory['Openers & Affirmations']);
    assert.ok(result.byCategory['LLM Vocabulary']);
  });

  it('returns correct word count', () => {
    const result = scan('one two three four five');
    assert.equal(result.wordCount, 5);
  });

  it('returns JSON-serialisable result', () => {
    const result = scan('Hello world. Let us delve deeper.');
    const json = JSON.stringify(result);
    assert.ok(json.length > 0);
    const parsed = JSON.parse(json);
    assert.equal(typeof parsed.score, 'number');
  });
});
