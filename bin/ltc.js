#!/usr/bin/env node
/**
 * ltc — LLM Trope Check CLI
 * Usage:
 *   ltc [file]          Scan a file
 *   echo "..." | ltc   Scan stdin
 *   ltc --help
 *   ltc --json [file]  JSON output
 *   ltc --list         List all known tropes
 */

import { readFileSync, existsSync } from 'fs';
import { scan } from '../src/index.js';
import { tropes, categories } from '../src/tropes.js';

const args = process.argv.slice(2);

// ── Flags ─────────────────────────────────────────────────────────────────────
const jsonMode = args.includes('--json');
const listMode = args.includes('--list');
const helpMode = args.includes('--help') || args.includes('-h');
const fileArg = args.find(a => !a.startsWith('-'));

// ── Help ──────────────────────────────────────────────────────────────────────
if (helpMode) {
  console.log(`
ltc — LLM Trope Check ${JSON.parse(readFileSync(new URL('../package.json', import.meta.url))).version}

Detect AI writing patterns in your text before you publish.

USAGE
  ltc [file]             Scan a file
  cat essay.md | ltc     Scan from stdin
  ltc --list             List all known tropes
  ltc --json [file]      JSON output (for scripts)
  ltc --help             Show this help

SCORE
  A (0-5)   Very human
  B (6-15)  Mostly human
  C (16-30) Somewhat AI-flavoured
  D (31-50) Heavily AI-flavoured
  F (51+)   Almost certainly AI

EXAMPLES
  ltc blog-post.md
  echo "Certainly! Let's delve into the tapestry." | ltc
  ltc --json README.md | jq '.score'
`.trim());
  process.exit(0);
}

// ── List tropes ───────────────────────────────────────────────────────────────
if (listMode) {
  if (jsonMode) {
    console.log(JSON.stringify(tropes.map(t => ({
      id: t.id, name: t.name, category: t.category, weight: t.weight, tip: t.tip,
    })), null, 2));
  } else {
    for (const cat of categories) {
      console.log(`\n\x1b[1m${cat}\x1b[0m`);
      for (const t of tropes.filter(x => x.category === cat)) {
        const w = '●'.repeat(t.weight) + '○'.repeat(3 - t.weight);
        console.log(`  ${w}  ${t.name}`);
        console.log(`        💡 ${t.tip}`);
      }
    }
  }
  process.exit(0);
}

// ── Read input ────────────────────────────────────────────────────────────────
async function readInput() {
  if (fileArg) {
    if (!existsSync(fileArg)) {
      console.error(`ltc: file not found: ${fileArg}`);
      process.exit(1);
    }
    return readFileSync(fileArg, 'utf8');
  }
  // stdin
  const isTTY = process.stdin.isTTY;
  if (isTTY) {
    console.error('ltc: No input. Pipe text or provide a file. Try: ltc --help');
    process.exit(1);
  }
  return new Promise((resolve, reject) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', chunk => (data += chunk));
    process.stdin.on('end', () => resolve(data));
    process.stdin.on('error', reject);
  });
}

const text = await readInput();

if (!text.trim()) {
  console.error('ltc: Input is empty.');
  process.exit(1);
}

const result = scan(text);

// ── JSON output ───────────────────────────────────────────────────────────────
if (jsonMode) {
  console.log(JSON.stringify(result, null, 2));
  process.exit(result.score > 30 ? 1 : 0);
}

// ── Human output ─────────────────────────────────────────────────────────────
const c = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  orange: '\x1b[38;5;208m',
  red: '\x1b[31m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m',
};

function scoreColor(score) {
  if (score <= 5) return c.green;
  if (score <= 15) return c.yellow;
  if (score <= 30) return c.orange;
  return c.red;
}

console.log('');
console.log(`${c.bold}LLM Trope Check${c.reset}  ${c.gray}${result.wordCount} words${c.reset}`);
console.log('─'.repeat(50));

// Score bar
const sc = scoreColor(result.score);
const barLen = Math.round(result.score / 2); // out of 50
const bar = '█'.repeat(Math.min(barLen, 50)) + '░'.repeat(50 - Math.min(barLen, 50));
console.log(`Score  ${sc}${c.bold}${result.score}/100${c.reset}  ${sc}${result.grade}  ${result.label}${c.reset}`);
console.log(`       ${sc}${bar}${c.reset}`);
console.log('');

if (result.findingCount === 0) {
  console.log(`${c.green}✓ No LLM tropes detected. Looks clean!${c.reset}`);
} else {
  console.log(`${c.bold}Found ${result.findingCount} pattern(s)${c.reset} across ${Object.keys(result.byCategory).length} categories:\n`);

  for (const [cat, findings] of Object.entries(result.byCategory)) {
    console.log(`${c.cyan}${c.bold}${cat}${c.reset}`);
    for (const f of findings) {
      const wDots = '●'.repeat(f.weight) + '○'.repeat(3 - f.weight);
      console.log(`  ${c.gray}L${f.line.toString().padStart(4)}${c.reset}  ${wDots}  ${c.bold}${f.name}${c.reset}`);
      console.log(`         ${c.dim}${f.context}${c.reset}`);
      console.log(`         ${c.yellow}💡 ${f.tip}${c.reset}`);
    }
    console.log('');
  }
}

console.log('─'.repeat(50));
if (result.score > 50) {
  console.log(`${c.red}This text reads strongly like AI output. Revise before publishing.${c.reset}`);
} else if (result.score > 15) {
  console.log(`${c.orange}Some AI patterns detected — consider revising flagged phrases.${c.reset}`);
} else {
  console.log(`${c.green}Looking good. Minor polish if needed.${c.reset}`);
}
console.log('');

// Exit code: 0 = clean/good, 1 = D/F grade
process.exit(result.grade === 'D' || result.grade === 'F' ? 1 : 0);
