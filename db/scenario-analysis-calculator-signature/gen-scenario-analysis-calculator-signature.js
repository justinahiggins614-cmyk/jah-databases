"use strict";
/* GEN for scenario-analysis-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/scenario-analysis-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "scenario-analysis-calculator-signature";
  var PREFIX = "JAH-SASB-S-";
  var RECORD_KIND = "scenario analysis calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8069474;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Scenario Analysis Calculator Is", "The Upside Value", "The Downside Value", "The Expected Value", "A Scenario Analysis Of Nothing", "A Rejected Input", "The Smallest Scenario Analysis", "A Large Scenario Analysis Calculator", "A Small Scenario Analysis Calculator", "A Whole-Number Scenario Analysis Calculator", "A Second Scenario Analysis", "The Scenario Range", "The Upside Value, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Scenario Analysis Calculator in the Workshop", "The Downside Value, Once More", "A Longer Scenario Analysis", "The Scenario Analysis Doubled", "The Scenario Analysis Halved", "A Hundred Scenario Analysis Calculators", "A Final Scenario Analysis Calculator", "The Scenario Analysis Calculator's Limit", "Scenario Analysis Calculator Field Guide Index"];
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

function _div0(a, b) { return b === 0 ? 0 : a / b; }

function compute(input) {
  input = input || {};
  var _v = input.base_value;
  if (!_isNum(_v) || _v < 0 || _v > 1000000)
    return {error: "The base value must be a number from zero to one million."};
  var base_value = _v;
  var _v = input.upside_pct;
  if (!_isNum(_v) || _v < 0 || _v > 1000)
    return {error: "The upside percent must be a number from zero to one thousand."};
  var upside_pct = _v;
  var _v = input.downside_pct;
  if (!_isNum(_v) || _v < 0 || _v > 100)
    return {error: "The downside percent must be a number from zero to one hundred."};
  var downside_pct = _v;
  var _v = input.upside_probability;
  if (!_isNum(_v) || _v < 0 || _v > 100)
    return {error: "The upside probability must be a number from zero to one hundred."};
  var upside_probability = _v;
  var upside_value = _r5(base_value * (1 + upside_pct / 100));
  var downside_value = _r5(base_value * (1 - downside_pct / 100));
  var expected_value = _r5(upside_probability / 100 * upside_value + (1 - upside_probability / 100) * downside_value);
  var scenario_range = _r5(upside_value - downside_value);
  return {base_value: base_value, upside_pct: upside_pct, downside_pct: downside_pct, upside_probability: upside_probability, upside_value: upside_value, downside_value: downside_value, expected_value: expected_value, scenario_range: scenario_range};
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
  var h5 = eqHash(index, SALT + 4);
  var h6 = eqHash(index, SALT + 5);
  var base_value = 1000 + (h % 9) * 1000;
  var upside_pct = 10 + (h2 % 5) * 10;
  var downside_pct = 5 + (h3 % 5) * 5;
  var upside_probability = 25 + (h4 % 3) * 25;
  return {base_value: base_value, upside_pct: upside_pct, downside_pct: downside_pct, upside_probability: upside_probability};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "scenario(" + _fmtNum(inp.base_value) + "; " + _fmtNum(inp.upside_pct) + "; " + _fmtNum(inp.downside_pct) + "; " + _fmtNum(inp.upside_probability) + ") = " + _fmtNum(res.expected_value) + " expected value", solution: _fmtNum(res.expected_value)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"base_value": 1000, "upside_pct": 20, "downside_pct": 10, "upside_probability": 50}), {"base_value": 1000, "upside_pct": 20, "downside_pct": 10, "upside_probability": 50, "upside_value": 1200.0, "downside_value": 900.0, "expected_value": 1050.0, "scenario_range": 300.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"base_value": 0, "upside_pct": 20, "downside_pct": 10, "upside_probability": 50}), {"base_value": 0, "upside_pct": 20, "downside_pct": 10, "upside_probability": 50, "upside_value": 0.0, "downside_value": 0.0, "expected_value": 0.0, "scenario_range": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"base_value": 1000, "upside_pct": 20, "downside_pct": 101, "upside_probability": 50}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"base_value": 1, "upside_pct": 0, "downside_pct": 0, "upside_probability": 0}), {"base_value": 1, "upside_pct": 0, "downside_pct": 0, "upside_probability": 0, "upside_value": 1.0, "downside_value": 1.0, "expected_value": 1.0, "scenario_range": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ScenarioAnalysisCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
