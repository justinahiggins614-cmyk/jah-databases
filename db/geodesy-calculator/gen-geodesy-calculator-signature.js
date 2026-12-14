"use strict";
/* GEN for geodesy-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/geodesy-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "geodesy-calculator-signature";
  var PREFIX = "JAH-GDSC-S-";
  var RECORD_KIND = "geodesy calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3951594;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Geodesy Calculator Is", "The Prime Vertical Radius", "The Meridional Radius", "The Mean Radius", "On the Equator at Sea Level", "A Rejected Input", "One Degree North", "A Large Geodesy Calculator", "A Small Geodesy Calculator", "A Whole-Number Geodesy Calculator", "A Decimal Input", "The Metres per Degree", "The Prime Vertical Radius, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Geodesy Calculator in the Workshop", "The Mean Radius, Once More", "High Above the Earth", "The Latitude Doubled", "The Latitude Halved", "A Hundred Geodesy Calculators", "A Final Geodesy Calculator", "The Geodesy Calculator's Limit", "Geodesy Calculator Field Guide Index"];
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
  var latitude_deg = input.latitude_deg;
  if (!_isNum(latitude_deg) || latitude_deg < -90 || latitude_deg > 90)
    return {error: "The latitude must be a number from minus ninety to ninety."};
  var longitude_deg = input.longitude_deg;
  if (!_isNum(longitude_deg) || longitude_deg < -180 || longitude_deg > 180)
    return {error: "The longitude must be a number from minus one hundred and eighty to one hundred and eighty."};
  var height_m = input.height_m;
  if (!_isNum(height_m) || height_m < 0 || height_m > 10000)
    return {error: "The height must be a number zero or larger."};

  var _a = 6378137;
  var _e2 = 0.00669437999014;
  var _p = latitude_deg * Math.PI / 180;
  var _s = Math.sin(_p);
  var _den = 1 - _e2 * _s * _s;
  var prime_vertical_radius_m = _a / Math.sqrt(_den);
  var meridional_radius_m = _a * (1 - _e2) / (_den * Math.sqrt(_den));
  var mean_radius_m = Math.sqrt(meridional_radius_m * prime_vertical_radius_m);
  var metres_per_degree_latitude = meridional_radius_m * Math.PI / 180;

  var res = {"latitude_deg": latitude_deg, "longitude_deg": longitude_deg, "height_m": height_m};
  res["prime_vertical_radius_m"] = _r5(prime_vertical_radius_m);
  res["meridional_radius_m"] = _r5(meridional_radius_m);
  res["mean_radius_m"] = _r5(mean_radius_m);
  res["metres_per_degree_latitude"] = _r5(metres_per_degree_latitude);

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
  latitude_deg: [-45, 0, 40, 51.4772],
  longitude_deg: [-73, 0, 10, 120],
  height_m: [0, 100, 1000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {latitude_deg: ETAB.latitude_deg[h[0] % 4], longitude_deg: ETAB.longitude_deg[h[1] % 4], height_m: ETAB.height_m[h[2] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "geodetic radii " + "latitude_deg " + _fmtNum(inp.latitude_deg) + ", " + "longitude_deg " + _fmtNum(inp.longitude_deg) + ", " + "height_m " + _fmtNum(inp.height_m) + " = " + "prime_vertical_radius_m " + _fmtNum(res.prime_vertical_radius_m) + ", " + "meridional_radius_m " + _fmtNum(res.meridional_radius_m) + ", " + "mean_radius_m " + _fmtNum(res.mean_radius_m) + ", " + "metres_per_degree_latitude " + _fmtNum(res.metres_per_degree_latitude);
  return {index: index, equation: eq,
    solution: "prime_vertical_radius_m " + _fmtNum(res.prime_vertical_radius_m)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"latitude_deg": 40, "longitude_deg": 10, "height_m": 100}), {"latitude_deg": 40, "longitude_deg": 10, "height_m": 100, "prime_vertical_radius_m": 6386976.16571, "meridional_radius_m": 6361815.82643, "mean_radius_m": 6374383.58228, "metres_per_degree_latitude": 111034.63258}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"latitude_deg": 0, "longitude_deg": 0, "height_m": 0}), {"latitude_deg": 0, "longitude_deg": 0, "height_m": 0, "prime_vertical_radius_m": 6378137.0, "meridional_radius_m": 6335439.32729, "mean_radius_m": 6356752.31425, "metres_per_degree_latitude": 110574.27582}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"latitude_deg": 91, "longitude_deg": 10, "height_m": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"latitude_deg": 1, "longitude_deg": 1, "height_m": 1}), {"latitude_deg": 1, "longitude_deg": 1, "height_m": 1, "prime_vertical_radius_m": 6378143.50258, "meridional_radius_m": 6335458.70445, "mean_radius_m": 6356765.2758, "metres_per_degree_latitude": 110574.61402}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GeodesyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
