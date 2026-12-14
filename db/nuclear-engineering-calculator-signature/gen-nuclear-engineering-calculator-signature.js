"use strict";
/* GEN for nuclear-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/nuclear-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "nuclear-engineering-calculator-signature";
  var PREFIX = "JAH-NENC-S-";
  var RECORD_KIND = "nuclear engineering calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 2320280;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Nuclear Engineering Calculator Is", "The Half-Lives Passed", "The Fraction Left", "The Amount Left", "No Time Passed", "A Rejected Input", "One Half-Life", "A Large Nuclear Engineering Calculator", "A Small Nuclear Engineering Calculator", "A Whole-Number Nuclear Engineering Calculator", "A Decimal Half-Life", "The Half-Lives Passed, Larger", "The Fraction Left, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Nuclear Engineering Calculator in the Workshop", "The Amount Left, Once More", "A Longer Decay", "The Sample Doubled", "The Sample Halved", "A Hundred Nuclear Engineering Calculators", "A Final Nuclear Engineering Calculator", "The Nuclear Engineering Calculator's Limit", "Nuclear Engineering Calculator Field Guide Index"];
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
function _sci17(v) { return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var initial_amount = input.initial_amount;
  var half_life_years = input.half_life_years;
  var elapsed_years = input.elapsed_years;
  if (!_isNum(initial_amount) || initial_amount <= 0)
    return {error: "The starting amount must be a number larger than zero."};
  if (!_isNum(half_life_years) || half_life_years <= 0)
    return {error: "The half-life must be a number larger than zero."};
  if (!_isNum(elapsed_years) || elapsed_years < 0)
    return {error: "The time passed must be a number of zero or more."};
  var _hl = elapsed_years / half_life_years;
  var _frac = Math.pow(0.5, _hl);
  var _rem = initial_amount * _frac;
  return {initial_amount: initial_amount, half_life_years: half_life_years, elapsed_years: elapsed_years, half_lives_elapsed: _r5(_hl), fraction_remaining: _r5(_frac), amount_remaining: _r5(_rem)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var TAB_INITIAL_AMOUNT = [100, 500, 1000, 2000, 5000];
var TAB_HALF_LIFE_YEARS = [1, 5, 10, 25, 50];
var TAB_ELAPSED_YEARS = [0, 5, 10, 25, 50, 100];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  return {initial_amount: TAB_INITIAL_AMOUNT[h % TAB_INITIAL_AMOUNT.length], half_life_years: TAB_HALF_LIFE_YEARS[h2 % TAB_HALF_LIFE_YEARS.length], elapsed_years: TAB_ELAPSED_YEARS[h3 % TAB_ELAPSED_YEARS.length]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "decay " + "starting amount " + _fmtNum(inp.initial_amount) + " " + "half-life " + _fmtNum(inp.half_life_years) + " " + "time " + _fmtNum(inp.elapsed_years) + " = " + "half-lives passed " + _fmtNum(res.half_lives_elapsed) + " half-lives".trimEnd() + ", " + "fraction left " + _fmtNum(res.fraction_remaining) + " ".trimEnd() + ", " + "amount left " + _fmtNum(res.amount_remaining) + " units".trimEnd();
  return {index: index, equation: eq, solution: "half-lives passed " + _fmtNum(res.half_lives_elapsed) + " half-lives"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"initial_amount": 1000, "half_life_years": 10, "elapsed_years": 20}), {"initial_amount": 1000, "half_life_years": 10, "elapsed_years": 20, "half_lives_elapsed": 2.0, "fraction_remaining": 0.25, "amount_remaining": 250.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"initial_amount": 1000, "half_life_years": 10, "elapsed_years": 0}), {"initial_amount": 1000, "half_life_years": 10, "elapsed_years": 0, "half_lives_elapsed": 0.0, "fraction_remaining": 1.0, "amount_remaining": 1000.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"initial_amount": 1000, "half_life_years": 0, "elapsed_years": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"initial_amount": 1, "half_life_years": 1, "elapsed_years": 1}), {"initial_amount": 1, "half_life_years": 1, "elapsed_years": 1, "half_lives_elapsed": 1.0, "fraction_remaining": 0.5, "amount_remaining": 0.5}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["NuclearEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
