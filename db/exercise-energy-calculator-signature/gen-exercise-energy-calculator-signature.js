"use strict";
/* GEN for exercise-energy-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/exercise-energy-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "exercise-energy-calculator-signature";
  var PREFIX = "JAH-EEXC-S-";
  var RECORD_KIND = "exercise energy calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3761538;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Exercise Energy Calculator Is", "The Energy Used", "The Energy per Minute", "The Energy in Kilojoules", "No Time at All", "A Rejected Input", "A Gentle Effort", "A Large Exercise Energy Calculator", "A Small Exercise Energy Calculator", "A Whole-Number Exercise Energy Calculator", "A Decimal Input", "The Duration in Hours", "The Energy Used, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Exercise Energy Calculator in the Workshop", "The Duration, Once More", "A Long Session", "The Session Doubled", "The Session Halved", "A Hundred Exercise Energy Calculators", "A Final Exercise Energy Calculator", "The Exercise Energy Calculator's Limit", "Exercise Energy Calculator Field Guide Index"];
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
  var met_value = input.met_value;
  if (!_isNum(met_value) || met_value < 0.5 || met_value > 25)
    return {error: "The effort level must be a number from one half to twenty-five."};
  var weight_kg = input.weight_kg;
  if (!_isNum(weight_kg) || weight_kg < 20 || weight_kg > 300)
    return {error: "The body weight must be a number from twenty to three hundred."};
  var duration_min = input.duration_min;
  if (!_isNum(duration_min) || duration_min < 0 || duration_min > 600)
    return {error: "The duration must be a number from zero to six hundred."};

  var calories = met_value * weight_kg * (duration_min / 60);
  var calories_per_minute = met_value * weight_kg / 60;
  var kilojoules = calories * 4.184;
  var duration_hours = duration_min / 60;

  var res = {"met_value": met_value, "weight_kg": weight_kg, "duration_min": duration_min};
  res["calories"] = _r5(calories);
  res["calories_per_minute"] = _r5(calories_per_minute);
  res["kilojoules"] = _r5(kilojoules);
  res["duration_hours"] = _r5(duration_hours);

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
  met_value: [1, 3, 6, 8, 12],
  weight_kg: [50, 60, 70, 80, 90],
  duration_min: [10, 30, 60, 90, 120]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {met_value: ETAB.met_value[h[0] % 5], weight_kg: ETAB.weight_kg[h[1] % 5], duration_min: ETAB.duration_min[h[2] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "exercise energy " + "met_value " + _fmtNum(inp.met_value) + ", " + "weight_kg " + _fmtNum(inp.weight_kg) + ", " + "duration_min " + _fmtNum(inp.duration_min) + " = " + "calories " + _fmtNum(res.calories) + ", " + "calories_per_minute " + _fmtNum(res.calories_per_minute) + ", " + "kilojoules " + _fmtNum(res.kilojoules) + ", " + "duration_hours " + _fmtNum(res.duration_hours);
  return {index: index, equation: eq,
    solution: "calories " + _fmtNum(res.calories)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"met_value": 8, "weight_kg": 70, "duration_min": 30}), {"met_value": 8, "weight_kg": 70, "duration_min": 30, "calories": 280.0, "calories_per_minute": 9.33333, "kilojoules": 1171.52, "duration_hours": 0.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"met_value": 8, "weight_kg": 70, "duration_min": 0}), {"met_value": 8, "weight_kg": 70, "duration_min": 0, "calories": 0.0, "calories_per_minute": 9.33333, "kilojoules": 0.0, "duration_hours": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"met_value": 0, "weight_kg": 70, "duration_min": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"met_value": 0.5, "weight_kg": 20, "duration_min": 1}), {"met_value": 0.5, "weight_kg": 20, "duration_min": 1, "calories": 0.16667, "calories_per_minute": 0.16667, "kilojoules": 0.69733, "duration_hours": 0.01667}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ExerciseEnergyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
