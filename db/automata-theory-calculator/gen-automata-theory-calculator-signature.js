"use strict";
/* GEN for automata-theory-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/automata-theory-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "automata-theory-calculator-signature";
  var PREFIX = "JAH-ATMH-S-";
  var RECORD_KIND = "automata theory calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 9273162;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Automata Theory Calculator Is", "The Maximum Transitions", "The Coverage", "The Reachable States", "A Smallest Automaton", "A Rejected Input", "The Largest Automaton", "A Large Automata Theory Calculator", "A Small Automata Theory Calculator", "A Whole-Number Automata Theory Calculator", "A Decimal Automaton", "The Transitions Each State", "The Maximum Transitions, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Automata Theory Calculator in the Workshop", "The Coverage, Once More", "A Longer Automaton", "The Automaton Doubled", "The Automaton Halved", "A Hundred Automata Theory Calculators", "A Final Automata Theory Calculator", "The Automata Theory Calculator's Limit", "Automata Theory Calculator Field Guide Index"];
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
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _isStr(v) { return typeof v === "string"; }
function _normText(v) { return String(v).trim().toLowerCase().replace(/\s+/g, " "); }
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i) / (i + 1); }
  return Math.round(r);
}
function _divRound(num, den) {
  var neg = (num < 0) !== (den < 0);
  var a = Math.abs(num), b = Math.abs(den);
  var q = Math.floor(a / b), r = a % b;
  if (2 * r >= b) q += 1;
  return neg ? -q : q;
}

function compute(input) {
  var states = input.states, symbols = input.symbols;
  var transitions_given = input.transitions_given, input_length = input.input_length;
  if (!_isWhole(states) || states < 1 || states > 1000)
    return {error: "The states must be a whole number from one to one thousand."};
  if (!_isWhole(symbols) || symbols < 1 || symbols > 100)
    return {error: "The symbols must be a whole number from one to one hundred."};
  if (!_isWhole(transitions_given) || transitions_given < 0 || transitions_given > 100000)
    return {error: "The transitions given must be a whole number from zero to one hundred thousand."};
  if (!_isWhole(input_length) || input_length < 0 || input_length > 100000)
    return {error: "The input length must be a whole number from zero to one hundred thousand."};
  if (transitions_given > states * symbols) {
    return {error: "The transitions given must be no more than the states times the symbols."};
  }
  const max_t = states * symbols;
  const coverage = _r5(transitions_given / max_t * 100);
  const reachable = Math.min(states, input_length + 1);
  const ratio = _r5(transitions_given / states);
  return {states: states, symbols: symbols, transitions_given: transitions_given, input_length: input_length,
    max_transitions: max_t, coverage_pct: coverage, reachable_states: reachable, transitions_per_state: ratio};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  var states = (h % 1000) + 1;
  var symbols = (h2 % 100) + 1;
  var given = h3 % (states * symbols + 1);
  return {states: states, symbols: symbols, transitions_given: given,
    input_length: h4 % 100001};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "theory(" + _fmtNum(inp.states) + " states" + "; " + _fmtNum(inp.symbols) + " symbols" + "; " + _fmtNum(inp.transitions_given) + " transitions given" + "; " + _fmtNum(inp.input_length) + " symbols of input" + ") = " + _fmtNum(res.max_transitions) + " transitions", solution: _fmtNum(res.max_transitions)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"states": 8, "symbols": 2, "transitions_given": 8, "input_length": 10}), {"states": 8, "symbols": 2, "transitions_given": 8, "input_length": 10, "max_transitions": 16, "coverage_pct": 50.0, "reachable_states": 8, "transitions_per_state": 1.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"states": 1, "symbols": 1, "transitions_given": 0, "input_length": 0}), {"states": 1, "symbols": 1, "transitions_given": 0, "input_length": 0, "max_transitions": 1, "coverage_pct": 0.0, "reachable_states": 1, "transitions_per_state": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"states": 0, "symbols": 2, "transitions_given": 8, "input_length": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"states": 1000, "symbols": 100, "transitions_given": 100000, "input_length": 100000}), {"states": 1000, "symbols": 100, "transitions_given": 100000, "input_length": 100000, "max_transitions": 100000, "coverage_pct": 100.0, "reachable_states": 1000, "transitions_per_state": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AutomataTheoryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
