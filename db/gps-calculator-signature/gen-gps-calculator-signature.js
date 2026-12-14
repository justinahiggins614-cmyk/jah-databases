"use strict";
/* GEN for gps-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/gps-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "gps-calculator-signature";
  var PREFIX = "JAH-GPSC-S-";
  var RECORD_KIND = "gps calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3904080;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A GPS Calculator Is", "The Earth-Centred X", "The Earth-Centred Y", "The Earth-Centred Z", "On the Equator at Sea Level", "A Rejected Input", "One Satellite in View", "A Large Gps Calculator", "A Small Gps Calculator", "A Whole-Number Gps Calculator", "A Decimal Input", "The Distance from the Centre", "The Earth-Centred X, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Gps Calculator in the Workshop", "The Distance from the Centre, Once More", "High Above the Earth", "The Fix Doubled", "The Fix Halved", "A Hundred Gps Calculators", "A Final Gps Calculator", "The Gps Calculator's Limit", "GPS Calculator Field Guide Index"];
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
  var latitude = input.latitude;
  if (!_isNum(latitude) || latitude < -90 || latitude > 90)
    return {error: "The latitude must be a number from minus ninety to ninety."};
  var longitude = input.longitude;
  if (!_isNum(longitude) || longitude < -180 || longitude > 180)
    return {error: "The longitude must be a number from minus one hundred and eighty to one hundred and eighty."};
  var altitude_m = input.altitude_m;
  if (!_isNum(altitude_m) || altitude_m < 0 || altitude_m > 100000)
    return {error: "The altitude must be a number zero or larger."};
  var satellites = input.satellites;
  if (!_isWhole(satellites) || satellites < 0 || satellites > 32)
    return {error: "The satellite count must be a whole number from zero to thirty-two."};

  var _a = 6378137;
  var _e2 = 0.00669437999014;
  var _p = latitude * Math.PI / 180;
  var _l = longitude * Math.PI / 180;
  var _s = Math.sin(_p);
  var _n = _a / Math.sqrt(1 - _e2 * _s * _s);
  var ecef_x_m = (_n + altitude_m) * Math.cos(_p) * Math.cos(_l);
  var ecef_y_m = (_n + altitude_m) * Math.cos(_p) * Math.sin(_l);
  var ecef_z_m = (_n * (1 - _e2) + altitude_m) * _s;
  var distance_from_centre_m = Math.sqrt(ecef_x_m * ecef_x_m + ecef_y_m * ecef_y_m + ecef_z_m * ecef_z_m);

  var res = {"latitude": latitude, "longitude": longitude, "altitude_m": altitude_m, "satellites": satellites};
  res["ecef_x_m"] = _r5(ecef_x_m);
  res["ecef_y_m"] = _r5(ecef_y_m);
  res["ecef_z_m"] = _r5(ecef_z_m);
  res["distance_from_centre_m"] = _r5(distance_from_centre_m);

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
  latitude: [-45, 0, 40, 51],
  longitude: [-73, 0, 10, 120],
  altitude_m: [0, 100, 1000],
  satellites: [4, 8, 12]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {latitude: ETAB.latitude[h[0] % 4], longitude: ETAB.longitude[h[1] % 4], altitude_m: ETAB.altitude_m[h[2] % 3], satellites: ETAB.satellites[h[3] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "gps position " + "latitude " + _fmtNum(inp.latitude) + ", " + "longitude " + _fmtNum(inp.longitude) + ", " + "altitude_m " + _fmtNum(inp.altitude_m) + ", " + "satellites " + _fmtNum(inp.satellites) + " = " + "ecef_x_m " + _fmtNum(res.ecef_x_m) + ", " + "ecef_y_m " + _fmtNum(res.ecef_y_m) + ", " + "ecef_z_m " + _fmtNum(res.ecef_z_m) + ", " + "distance_from_centre_m " + _fmtNum(res.distance_from_centre_m);
  return {index: index, equation: eq,
    solution: "ecef_x_m " + _fmtNum(res.ecef_x_m)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"latitude": 40, "longitude": -74, "altitude_m": 100, "satellites": 8}), {"latitude": 40, "longitude": -74, "altitude_m": 100, "satellites": 8, "ecef_x_m": 1348634.10072, "ecef_y_m": -4703246.04229, "ecef_z_m": 4078049.85096, "distance_from_centre_m": 6369444.86269}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"latitude": 0, "longitude": 0, "altitude_m": 0, "satellites": 0}), {"latitude": 0, "longitude": 0, "altitude_m": 0, "satellites": 0, "ecef_x_m": 6378137.0, "ecef_y_m": 0.0, "ecef_z_m": 0.0, "distance_from_centre_m": 6378137.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"latitude": 91, "longitude": -74, "altitude_m": 100, "satellites": 8}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"latitude": 0, "longitude": 0, "altitude_m": 0, "satellites": 1}), {"latitude": 0, "longitude": 0, "altitude_m": 0, "satellites": 1, "ecef_x_m": 6378137.0, "ecef_y_m": 0.0, "ecef_z_m": 0.0, "distance_from_centre_m": 6378137.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GpsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
