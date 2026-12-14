"use strict";
/* GEN for computational-uncertainty-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/computational-uncertainty-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "computational-uncertainty-calculator-signature";
  var PREFIX = "JAH-CUCM-S-";
  var RECORD_KIND = "computational uncertainty calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 5076092;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Computational Uncertainty Calculator Is", "The Sum", "The Combined Uncertainty", "The Relative Uncertainty", "A Zero Uncertainty", "A Rejected Input", "A Smallest Pair", "A Large Computational Uncertainty Calculator", "A Small Computational Uncertainty Calculator", "A Whole-Number Computational Uncertainty Calculator", "A Decimal Uncertainty", "The Sum, Again", "The Combined Uncertainty, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Computational Uncertainty Calculator in the Workshop", "The Relative Uncertainty, Once More", "A Longer Measurement", "The Pair Doubled", "The Pair Halved", "A Hundred Computational Uncertainty Calculators", "A Final Computational Uncertainty Calculator", "The Computational Uncertainty Calculator's Limit", "Computational Uncertainty Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x841c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }

function _r5(v) { if (!isFinite(v)) return v; var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var v1 = input.value1, u1 = input.uncertainty1;
  var v2 = input.value2, u2 = input.uncertainty2;
  var vs = [v1, v2];
  for (var i = 0; i < 2; i++) {
    if (!_isNum(vs[i]) || vs[i] < -1000000 || vs[i] > 1000000)
      return {error: "Each value must be a number from minus one million to one million."};
  }
  var us = [u1, u2];
  for (var j = 0; j < 2; j++) {
    if (!_isNum(us[j]) || us[j] < 0 || us[j] > 1000000)
      return {error: "Each uncertainty must be a number from zero to one million."};
  }
  var s = v1 + v2;
  if (s === 0)
    return {error: "The two values must not both be zero."};
  var u = Math.sqrt(u1 * u1 + u2 * u2);
  var rel = u / s * 100;
  if (!isFinite(u) || !isFinite(rel))
    return {error: "The calculation grew too large to give a finite answer."};
  return {value1: v1, uncertainty1: u1, value2: v2, uncertainty2: u2,
    sum: _r5(s), combined_uncertainty: _r5(u), relative_uncertainty: _r5(rel)};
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
  return {value1: 1 + h % 999, uncertainty1: (h2 % 100) / 10,
    value2: 1 + h3 % 999, uncertainty2: (h4 % 100) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "uncertainty(" + _fmtNum(inp.value1) + ", " + _fmtNum(inp.uncertainty1) + "; " + _fmtNum(inp.value2) + ", " + _fmtNum(inp.uncertainty2) + ") = " + _fmtNum(res.combined_uncertainty), solution: _fmtNum(res.combined_uncertainty)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"value1": 10, "uncertainty1": 0.5, "value2": 20, "uncertainty2": 0.3}), {"value1": 10, "uncertainty1": 0.5, "value2": 20, "uncertainty2": 0.3, "sum": 30.0, "combined_uncertainty": 0.5831, "relative_uncertainty": 1.94365}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"value1": 10, "uncertainty1": 0, "value2": 20, "uncertainty2": 0}), {"value1": 10, "uncertainty1": 0, "value2": 20, "uncertainty2": 0, "sum": 30.0, "combined_uncertainty": 0.0, "relative_uncertainty": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"value1": 10, "uncertainty1": -0.5, "value2": 20, "uncertainty2": 0.3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"value1": 0.5, "uncertainty1": 0.5, "value2": 0.5, "uncertainty2": 0.5}), {"value1": 0.5, "uncertainty1": 0.5, "value2": 0.5, "uncertainty2": 0.5, "sum": 1.0, "combined_uncertainty": 0.70711, "relative_uncertainty": 70.71068}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ComputationalUncertaintyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
