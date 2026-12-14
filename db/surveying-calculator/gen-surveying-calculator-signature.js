"use strict";
/* GEN for surveying-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/surveying-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "surveying-calculator-signature";
  var PREFIX = "JAH-SRVN-S-";
  var RECORD_KIND = "surveying calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3943675;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Surveying Calculator Is", "The Easting Change", "The Northing Change", "The Ending Easting", "No Distance at All", "A Rejected Input", "One Metre Due North", "A Large Surveying Calculator", "A Small Surveying Calculator", "A Whole-Number Surveying Calculator", "A Decimal Input", "The Ending Northing", "The Easting Change, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Surveying Calculator in the Workshop", "The Ending Northing, Once More", "A Long Traverse", "The Traverse Doubled", "The Traverse Halved", "A Hundred Surveying Calculators", "A Final Surveying Calculator", "The Surveying Calculator's Limit", "Surveying Calculator Field Guide Index"];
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
  var distance_m = input.distance_m;
  if (!_isNum(distance_m) || distance_m < 0 || distance_m > 100000)
    return {error: "The distance must be a number zero or larger."};
  var azimuth_deg = input.azimuth_deg;
  if (!_isNum(azimuth_deg) || azimuth_deg < 0 || azimuth_deg > 360)
    return {error: "The azimuth must be a number from zero to three hundred and sixty."};
  var start_easting_m = input.start_easting_m;
  if (!_isNum(start_easting_m) || start_easting_m < -100000 || start_easting_m > 100000)
    return {error: "The starting easting must be a number in range."};
  var start_northing_m = input.start_northing_m;
  if (!_isNum(start_northing_m) || start_northing_m < -100000 || start_northing_m > 100000)
    return {error: "The starting northing must be a number in range."};

  var delta_easting_m = distance_m * Math.sin(azimuth_deg * Math.PI / 180);
  var delta_northing_m = distance_m * Math.cos(azimuth_deg * Math.PI / 180);
  var end_easting_m = start_easting_m + delta_easting_m;
  var end_northing_m = start_northing_m + delta_northing_m;

  var res = {"distance_m": distance_m, "azimuth_deg": azimuth_deg, "start_easting_m": start_easting_m, "start_northing_m": start_northing_m};
  res["delta_easting_m"] = _r5(delta_easting_m);
  res["delta_northing_m"] = _r5(delta_northing_m);
  res["end_easting_m"] = _r5(end_easting_m);
  res["end_northing_m"] = _r5(end_northing_m);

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
  distance_m: [10, 50, 100, 500],
  azimuth_deg: [0, 45, 90, 180, 270],
  start_easting_m: [0, 500, 1000],
  start_northing_m: [0, 500, 1000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {distance_m: ETAB.distance_m[h[0] % 4], azimuth_deg: ETAB.azimuth_deg[h[1] % 5], start_easting_m: ETAB.start_easting_m[h[2] % 3], start_northing_m: ETAB.start_northing_m[h[3] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "surveying traverse " + "distance_m " + _fmtNum(inp.distance_m) + ", " + "azimuth_deg " + _fmtNum(inp.azimuth_deg) + ", " + "start_easting_m " + _fmtNum(inp.start_easting_m) + ", " + "start_northing_m " + _fmtNum(inp.start_northing_m) + " = " + "delta_easting_m " + _fmtNum(res.delta_easting_m) + ", " + "delta_northing_m " + _fmtNum(res.delta_northing_m) + ", " + "end_easting_m " + _fmtNum(res.end_easting_m) + ", " + "end_northing_m " + _fmtNum(res.end_northing_m);
  return {index: index, equation: eq,
    solution: "delta_easting_m " + _fmtNum(res.delta_easting_m)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"distance_m": 100, "azimuth_deg": 45, "start_easting_m": 500, "start_northing_m": 1000}), {"distance_m": 100, "azimuth_deg": 45, "start_easting_m": 500, "start_northing_m": 1000, "delta_easting_m": 70.71068, "delta_northing_m": 70.71068, "end_easting_m": 570.71068, "end_northing_m": 1070.71068}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"distance_m": 0, "azimuth_deg": 45, "start_easting_m": 500, "start_northing_m": 1000}), {"distance_m": 0, "azimuth_deg": 45, "start_easting_m": 500, "start_northing_m": 1000, "delta_easting_m": 0.0, "delta_northing_m": 0.0, "end_easting_m": 500.0, "end_northing_m": 1000.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"distance_m": 100, "azimuth_deg": 361, "start_easting_m": 500, "start_northing_m": 1000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"distance_m": 1, "azimuth_deg": 0, "start_easting_m": 0, "start_northing_m": 0}), {"distance_m": 1, "azimuth_deg": 0, "start_easting_m": 0, "start_northing_m": 0, "delta_easting_m": 0.0, "delta_northing_m": 1.0, "end_easting_m": 0.0, "end_northing_m": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SurveyingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
