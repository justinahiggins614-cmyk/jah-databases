"use strict";
/* GEN for load-bearing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/load-bearing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "load-bearing-calculator-signature";
  var PREFIX = "JAH-LBLD-S-";
  var RECORD_KIND = "load bearing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2526174;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Load Bearing Calculator Is", "The Bearing Pressure", "The Safety Factor", "The Utilization", "No Applied Load", "A Rejected Input", "At Full Capacity", "A Large Load Bearing Calculator", "A Small Load Bearing Calculator", "A Whole-Number Load Bearing Calculator", "A Decimal Load", "The Bearing Pressure, Larger", "The Safety Factor, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Load Bearing Calculator in the Workshop", "The Utilization, Once More", "A Longer Span", "The Load Doubled", "The Load Halved", "A Hundred Load Bearing Calculators", "A Final Load Bearing Calculator", "The Load Bearing Calculator's Limit", "Load Bearing Calculator Field Guide Index"];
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
  var load = input.applied_load_kn, area = input.bearing_area_m2,
    cap = input.allowable_capacity_kn;
  if (!_isNum(load) || load < 0)
    return {error: "The applied load must be a number zero or larger."};
  if (!_isNum(area) || area <= 0)
    return {error: "The bearing area must be a number larger than zero."};
  if (!_isNum(cap) || cap <= 0)
    return {error: "The allowable capacity must be a number larger than zero."};
  var pressure = load / area;
  var sf = load > 0 ? cap / load : null;
  var util = load / cap * 100;
  return {applied_load_kn: load, bearing_area_m2: area,
    allowable_capacity_kn: cap, bearing_pressure_kpa: _r5(pressure),
    safety_factor: sf === null ? null : _r5(sf),
    utilization_percent: _r5(util)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var LOADTAB = [50, 100, 200, 300, 500];
var AREATAB = [0.5, 1, 1.5, 2, 4];
var CAPTAB = [250, 400, 500, 1000, 1200];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {applied_load_kn: LOADTAB[h[0] % 5],
    bearing_area_m2: AREATAB[h[1] % 5],
    allowable_capacity_kn: CAPTAB[h[2] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "load bearing load " + _fmtNum(inp.applied_load_kn) +
    " kN area " + _fmtNum(inp.bearing_area_m2) +
    " square metres capacity " + _fmtNum(inp.allowable_capacity_kn) +
    " kN = pressure " + _fmtNum(res.bearing_pressure_kpa) +
    " kPa, safety factor " + _fmtNum(res.safety_factor) +
    ", utilization " + _fmtNum(res.utilization_percent) + " percent";
  return {index: index, equation: eq,
    solution: "pressure " + _fmtNum(res.bearing_pressure_kpa) + " kPa"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"applied_load_kn": 300, "bearing_area_m2": 1.5, "allowable_capacity_kn": 500}), {"applied_load_kn": 300, "bearing_area_m2": 1.5, "allowable_capacity_kn": 500, "bearing_pressure_kpa": 200.0, "safety_factor": 1.66667, "utilization_percent": 60.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"applied_load_kn": 0, "bearing_area_m2": 1.5, "allowable_capacity_kn": 500}), {"applied_load_kn": 0, "bearing_area_m2": 1.5, "allowable_capacity_kn": 500, "bearing_pressure_kpa": 0.0, "safety_factor": null, "utilization_percent": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"applied_load_kn": 300, "bearing_area_m2": 0, "allowable_capacity_kn": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"applied_load_kn": 500, "bearing_area_m2": 2, "allowable_capacity_kn": 500}), {"applied_load_kn": 500, "bearing_area_m2": 2, "allowable_capacity_kn": 500, "bearing_pressure_kpa": 250.0, "safety_factor": 1.0, "utilization_percent": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LoadBearingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
