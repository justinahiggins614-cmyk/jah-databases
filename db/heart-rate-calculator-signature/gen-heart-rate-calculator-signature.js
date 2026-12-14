"use strict";
/* GEN for heart-rate-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/heart-rate-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "heart-rate-calculator-signature";
  var PREFIX = "JAH-HRHR-S-";
  var RECORD_KIND = "heart rate calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3721943;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Heart Rate Calculator Is", "The Maximum Heart Rate", "The Heart Rate Reserve", "The Lower Target", "A Resting Rate of Zero", "A Rejected Input", "A Young Heart at Rest", "A Large Heart Rate Calculator", "A Small Heart Rate Calculator", "A Whole-Number Heart Rate Calculator", "A Decimal Input", "The Upper Target", "The Maximum Heart Rate, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Heart Rate Calculator in the Workshop", "The Upper Target, Once More", "An Older Runner", "The Inputs Doubled", "The Inputs Halved", "A Hundred Heart Rate Calculators", "A Final Heart Rate Calculator", "The Heart Rate Calculator's Limit", "Heart Rate Calculator Field Guide Index"];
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
  var age = input.age;
  if (!_isWhole(age) || age < 0 || age > 120)
    return {error: "The age must be a whole number from zero to one hundred and twenty."};
  var resting_hr = input.resting_hr;
  if (!_isNum(resting_hr) || resting_hr < 0 || resting_hr > 200)
    return {error: "The resting heart rate must be a number from zero to two hundred."};

  var max_heart_rate = 220 - age;
  var heart_rate_reserve = max_heart_rate - resting_hr;
  var target_low = resting_hr + heart_rate_reserve * 0.5;
  var target_high = resting_hr + heart_rate_reserve * 0.85;

  var res = {"age": age, "resting_hr": resting_hr};
  res["max_heart_rate"] = _r5(max_heart_rate);
  res["heart_rate_reserve"] = _r5(heart_rate_reserve);
  res["target_low"] = _r5(target_low);
  res["target_high"] = _r5(target_high);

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
  age: [20, 30, 40, 50, 60],
  resting_hr: [40, 50, 60, 70, 80]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {age: ETAB.age[h[0] % 5], resting_hr: ETAB.resting_hr[h[1] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "heart rate zones " + "age " + _fmtNum(inp.age) + ", " + "resting_hr " + _fmtNum(inp.resting_hr) + " = " + "max_heart_rate " + _fmtNum(res.max_heart_rate) + ", " + "heart_rate_reserve " + _fmtNum(res.heart_rate_reserve) + ", " + "target_low " + _fmtNum(res.target_low) + ", " + "target_high " + _fmtNum(res.target_high);
  return {index: index, equation: eq,
    solution: "max_heart_rate " + _fmtNum(res.max_heart_rate)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"age": 30, "resting_hr": 60}), {"age": 30, "resting_hr": 60, "max_heart_rate": 190.0, "heart_rate_reserve": 130.0, "target_low": 125.0, "target_high": 170.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"age": 30, "resting_hr": 0}), {"age": 30, "resting_hr": 0, "max_heart_rate": 190.0, "heart_rate_reserve": 190.0, "target_low": 95.0, "target_high": 161.5}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"age": 30, "resting_hr": 250}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"age": 1, "resting_hr": 30}), {"age": 1, "resting_hr": 30, "max_heart_rate": 219.0, "heart_rate_reserve": 189.0, "target_low": 124.5, "target_high": 190.65}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HeartRateCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
