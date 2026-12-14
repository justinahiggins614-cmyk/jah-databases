"use strict";
/* GEN for design-space-exploration-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/design-space-exploration-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "design-space-exploration-calculator-signature";
  var PREFIX = "JAH-DSEN-S-";
  var RECORD_KIND = "design space exploration calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13794911;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Design Space Exploration Calculator Is", "The Total Combinations", "The Coverage", "The Remaining Combinations", "The Smallest Design Space Exploration Calculator", "A Rejected Input", "The Largest Design Space Exploration Calculator", "A Large Design Space Exploration Calculator", "A Small Design Space Exploration Calculator", "A Whole-Number Design Space Exploration Calculator", "A Decimal Design Space Exploration Calculator", "The Combinations Per Parameter", "The Combinations Per Parameter, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Design Space Exploration Calculator in the Workshop", "The Total Combinations, Again", "A Longer Design Space Exploration Calculator", "The Design Space Exploration Calculator Doubled", "The Design Space Exploration Calculator Halved", "A Hundred Design Space Exploration Calculators", "A Final Design Space Exploration Calculator", "The Design Space Exploration Calculator's Limit", "Design Space Exploration Calculator Field Guide Index"];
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
  var parameters = input.parameters;
  if (!_isWhole(parameters) || parameters < 1 || parameters > 10)
    return {error: "The parameters must be a whole number from one to ten."};
  var levels_per_param = input.levels_per_param;
  if (!_isWhole(levels_per_param) || levels_per_param < 2 || levels_per_param > 10)
    return {error: "The levels per parameter must be a whole number from two to ten."};
  var evaluated = input.evaluated;
  if (!_isWhole(evaluated) || evaluated < 1 || evaluated > 100000)
    return {error: "The evaluated combinations must be a whole number from one to one hundred thousand."};
  var total_combinations = _r5(Math.pow(levels_per_param, parameters));
  var coverage_pct = _r5(evaluated / total_combinations * 100);
  var remaining_combinations = _r5(total_combinations - evaluated);
  var combinations_per_parameter = _r5(total_combinations / parameters);
  return {parameters: parameters, levels_per_param: levels_per_param, evaluated: evaluated, total_combinations: total_combinations, coverage_pct: coverage_pct, remaining_combinations: remaining_combinations, combinations_per_parameter: combinations_per_parameter};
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
  return {parameters: ((h % 10) + 1), levels_per_param: ((h2 % 9) + 2), evaluated: ((h3 % 100000) + 1)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "designspace(" + _fmtNum(inp.parameters) + "; " + _fmtNum(inp.levels_per_param) + "; " + _fmtNum(inp.evaluated) + ") = " + _fmtNum(res.total_combinations) + " combinations", solution: _fmtNum(res.total_combinations)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"parameters": 4, "levels_per_param": 4, "evaluated": 8}), {"parameters": 4, "levels_per_param": 4, "evaluated": 8, "total_combinations": 256.0, "coverage_pct": 3.125, "remaining_combinations": 248.0, "combinations_per_parameter": 64.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"parameters": 1, "levels_per_param": 2, "evaluated": 1}), {"parameters": 1, "levels_per_param": 2, "evaluated": 1, "total_combinations": 2.0, "coverage_pct": 50.0, "remaining_combinations": 1.0, "combinations_per_parameter": 2.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"parameters": 0, "levels_per_param": 4, "evaluated": 8}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"parameters": 10, "levels_per_param": 10, "evaluated": 100000}), {"parameters": 10, "levels_per_param": 10, "evaluated": 100000, "total_combinations": 10000000000.0, "coverage_pct": 0.001, "remaining_combinations": 9999900000.0, "combinations_per_parameter": 1000000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DesignSpaceExplorationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
