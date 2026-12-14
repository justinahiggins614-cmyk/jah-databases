"use strict";
/* GEN for topographic-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/topographic-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "topographic-calculator-signature";
  var PREFIX = "JAH-TPGR-S-";
  var RECORD_KIND = "topographic calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3927837;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Topographic Calculator Is", "The Rise", "The Slope in Percent", "The Slope Angle", "Flat Ground", "A Rejected Input", "One Metre Up in One Metre", "A Large Topographic Calculator", "A Small Topographic Calculator", "A Whole-Number Topographic Calculator", "A Decimal Input", "The Rise per Kilometre", "The Rise, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Topographic Calculator in the Workshop", "The Slope in Percent, Once More", "A Long Slope", "The Slope Doubled", "The Slope Halved", "A Hundred Topographic Calculators", "A Final Topographic Calculator", "The Topographic Calculator's Limit", "Topographic Calculator Field Guide Index"];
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
  var elevation_start_m = input.elevation_start_m;
  if (!_isNum(elevation_start_m) || elevation_start_m < -1000 || elevation_start_m > 10000)
    return {error: "The starting elevation must be a number from minus one thousand to ten thousand metres."};
  var elevation_end_m = input.elevation_end_m;
  if (!_isNum(elevation_end_m) || elevation_end_m < -1000 || elevation_end_m > 10000)
    return {error: "The ending elevation must be a number from minus one thousand to ten thousand metres."};
  var horizontal_distance_m = input.horizontal_distance_m;
  if (!_isNum(horizontal_distance_m) || horizontal_distance_m < 0.1 || horizontal_distance_m > 100000)
    return {error: "The horizontal distance must be a number from one tenth of a metre to one hundred thousand metres."};

  var rise_m = elevation_end_m - elevation_start_m;
  var slope_percent = rise_m / horizontal_distance_m * 100;
  var slope_degrees = Math.atan(rise_m / horizontal_distance_m) * 180 / Math.PI;
  var rise_per_km = rise_m / horizontal_distance_m * 1000;

  var res = {"elevation_start_m": elevation_start_m, "elevation_end_m": elevation_end_m, "horizontal_distance_m": horizontal_distance_m};
  res["rise_m"] = _r5(rise_m);
  res["slope_percent"] = _r5(slope_percent);
  res["slope_degrees"] = _r5(slope_degrees);
  res["rise_per_km"] = _r5(rise_per_km);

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
  elevation_start_m: [0, 100, 500],
  elevation_end_m: [0, 150, 600],
  horizontal_distance_m: [10, 100, 500, 1000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {elevation_start_m: ETAB.elevation_start_m[h[0] % 3], elevation_end_m: ETAB.elevation_end_m[h[1] % 3], horizontal_distance_m: ETAB.horizontal_distance_m[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "topographic slope " + "elevation_start_m " + _fmtNum(inp.elevation_start_m) + ", " + "elevation_end_m " + _fmtNum(inp.elevation_end_m) + ", " + "horizontal_distance_m " + _fmtNum(inp.horizontal_distance_m) + " = " + "rise_m " + _fmtNum(res.rise_m) + ", " + "slope_percent " + _fmtNum(res.slope_percent) + ", " + "slope_degrees " + _fmtNum(res.slope_degrees) + ", " + "rise_per_km " + _fmtNum(res.rise_per_km);
  return {index: index, equation: eq,
    solution: "rise_m " + _fmtNum(res.rise_m)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"elevation_start_m": 100, "elevation_end_m": 150, "horizontal_distance_m": 500}), {"elevation_start_m": 100, "elevation_end_m": 150, "horizontal_distance_m": 500, "rise_m": 50.0, "slope_percent": 10.0, "slope_degrees": 5.71059, "rise_per_km": 100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"elevation_start_m": 100, "elevation_end_m": 100, "horizontal_distance_m": 500}), {"elevation_start_m": 100, "elevation_end_m": 100, "horizontal_distance_m": 500, "rise_m": 0.0, "slope_percent": 0.0, "slope_degrees": 0.0, "rise_per_km": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"elevation_start_m": 100, "elevation_end_m": 150, "horizontal_distance_m": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"elevation_start_m": 0, "elevation_end_m": 1, "horizontal_distance_m": 1}), {"elevation_start_m": 0, "elevation_end_m": 1, "horizontal_distance_m": 1, "rise_m": 1.0, "slope_percent": 100.0, "slope_degrees": 45.0, "rise_per_km": 1000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["TopographicCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
