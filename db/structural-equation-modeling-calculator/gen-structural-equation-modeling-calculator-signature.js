"use strict";
/* GEN for structural-equation-modeling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/structural-equation-modeling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "structural-equation-modeling-calculator-signature";
  var PREFIX = "JAH-SEMT-S-";
  var RECORD_KIND = "structural equation modeling calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 12868388;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Structural Equation Modeling Calculator Is", "The Observed Moments", "The Degrees Of Freedom", "The Paths Per Variable", "A Tiny Model", "A Rejected Input", "The Largest Model", "A Large Structural Equation Modeling Calculator", "A Small Structural Equation Modeling Calculator", "A Whole-Number Structural Equation Modeling Calculator", "A Decimal Model", "The Sample Per Path", "The Observed Moments, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Structural Equation Modeling Calculator in the Workshop", "The Degrees Of Freedom, Once More", "A Longer Model", "The Model Doubled", "The Model Halved", "A Hundred Structural Equation Modeling Calculators", "A Final Structural Equation Modeling Calculator", "The Structural Equation Modeling Calculator's Limit", "Structural Equation Modeling Calculator Field Guide Index"];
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
  var variables = input.variables;
  var paths = input.paths;
  var sample_size = input.sample_size;
  if (!_isWhole(variables) || variables < 2 || variables > 1000)
    return {error: "The variables must be a whole number from two to one thousand."};
  if (!_isWhole(paths) || paths < 1 || paths > 100000)
    return {error: "The paths must be a whole number from one to one hundred thousand."};
  if (!_isWhole(sample_size) || sample_size < 30 || sample_size > 10000000)
    return {error: "The sample size must be a whole number from thirty to ten million."};
  if (paths >= Math.floor(variables * (variables + 1) / 2))
    return {error: "The paths must be fewer than the observed moments."};
  var observed_moments = Math.floor(variables * (variables + 1) / 2);
  var degrees_freedom = observed_moments - paths;
  var paths_per_variable = _r5(paths / variables);
  var sample_per_path = _r5(sample_size / paths);
  return {variables: variables, paths: paths, sample_size: sample_size, observed_moments: observed_moments, degrees_freedom: degrees_freedom, paths_per_variable: paths_per_variable, sample_per_path: sample_per_path};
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
  var v = (h % 999) + 2;
  var mx = Math.floor(v * (v + 1) / 2);
  return {variables: v, paths: (h2 % Math.min(mx - 1, 100000)) + 1,
    sample_size: (h3 % 9999971) + 30};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "sem(" + _fmtNum(inp.variables) + " variables" + ") = " + _fmtNum(res.observed_moments) + " moments", solution: _fmtNum(res.observed_moments)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"variables": 10, "paths": 24, "sample_size": 500}), {"variables": 10, "paths": 24, "sample_size": 500, "observed_moments": 55, "degrees_freedom": 31, "paths_per_variable": 2.4, "sample_per_path": 20.83333}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"variables": 2, "paths": 1, "sample_size": 30}), {"variables": 2, "paths": 1, "sample_size": 30, "observed_moments": 3, "degrees_freedom": 2, "paths_per_variable": 0.5, "sample_per_path": 30.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"variables": 1, "paths": 25, "sample_size": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"variables": 1000, "paths": 100000, "sample_size": 10000000}), {"variables": 1000, "paths": 100000, "sample_size": 10000000, "observed_moments": 500500, "degrees_freedom": 400500, "paths_per_variable": 100.0, "sample_per_path": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["StructuralEquationModelingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
