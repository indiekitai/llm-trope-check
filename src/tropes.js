/**
 * LLM Writing Tropes Database
 * Patterns sourced from: tropes.fyi, HN discussions, PNAS research (arxiv:2410.16107),
 * and community observations.
 *
 * Each trope has:
 *   id        - unique slug
 *   name      - human label
 *   pattern   - RegExp or string[]
 *   weight    - penalty weight (1-3; 3 = very LLM-specific)
 *   category  - group for reporting
 *   tip       - one-line fix hint
 */

export const tropes = [
  // ── OPENERS & HEDGES ────────────────────────────────────────────────────────
  {
    id: 'certainly',
    name: '"Certainly!" opener',
    pattern: /\b(certainly|absolutely|of course)[!,]/gi,
    weight: 3,
    category: 'Openers & Affirmations',
    tip: 'Just answer. Skip the affirmation.',
  },
  {
    id: 'great_question',
    name: '"Great question!" praise',
    pattern: /\b(great|excellent|good|wonderful|fantastic)\s+(question|point|observation)\b/gi,
    weight: 3,
    category: 'Openers & Affirmations',
    tip: 'Sycophantic openers are a bot tell. Delete.',
  },
  {
    id: 'shoot_straight',
    name: '"I\'ll shoot straight with you"',
    pattern: /\b(i('ll| will|'m going to))\s+(shoot straight|be (honest|frank|direct|candid))/gi,
    weight: 2,
    category: 'Openers & Affirmations',
    tip: 'Just say the thing directly.',
  },
  {
    id: 'in_conclusion',
    name: '"In conclusion / To summarize" sign-off',
    pattern: /\b(in conclusion|to summarize|to sum up|in summary|all in all)[,:]?\s/gi,
    weight: 2,
    category: 'Openers & Affirmations',
    tip: 'Unnecessary academic closer. Cut it.',
  },

  // ── EM-DASH REFRAME ──────────────────────────────────────────────────────────
  {
    id: 'em_dash_reframe',
    name: '"It\'s not X — it\'s Y" em-dash reframe',
    pattern: /it'?s not .{3,40}[—–].{3,60}/gi,
    weight: 3,
    category: 'False Profundity',
    tip: 'This pattern creates fake insight. State the idea plainly.',
  },

  // ── BUZZWORD VOCABULARY ──────────────────────────────────────────────────────
  {
    id: 'delve',
    name: '"Delve" / "delving into"',
    pattern: /\bdelve[sd]?\b|\bdelving\b/gi,
    weight: 3,
    category: 'LLM Vocabulary',
    tip: 'Use "explore", "examine", "look at" instead.',
  },
  {
    id: 'tapestry',
    name: '"Tapestry" metaphor',
    pattern: /\btapestry\b/gi,
    weight: 3,
    category: 'LLM Vocabulary',
    tip: 'Overused metaphor. Find a specific image.',
  },
  {
    id: 'camaraderie',
    name: '"Camaraderie"',
    pattern: /\bcamaraderie\b/gi,
    weight: 3,
    category: 'LLM Vocabulary',
    tip: 'GPT-4o\'s most overused word per PNAS research. Use "friendship", "teamwork".',
  },
  {
    id: 'nuanced',
    name: '"Nuanced"',
    pattern: /\bnuanced\b/gi,
    weight: 2,
    category: 'LLM Vocabulary',
    tip: 'Show the nuance; don\'t just say the word.',
  },
  {
    id: 'comprehensive',
    name: '"Comprehensive"',
    pattern: /\bcomprehensive\b/gi,
    weight: 2,
    category: 'LLM Vocabulary',
    tip: 'Usually filler. Say what makes it thorough.',
  },
  {
    id: 'robust',
    name: '"Robust"',
    pattern: /\brobust\b/gi,
    weight: 1,
    category: 'LLM Vocabulary',
    tip: '"Robust" is consultant-speak. Be specific.',
  },
  {
    id: 'leverage',
    name: '"Leverage" (as verb)',
    pattern: /\bleverag(e|ing|ed|es)\b/gi,
    weight: 1,
    category: 'LLM Vocabulary',
    tip: 'Use "use" or "apply".',
  },
  {
    id: 'foster',
    name: '"Foster" (growth/connections)',
    pattern: /\bfoster(ing|ed|s)?\b/gi,
    weight: 2,
    category: 'LLM Vocabulary',
    tip: 'Too corporate. Prefer direct verbs.',
  },
  {
    id: 'embark',
    name: '"Embark on a journey"',
    pattern: /\bembark(ing|ed|s)?\s+(on|upon)\b/gi,
    weight: 3,
    category: 'LLM Vocabulary',
    tip: 'Classic AI travel metaphor. Just say what you\'re doing.',
  },
  {
    id: 'navigate_complexities',
    name: '"Navigate the complexities"',
    pattern: /\bnavigate\s+(the\s+)?(complex|intricate|challenging)/gi,
    weight: 3,
    category: 'LLM Vocabulary',
    tip: 'Hollow. Name the specific challenges.',
  },
  {
    id: 'unlock',
    name: '"Unlock" potential/value',
    pattern: /\bunlock(ing|ed|s)?\s+(the\s+)?(potential|power|value|secret|full)/gi,
    weight: 2,
    category: 'LLM Vocabulary',
    tip: 'Marketing cliché. Say what specifically becomes possible.',
  },
  {
    id: 'realm',
    name: '"In the realm of"',
    pattern: /\bin the realm of\b/gi,
    weight: 2,
    category: 'LLM Vocabulary',
    tip: 'In the realm of: delete this phrase.',
  },
  {
    id: 'landscape',
    name: '"The landscape" (as domain metaphor)',
    pattern: /\b(the\s+)?(current\s+)?(technology|ai|business|digital|competitive|ever-changing)\s+landscape\b/gi,
    weight: 2,
    category: 'LLM Vocabulary',
    tip: 'The landscape is everywhere. Say "field", "area", or be specific.',
  },
  {
    id: 'genuine_real',
    name: '"Genuine" / "real" / "honest" as filler intensifiers',
    pattern: /\b(genuinely|a genuine|it's real|it's honest|honest(ly)?,? this is)\b/gi,
    weight: 1,
    category: 'LLM Vocabulary',
    tip: 'These often signal Claude-era hedging. Cut unless necessary.',
  },

  // ── HEDGING PHRASES ──────────────────────────────────────────────────────────
  {
    id: 'worth_noting',
    name: '"It\'s worth noting"',
    pattern: /\bit'?s worth (noting|mentioning|emphasizing|pointing out)\b/gi,
    weight: 3,
    category: 'Hedging & Padding',
    tip: 'Just note it. The meta-comment adds nothing.',
  },
  {
    id: 'important_to_note',
    name: '"It is important to note"',
    pattern: /\bit (is|'s) important to (note|remember|understand|recognize)\b/gi,
    weight: 3,
    category: 'Hedging & Padding',
    tip: 'If it\'s important, say it directly.',
  },
  {
    id: 'moreover_furthermore',
    name: 'Overused connectors: "Moreover / Furthermore / Additionally"',
    pattern: /\b(moreover|furthermore|additionally)[,;]/gi,
    weight: 1,
    category: 'Hedging & Padding',
    tip: 'These feel academic. Use "Also," or restructure.',
  },
  {
    id: 'fascinating',
    name: '"Fascinating" (as hollow praise)',
    pattern: /\b(fascinating|intriguing)\s+(aspect|question|challenge|phenomenon|insight)\b/gi,
    weight: 2,
    category: 'Hedging & Padding',
    tip: 'Show why it\'s interesting rather than just labelling it so.',
  },

  // ── STRUCTURE TELLS ──────────────────────────────────────────────────────────
  {
    id: 'present_participle_opener',
    name: 'Present-participle sentence opener',
    pattern: /^(Being|Having|Considering|Recognizing|Understanding|Acknowledging|Noting|Recognizing|Embracing|Leveraging)\b/gim,
    weight: 2,
    category: 'Structural Tells',
    tip: 'LLMs love starting sentences this way. Recast as active subject.',
  },
  {
    id: 'as_an_ai',
    name: '"As an AI language model"',
    pattern: /\bas an ai( language model)?\b/gi,
    weight: 3,
    category: 'Structural Tells',
    tip: 'Hard bot-tell. Never publish this.',
  },
  {
    id: 'numbered_bullet_intro',
    name: '"Here are N ways/tips/steps" intro',
    pattern: /\bhere are \d+ (ways|tips|steps|strategies|reasons|things|key|important)\b/gi,
    weight: 2,
    category: 'Structural Tells',
    tip: 'Weak blog-post opener. Lead with the most interesting point.',
  },

  // ── ENTHUSIASM OVERCLAIM ─────────────────────────────────────────────────────
  {
    id: 'game_changer',
    name: '"Game-changer" / "revolutionary"',
    pattern: /\b(game[- ]changer|game[- ]changing|revolutionary|paradigm[- ]shift)\b/gi,
    weight: 2,
    category: 'Enthusiasm Overclaim',
    tip: 'Show why; don\'t claim grandly.',
  },
  {
    id: 'cutting_edge',
    name: '"Cutting-edge" / "state-of-the-art"',
    pattern: /\b(cutting[- ]edge|state[- ]of[- ]the[- ]art)\b/gi,
    weight: 1,
    category: 'Enthusiasm Overclaim',
    tip: 'Vague superlative. Name the specific advancement.',
  },
];

// Group tropes by category for reporting
export const categories = [...new Set(tropes.map(t => t.category))];
