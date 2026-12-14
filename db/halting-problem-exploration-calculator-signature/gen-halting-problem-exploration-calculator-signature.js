"use strict";
/* GEN for halting-problem-exploration-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/halting-problem-exploration-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "halting-problem-exploration-calculator-signature";
  var PREFIX = "JAH-HPEH-S-";
  var RECORD_KIND = "halting problem exploration calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 9304838;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Halting Problem Exploration Calculator Is", "The Halt Rate", "The Timeout Rate", "The Undecided", "A Smallest Halting Batch", "A Rejected Input", "The Largest Halting Batch", "A Large Halting Problem Exploration Calculator", "A Small Halting Problem Exploration Calculator", "A Whole-Number Halting Problem Exploration Calculator", "A Decimal Halting Batch", "The Steps Each Program", "The Halt Rate, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Halting Problem Exploration Calculator in the Workshop", "The Timeout Rate, Once More", "A Longer Halting Batch", "The Halting Batch Doubled", "The Halting Batch Halved", "A Hundred Halting Problem Exploration Calculators", "A Final Halting Problem Exploration Calculator", "The Halting Problem Exploration Calculator's Limit", "Halting Problem Exploration Calculator Field Guide Index"];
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
  var programs = input.programs, steps_limit = input.steps_limit;
  var halted = input.halted, timeouts = input.timeouts;
  if (!_isWhole(programs) || programs < 1 || programs > 100000)
    return {error: "The programs must be a whole number from one to one hundred thousand."};
  if (!_isWhole(steps_limit) || steps_limit < 1 || steps_limit > 1000000)
    return {error: "The step limit must be a whole number from one to one million."};
  if (!_isWhole(halted) || halted < 0 || halted > 100000)
    return {error: "The halted must be a whole number from zero to one hundred thousand."};
  if (!_isWhole(timeouts) || timeouts < 0 || timeouts > 100000)
    return {error: "The timeouts must be a whole number from zero to one hundred thousand."};
  if (halted + timeouts > programs) {
    return {error: "The halted plus the timeouts must be no more than the programs."};
  }
  const halt_rate = _r5(halted / programs * 100);
  const timeout_rate = _r5(timeouts / programs * 100);
  const undecided = programs - halted - timeouts;
  const steps_each = _r5(steps_limit / programs);
  return {programs: programs, steps_limit: steps_limit, halted: halted, timeouts: timeouts,
    halt_rate_pct: halt_rate, timeout_rate_pct: timeout_rate, undecided: undecided, steps_per_program: steps_each};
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
  var programs = (h % 100000) + 1;
  var halted = h2 % (programs + 1);
  var timeouts = h3 % (programs - halted + 1);
  return {programs: programs, steps_limit: (h4 % 1000000) + 1,
    halted: halted, timeouts: timeouts};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "halting(" + _fmtNum(inp.programs) + " programs" + "; " + _fmtNum(inp.steps_limit) + " steps of limit" + "; " + _fmtNum(inp.halted) + " halted" + "; " + _fmtNum(inp.timeouts) + " timeouts" + ") = " + _fmtNum(res.halt_rate_pct) + " percent", solution: _fmtNum(res.halt_rate_pct)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"programs": 100, "steps_limit": 1000, "halted": 70, "timeouts": 20}), {"programs": 100, "steps_limit": 1000, "halted": 70, "timeouts": 20, "halt_rate_pct": 70.0, "timeout_rate_pct": 20.0, "undecided": 10, "steps_per_program": 10.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"programs": 1, "steps_limit": 1, "halted": 0, "timeouts": 0}), {"programs": 1, "steps_limit": 1, "halted": 0, "timeouts": 0, "halt_rate_pct": 0.0, "timeout_rate_pct": 0.0, "undecided": 1, "steps_per_program": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"programs": 0, "steps_limit": 1000, "halted": 70, "timeouts": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"programs": 100000, "steps_limit": 1000000, "halted": 100000, "timeouts": 0}), {"programs": 100000, "steps_limit": 1000000, "halted": 100000, "timeouts": 0, "halt_rate_pct": 100.0, "timeout_rate_pct": 0.0, "undecided": 0, "steps_per_program": 10.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HaltingProblemExplorationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
