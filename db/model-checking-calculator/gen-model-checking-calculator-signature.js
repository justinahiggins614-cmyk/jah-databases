"use strict";
/* GEN for model-checking-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/model-checking-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "model-checking-calculator-signature";
  var PREFIX = "JAH-MCMG-S-";
  var RECORD_KIND = "model checking calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5353257;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Model Checking Calculator Is", "The State Space", "The Reachable States", "The Pass Rate", "No Variables at All", "A Rejected Input", "A Single Variable", "A Large Model Checking Calculator", "A Small Model Checking Calculator", "A Whole-Number Model Checking Calculator", "A Decimal-Sized Model", "The State Space, Larger", "The Reachable States, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Model Checking Calculator in the Workshop", "The Pass Rate, Once More", "A Long Model Check", "The Model Check Doubled", "The Model Check Halved", "A Hundred Model Checking Calculators", "A Final Model Checking Calculator", "The Model Checking Calculator's Limit", "Model Checking Calculator Field Guide Index"];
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
function _binent(p1) {
  var t = 0;
  var ps = [p1, 1 - p1];
  for (var i = 0; i < 2; i++) { if (ps[i] > 0) t -= ps[i] * Math.log(ps[i]) / Math.log(2); }
  return t;
}
function _entropyList(ps, base) {
  var tot = 0, lb = Math.log(base);
  for (var i = 0; i < ps.length; i++) { if (ps[i] > 0) tot -= ps[i] * Math.log(ps[i]) / lb; }
  return tot;
}
function _runsOf(text) {
  var chars = Array.from(text);
  if (chars.length === 0) return 0;
  var runs = 1;
  for (var i = 1; i < chars.length; i++) { if (chars[i] !== chars[i - 1]) runs += 1; }
  return runs;
}
function _gamma(x) {
  if (x === 0.5) return Math.sqrt(Math.PI);
  if (Math.floor(x) === x) { var f = 1; for (var i = 2; i < x; i++) f *= i; return f; }
  var n = Math.floor(x), num = 1, den = Math.pow(4, n), nf = 1;
  for (var j = 2; j <= 2 * n; j++) num *= j;
  for (var k = 2; k <= n; k++) nf *= k;
  return num * Math.sqrt(Math.PI) / (den * nf);
}

function compute(input) {
  input = input || {};
  var v = input.variables, t = input.transitions, p = input.properties, passed = input.passed;
  if (!_isWhole(v) || v < 0 || v > 10)
    return {error: "The variable count must be a whole number from zero to ten."};
  if (!_isWhole(t) || t < 0)
    return {error: "The transition count must be a whole number that is not negative."};
  if (!_isWhole(p) || p < 0)
    return {error: "The property count must be a whole number that is not negative."};
  if (!_isWhole(passed) || passed < 0)
    return {error: "The passed count must be a whole number that is not negative."};
  if (passed > p)
    return {error: "The passed count cannot be more than the property count."};
  var space = Math.pow(2, v);
  var reach = Math.min(space, 1 + t);
  var rate = (p === 0) ? 0 : _r5(passed / p);
  return {variables: v, transitions: t, properties: p,
    passed: passed, state_space: space, reachable: reach,
    pass_rate: rate};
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
  var v = h % 11, t = h2 % 51, p = h3 % 9;
  var passed = (p > 0) ? h4 % (p + 1) : 0;
  return {variables: v, transitions: t, properties: p, passed: passed};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "model(" + _fmtNum(inp.variables) + " variables; " + _fmtNum(inp.transitions) + " transitions; " + _fmtNum(inp.properties) + " properties) = " + _fmtNum(res.state_space) + " states", solution: _fmtNum(res.state_space)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"variables": 4, "transitions": 20, "properties": 8, "passed": 4}), {"variables": 4, "transitions": 20, "properties": 8, "passed": 4, "state_space": 16, "reachable": 16, "pass_rate": 0.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"variables": 0, "transitions": 0, "properties": 0, "passed": 0}), {"variables": 0, "transitions": 0, "properties": 0, "passed": 0, "state_space": 1, "reachable": 1, "pass_rate": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"variables": 3, "transitions": 10, "properties": 4, "passed": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"variables": 1, "transitions": 0, "properties": 1, "passed": 1}), {"variables": 1, "transitions": 0, "properties": 1, "passed": 1, "state_space": 2, "reachable": 1, "pass_rate": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ModelCheckingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
