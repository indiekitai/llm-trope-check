/**
 * @indiekitai/llm-trope-check — core scanner
 */

import { tropes } from './tropes.js';

/**
 * Scan text for LLM writing tropes.
 * @param {string} text - Input text to analyse
 * @returns {ScanResult}
 */
export function scan(text) {
  const lines = text.split('\n');
  const findings = [];
  const wordCount = text.split(/\s+/).filter(Boolean).length;

  for (const trope of tropes) {
    const re =
      trope.pattern instanceof RegExp
        ? new RegExp(trope.pattern.source, trope.pattern.flags)
        : new RegExp(trope.pattern.map(escapeRe).join('|'), 'gi');

    let match;
    while ((match = re.exec(text)) !== null) {
      // Compute line number
      const before = text.slice(0, match.index);
      const lineNo = before.split('\n').length;
      const lineText = lines[lineNo - 1]?.trim() ?? '';

      findings.push({
        trope: trope.id,
        name: trope.name,
        category: trope.category,
        weight: trope.weight,
        match: match[0],
        line: lineNo,
        context: lineText.slice(0, 120),
        tip: trope.tip,
      });
    }
  }

  // Deduplicate by (trope, line) — keep first occurrence per line
  const seen = new Set();
  const deduped = findings.filter(f => {
    const key = `${f.trope}:${f.line}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  // Score: penalise per-1000-words (cap at 100)
  const rawScore = deduped.reduce((acc, f) => acc + f.weight, 0);
  const normalised = wordCount > 0 ? (rawScore / wordCount) * 1000 : 0;
  const score = Math.min(Math.round(normalised * 10), 100); // 0-100

  // Grade
  const grade =
    score <= 5 ? 'A' :
    score <= 15 ? 'B' :
    score <= 30 ? 'C' :
    score <= 50 ? 'D' : 'F';

  const label =
    grade === 'A' ? 'Very human 🟢' :
    grade === 'B' ? 'Mostly human 🟡' :
    grade === 'C' ? 'Somewhat AI-flavoured 🟠' :
    grade === 'D' ? 'Heavily AI-flavoured 🔴' : 'Almost certainly AI ⛔';

  // Group by category
  const byCategory = {};
  for (const f of deduped) {
    byCategory[f.category] = byCategory[f.category] ?? [];
    byCategory[f.category].push(f);
  }

  return {
    wordCount,
    score,
    grade,
    label,
    findingCount: deduped.length,
    findings: deduped,
    byCategory,
  };
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * @typedef {Object} ScanResult
 * @property {number} wordCount
 * @property {number} score       - 0-100 LLM-ness score
 * @property {string} grade       - A/B/C/D/F
 * @property {string} label       - Human-readable label
 * @property {number} findingCount
 * @property {Finding[]} findings
 * @property {Object.<string, Finding[]>} byCategory
 */

/**
 * @typedef {Object} Finding
 * @property {string} trope
 * @property {string} name
 * @property {string} category
 * @property {number} weight
 * @property {string} match
 * @property {number} line
 * @property {string} context
 * @property {string} tip
 */
