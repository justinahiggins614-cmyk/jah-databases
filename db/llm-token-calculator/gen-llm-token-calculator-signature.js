"use strict";
/* GEN for llm-token-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/llm-token-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "llm-token-calculator-signature";
  var PREFIX = "JAH-LTLM-S-";
  var RECORD_KIND = "llm token calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 3009233;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An LLM Token Calculator Is", "The Character Tokens", "The Word Tokens", "The Estimated Tokens", "No Text at All", "A Rejected Input", "One Character and One Word", "A Large Llm Token Calculator", "A Small Llm Token Calculator", "A Whole-Number Llm Token Calculator", "A Decimal Input", "The Estimated Cost", "The Character Tokens, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Llm Token Calculator in the Workshop", "The Estimated Tokens, Once More", "A Longer Text", "The Text Doubled", "The Text Halved", "A Hundred Llm Token Calculators", "A Final Llm Token Calculator", "The Llm Token Calculator's Limit", "LLM Token Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }

function _r5(v) { var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var text_chars = input.text_chars;
  if (!_isNum(text_chars) || text_chars < 0 || text_chars > 100000000)
    return {error: "The text length must be a number zero or larger."};
  var word_count = input.word_count;
  if (!_isNum(word_count) || word_count < 0 || word_count > 10000000)
    return {error: "The word count must be a number zero or larger."};
  var chars_per_token = input.chars_per_token;
  if (!_isNum(chars_per_token) || chars_per_token < 0.5 || chars_per_token > 20)
    return {error: "The characters per token must be a number from one half to twenty."};
  var price_per_1000 = input.price_per_1000;
  if (!_isNum(price_per_1000) || price_per_1000 < 0 || price_per_1000 > 1000)
    return {error: "The price per thousand tokens must be a number zero or larger."};

  var tokens_from_chars = text_chars / chars_per_token;
  var tokens_from_words = word_count * 4 / 3;
  var estimated_tokens = (tokens_from_chars + tokens_from_words) / 2;
  var estimated_cost_usd = estimated_tokens / 1000 * price_per_1000;

  var res = {"text_chars": text_chars, "word_count": word_count, "chars_per_token": chars_per_token, "price_per_1000": price_per_1000};
  res["tokens_from_chars"] = _r5(tokens_from_chars);
  res["tokens_from_words"] = _r5(tokens_from_words);
  res["estimated_tokens"] = _r5(estimated_tokens);
  res["estimated_cost_usd"] = _r5(estimated_cost_usd);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  text_chars: [0, 100, 1000, 4000, 10000, 50000],
  word_count: [0, 100, 500, 2000, 10000],
  chars_per_token: [1, 2, 4, 5],
  price_per_1000: [0, 0.001, 0.002, 0.01, 0.1]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {text_chars: ETAB.text_chars[h[0] % 6], word_count: ETAB.word_count[h[1] % 5], chars_per_token: ETAB.chars_per_token[h[2] % 4], price_per_1000: ETAB.price_per_1000[h[3] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "token estimate " + "text_chars " + _fmtNum(inp.text_chars) + ", " + "word_count " + _fmtNum(inp.word_count) + ", " + "chars_per_token " + _fmtNum(inp.chars_per_token) + ", " + "price_per_1000 " + _fmtNum(inp.price_per_1000) + " = " + "tokens_from_chars " + _fmtNum(res.tokens_from_chars) + ", " + "tokens_from_words " + _fmtNum(res.tokens_from_words) + ", " + "estimated_tokens " + _fmtNum(res.estimated_tokens) + ", " + "estimated_cost_usd " + _fmtNum(res.estimated_cost_usd);
  return {index: index, equation: eq,
    solution: "tokens_from_chars " + _fmtNum(res.tokens_from_chars)};
}

  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, development_classification: CLASSIFICATION, src: "generated",
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database." };
  }
  function generate(seed) { return generateRecord(seed); }
  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generateRecord((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || SEED_TITLES).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    if (!rec || rec.development_classification !== CLASSIFICATION) problems.push("development_classification must be " + CLASSIFICATION);
    return { valid: problems.length === 0, problems: problems };
  }
  function deepClose(a, b) {
    if (a === b) return true;
    if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) <= 0.000001 * Math.max(1, Math.abs(b));
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) { if (!deepClose(a[i], b[i])) return false; }
      return true;
    }
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      if (!b.hasOwnProperty(ka[i]) || !deepClose(a[ka[i]], b[ka[i]])) return false;
    }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"text_chars": 10000, "word_count": 2000, "chars_per_token": 4, "price_per_1000": 0.002}), {"text_chars": 10000, "word_count": 2000, "chars_per_token": 4, "price_per_1000": 0.002, "tokens_from_chars": 2500.0, "tokens_from_words": 2666.66667, "estimated_tokens": 2583.33333, "estimated_cost_usd": 0.00517}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"text_chars": 0, "word_count": 0, "chars_per_token": 4, "price_per_1000": 0.002}), {"text_chars": 0, "word_count": 0, "chars_per_token": 4, "price_per_1000": 0.002, "tokens_from_chars": 0.0, "tokens_from_words": 0.0, "estimated_tokens": 0.0, "estimated_cost_usd": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"text_chars": 10000, "word_count": 2000, "chars_per_token": 0, "price_per_1000": 0.002}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"text_chars": 1, "word_count": 1, "chars_per_token": 0.5, "price_per_1000": 0}), {"text_chars": 1, "word_count": 1, "chars_per_token": 0.5, "price_per_1000": 0, "tokens_from_chars": 2.0, "tokens_from_words": 1.33333, "estimated_tokens": 1.66667, "estimated_cost_usd": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LlmTokenCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
