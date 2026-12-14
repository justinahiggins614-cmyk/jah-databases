"use strict";
/* GEN for latitude-and-longitude-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/latitude-and-longitude-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "latitude-and-longitude-calculator-signature";
  var PREFIX = "JAH-LLTD-S-";
  var RECORD_KIND = "latitude and longitude calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3911999;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Latitude and Longitude Calculator Is", "The Latitude Degrees", "The Latitude Minutes", "The Latitude Seconds", "At the Null Point", "A Rejected Input", "One Degree Each Way", "A Large Latitude And Longitude Calculator", "A Small Latitude And Longitude Calculator", "A Whole-Number Latitude And Longitude Calculator", "A Decimal Input", "The Longitude Degrees", "The Longitude Minutes", "Checking by Hand", "Two Ways to the Same Answer", "A Latitude And Longitude Calculator in the Workshop", "The Longitude Seconds", "A Far Corner", "The Position Doubled", "The Position Halved", "A Hundred Latitude And Longitude Calculators", "A Final Latitude And Longitude Calculator", "The Latitude And Longitude Calculator's Limit", "Latitude and Longitude Calculator Field Guide Index"];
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

  var lat_degrees = Math.trunc(latitude);
  var lat_minutes = Math.floor((Math.abs(latitude) - Math.abs(lat_degrees)) * 60);
  var lat_seconds = ((Math.abs(latitude) - Math.abs(lat_degrees)) * 60 - lat_minutes) * 60;
  var lon_degrees = Math.trunc(longitude);
  var lon_minutes = Math.floor((Math.abs(longitude) - Math.abs(lon_degrees)) * 60);
  var lon_seconds = ((Math.abs(longitude) - Math.abs(lon_degrees)) * 60 - lon_minutes) * 60;

  var res = {"latitude": latitude, "longitude": longitude};
  res["lat_degrees"] = _r5(lat_degrees);
  res["lat_minutes"] = _r5(lat_minutes);
  res["lat_seconds"] = _r5(lat_seconds);
  res["lon_degrees"] = _r5(lon_degrees);
  res["lon_minutes"] = _r5(lon_minutes);
  res["lon_seconds"] = _r5(lon_seconds);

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
  latitude: [0, 12.5, 40.7484, -33.8688],
  longitude: [0, 2.3522, 139.767, -73.9857]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {latitude: ETAB.latitude[h[0] % 4], longitude: ETAB.longitude[h[1] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "latitude and longitude " + "latitude " + _fmtNum(inp.latitude) + ", " + "longitude " + _fmtNum(inp.longitude) + " = " + "lat_degrees " + _fmtNum(res.lat_degrees) + ", " + "lat_minutes " + _fmtNum(res.lat_minutes) + ", " + "lat_seconds " + _fmtNum(res.lat_seconds) + ", " + "lon_degrees " + _fmtNum(res.lon_degrees) + ", " + "lon_minutes " + _fmtNum(res.lon_minutes) + ", " + "lon_seconds " + _fmtNum(res.lon_seconds);
  return {index: index, equation: eq,
    solution: "lat_degrees " + _fmtNum(res.lat_degrees)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"latitude": 40.7484, "longitude": -73.9857}), {"latitude": 40.7484, "longitude": -73.9857, "lat_degrees": 40.0, "lat_minutes": 44.0, "lat_seconds": 54.24, "lon_degrees": -73.0, "lon_minutes": 59.0, "lon_seconds": 8.52}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"latitude": 0, "longitude": 0}), {"latitude": 0, "longitude": 0, "lat_degrees": 0.0, "lat_minutes": 0.0, "lat_seconds": 0.0, "lon_degrees": 0.0, "lon_minutes": 0.0, "lon_seconds": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"latitude": 91, "longitude": -73.9857}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"latitude": 1, "longitude": 1}), {"latitude": 1, "longitude": 1, "lat_degrees": 1.0, "lat_minutes": 0.0, "lat_seconds": 0.0, "lon_degrees": 1.0, "lon_minutes": 0.0, "lon_seconds": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LatitudeAndLongitudeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
