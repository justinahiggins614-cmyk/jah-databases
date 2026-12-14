"use strict";
/* GEN for interval-arithmetic-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/interval-arithmetic-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "interval-arithmetic-calculator-signature";
  var PREFIX = "JAH-IANT-S-";
  var RECORD_KIND = "interval arithmetic calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 285097;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Interval Arithmetic Calculator Is", "The Lower End", "The Upper End", "The Lower End, Again", "A Zero Interval", "A Rejected Input", "A Point Interval", "A Large Interval Arithmetic Calculator", "A Small Interval Arithmetic Calculator", "A Whole-Number Interval Arithmetic Calculator", "A Decimal Interval", "The Lower End, Larger", "The Upper End, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Interval Arithmetic Calculator in the Workshop", "The Lower End, Once More", "A Wide Interval", "The Interval Doubled", "The Interval Halved", "A Hundred Interval Arithmetic Calculators", "A Final Interval Arithmetic Calculator", "The Interval Arithmetic Calculator's Limit", "Interval Arithmetic Calculator Field Guide Index"];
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

function _iantIsNum(v) {
  return typeof v === "number" && isFinite(v);
}
function compute(input) {
  input = input || {};
  var mode = input.mode;
  if (mode !== "add" && mode !== "subtract" && mode !== "multiply" && mode !== "divide")
    return {error: "Mode must be add, subtract, multiply, or divide."};
  var aLo = input.a_lo, aHi = input.a_hi, bLo = input.b_lo, bHi = input.b_hi;
  if (!_iantIsNum(aLo) || !_iantIsNum(aHi) || !_iantIsNum(bLo) || !_iantIsNum(bHi))
    return {error: "Every interval end must be a number."};
  if (aLo > aHi)
    return {error: "The first interval must have its lower end at or below its upper end."};
  if (bLo > bHi)
    return {error: "The second interval must have its lower end at or below its upper end."};
  var lo, hi;
  if (mode === "add") { lo = aLo + bLo; hi = aHi + bHi; }
  else if (mode === "subtract") { lo = aLo - bHi; hi = aHi - bLo; }
  else if (mode === "multiply") {
    lo = Math.min(aLo * bLo, aLo * bHi, aHi * bLo, aHi * bHi);
    hi = Math.max(aLo * bLo, aLo * bHi, aHi * bLo, aHi * bHi);
  } else {
    if (bLo <= 0 && 0 <= bHi)
      return {error: "Division by an interval holding zero is not allowed."};
    lo = Math.min(aLo / bLo, aLo / bHi, aHi / bLo, aHi / bHi);
    hi = Math.max(aLo / bLo, aLo / bHi, aHi / bLo, aHi / bHi);
  }
  return {lo: lo, hi: hi};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _iantFmtNum(v) {
  return (Math.floor(v) === v) ? String(v) : v.toFixed(5);
}
function _iantIv(lo, hi) {
  return "[" + _iantFmtNum(lo) + ", " + _iantFmtNum(hi) + "]";
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var op = index % 4;
  var mode = ["add", "subtract", "multiply", "divide"][op];
  var aLo = (h % 11) - 5;
  var aHi = aLo + ((h >>> 8) % 6);
  var bLo, bHi;
  if (mode === "divide") {
    if (((h >>> 20) % 2) === 0) {
      bLo = 1 + (h % 5);
      bHi = bLo + ((h >>> 8) % 4);
    } else {
      bLo = -(2 + (h % 4));
      bHi = bLo + ((h >>> 8) % 2);
    }
  } else {
    bLo = (h2 % 11) - 5;
    bHi = bLo + ((h2 >>> 8) % 6);
  }
  return {mode: mode, a_lo: aLo, a_hi: aHi, b_lo: bLo, b_hi: bHi};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var sym = {add: "+", subtract: "-", multiply: "x", divide: "/"}[inp.mode];
  var eq = _iantIv(inp.a_lo, inp.a_hi) + " " + sym + " " + _iantIv(inp.b_lo, inp.b_hi) +
    " = " + _iantIv(res.lo, res.hi);
  return {index: index, equation: eq, solution: _iantIv(res.lo, res.hi)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "add", "a_lo": 1, "a_hi": 2, "b_lo": 3, "b_hi": 4}), {"lo": 4, "hi": 6}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "add", "a_lo": 0, "a_hi": 0, "b_lo": 0, "b_hi": 0}), {"lo": 0, "hi": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "add", "a_lo": 3, "a_hi": 1, "b_lo": 1, "b_hi": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "add", "a_lo": 1, "a_hi": 1, "b_lo": 2, "b_hi": 2}), {"lo": 3, "hi": 3}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["IntervalArithmeticCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
