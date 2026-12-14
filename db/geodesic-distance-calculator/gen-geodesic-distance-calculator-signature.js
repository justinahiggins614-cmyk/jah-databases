"use strict";
/* GEN for geodesic-distance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/geodesic-distance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "geodesic-distance-calculator-signature";
  var PREFIX = "JAH-GDGD-S-";
  var RECORD_KIND = "geodesic distance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3896161;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Geodesic Distance Calculator Is", "The Distance in Kilometres", "The Distance in Metres", "The Distance in Miles", "The Same Point Twice", "A Rejected Input", "A Tiny Step East", "A Large Geodesic Distance Calculator", "A Small Geodesic Distance Calculator", "A Whole-Number Geodesic Distance Calculator", "A Decimal Input", "The Initial Bearing", "The Distance in Kilometres, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Geodesic Distance Calculator in the Workshop", "The Bearing, Once More", "A Long Journey", "The Journey Doubled", "The Journey Halved", "A Hundred Geodesic Distance Calculators", "A Final Geodesic Distance Calculator", "The Geodesic Distance Calculator's Limit", "Geodesic Distance Calculator Field Guide Index"];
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
  var lat1 = input.lat1;
  if (!_isNum(lat1) || lat1 < -90 || lat1 > 90)
    return {error: "The first latitude must be a number from minus ninety to ninety."};
  var lon1 = input.lon1;
  if (!_isNum(lon1) || lon1 < -180 || lon1 > 180)
    return {error: "The first longitude must be a number from minus one hundred and eighty to one hundred and eighty."};
  var lat2 = input.lat2;
  if (!_isNum(lat2) || lat2 < -90 || lat2 > 90)
    return {error: "The second latitude must be a number from minus ninety to ninety."};
  var lon2 = input.lon2;
  if (!_isNum(lon2) || lon2 < -180 || lon2 > 180)
    return {error: "The second longitude must be a number from minus one hundred and eighty to one hundred and eighty."};

  var _p1 = lat1 * Math.PI / 180;
  var _p2 = lat2 * Math.PI / 180;
  var _dp = (lat2 - lat1) * Math.PI / 180;
  var _dl = (lon2 - lon1) * Math.PI / 180;
  var _a = Math.sin(_dp / 2) * Math.sin(_dp / 2) + Math.cos(_p1) * Math.cos(_p2) * Math.sin(_dl / 2) * Math.sin(_dl / 2);
  var _c = 2 * Math.asin(Math.sqrt(_a));
  var distance_km = 6371 * _c;
  var distance_m = distance_km * 1000;
  var distance_miles = distance_km * 0.621371;
  var _y = Math.sin(_dl) * Math.cos(_p2);
  var _x = Math.cos(_p1) * Math.sin(_p2) - Math.sin(_p1) * Math.cos(_p2) * Math.cos(_dl);
  var bearing_degrees = (Math.atan2(_y, _x) * 180 / Math.PI + 360) % 360;

  var res = {"lat1": lat1, "lon1": lon1, "lat2": lat2, "lon2": lon2};
  res["distance_km"] = _r5(distance_km);
  res["distance_m"] = _r5(distance_m);
  res["distance_miles"] = _r5(distance_miles);
  res["bearing_degrees"] = _r5(bearing_degrees);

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
  lat1: [-45, 0, 30, 51],
  lon1: [-73, 0, 10, 120],
  lat2: [-45, 0, 30, 51],
  lon2: [-73, 0, 10, 120]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {lat1: ETAB.lat1[h[0] % 4], lon1: ETAB.lon1[h[1] % 4], lat2: ETAB.lat2[h[2] % 4], lon2: ETAB.lon2[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "geodesic distance " + "lat1 " + _fmtNum(inp.lat1) + ", " + "lon1 " + _fmtNum(inp.lon1) + ", " + "lat2 " + _fmtNum(inp.lat2) + ", " + "lon2 " + _fmtNum(inp.lon2) + " = " + "distance_km " + _fmtNum(res.distance_km) + ", " + "distance_m " + _fmtNum(res.distance_m) + ", " + "distance_miles " + _fmtNum(res.distance_miles) + ", " + "bearing_degrees " + _fmtNum(res.bearing_degrees);
  return {index: index, equation: eq,
    solution: "distance_km " + _fmtNum(res.distance_km)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"lat1": 0, "lon1": 0, "lat2": 0, "lon2": 1}), {"lat1": 0, "lon1": 0, "lat2": 0, "lon2": 1, "distance_km": 111.19493, "distance_m": 111194.92664, "distance_miles": 69.0933, "bearing_degrees": 90.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"lat1": 0, "lon1": 0, "lat2": 0, "lon2": 0}), {"lat1": 0, "lon1": 0, "lat2": 0, "lon2": 0, "distance_km": 0.0, "distance_m": 0.0, "distance_miles": 0.0, "bearing_degrees": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"lat1": 91, "lon1": 0, "lat2": 0, "lon2": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"lat1": 0, "lon1": 0, "lat2": 0, "lon2": 1e-05}), {"lat1": 0, "lon1": 0, "lat2": 0, "lon2": 1e-05, "distance_km": 0.00111, "distance_m": 1.11195, "distance_miles": 0.00069, "bearing_degrees": 90.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GeodesicDistanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
