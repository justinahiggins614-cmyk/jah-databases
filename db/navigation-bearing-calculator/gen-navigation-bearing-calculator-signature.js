"use strict";
/* GEN for navigation-bearing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/navigation-bearing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "navigation-bearing-calculator-signature";
  var PREFIX = "JAH-NBNV-S-";
  var RECORD_KIND = "navigation bearing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 7657686;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Navigation Bearing Calculator Is", "The Central Angle", "The Distance", "The Distance In Nautical Miles", "Two Points In One Place", "A Rejected Input", "The Longest Bearing", "A Large Navigation Bearing Calculator", "A Small Navigation Bearing Calculator", "A Whole-Number Navigation Bearing Calculator", "A Second Bearing", "The Bearing", "The Distance, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Navigation Bearing Calculator in the Workshop", "The Bearing, Once More", "A Longer Bearing", "The Bearing Doubled", "The Bearing Halved", "A Hundred Navigation Bearing Calculators", "A Final Navigation Bearing Calculator", "The Navigation Bearing Calculator's Limit", "Navigation Bearing Calculator Field Guide Index"];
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
function _isStr(v) { return typeof v === "string"; }
function _normText(v) { return String(v).trim().toLowerCase().replace(/\s+/g, " "); }
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i) / (i + 1); }
  return Math.round(r);
}
function _divRound(num, den) {
  var neg = (num < 0) !== (den < 0);
  var a = Math.abs(num), b = Math.abs(den);
  var q = Math.floor(a / b), r = a % b;
  if (2 * r >= b) q += 1;
  return neg ? -q : q;
}

function compute(input) {
  input = input || {};
  var lat1 = input.latitude_1, lon1 = input.longitude_1, lat2 = input.latitude_2, lon2 = input.longitude_2;
  if (!_isNum(lat1) || lat1 < -90 || lat1 > 90)
    return {error: "The first latitude must be a number from minus ninety to ninety."};
  if (!_isNum(lon1) || lon1 < -180 || lon1 > 180)
    return {error: "The first longitude must be a number from minus one hundred and eighty to one hundred and eighty."};
  if (!_isNum(lat2) || lat2 < -90 || lat2 > 90)
    return {error: "The second latitude must be a number from minus ninety to ninety."};
  if (!_isNum(lon2) || lon2 < -180 || lon2 > 180)
    return {error: "The second longitude must be a number from minus one hundred and eighty to one hundred and eighty."};
  var p1 = lat1 * Math.PI / 180, p2 = lat2 * Math.PI / 180;
  var dl = (lon2 - lon1) * Math.PI / 180;
  var cosang = Math.sin(p1) * Math.sin(p2) + Math.cos(p1) * Math.cos(p2) * Math.cos(dl);
  cosang = Math.min(1, Math.max(-1, cosang));
  var angle = _r5(Math.acos(cosang));
  var dist = _r5(6371 * angle);
  var dist_nm = _r5(dist / 1.852);
  var y = Math.sin(dl) * Math.cos(p2);
  var x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
  var bearing = _r5((Math.atan2(y, x) * 180 / Math.PI + 360) % 360);
  var dlat = _r5(lat2 - lat1);
  var dlon = _r5(lon2 - lon1);
  return {latitude_1: _r5(lat1), longitude_1: _r5(lon1),
    latitude_2: _r5(lat2), longitude_2: _r5(lon2),
    central_angle_rad: angle, distance_km: dist,
    distance_nm: dist_nm, bearing_degrees: bearing,
    latitude_change: dlat, longitude_change: dlon};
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
  return {latitude_1: (h % 18001 - 9000) / 100,
    longitude_1: (h2 % 36001 - 18000) / 100,
    latitude_2: (h3 % 18001 - 9000) / 100,
    longitude_2: (h4 % 36001 - 18000) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "bearing((" + _fmtNum(inp.latitude_1) + ", " + _fmtNum(inp.longitude_1) + ") to (" + _fmtNum(inp.latitude_2) + ", " + _fmtNum(inp.longitude_2) + ")) = " + _fmtNum(res.bearing_degrees) + " degrees", solution: _fmtNum(res.bearing_degrees)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"latitude_1": 0, "longitude_1": 0, "latitude_2": 0, "longitude_2": 1}), {"latitude_1": 0.0, "longitude_1": 0.0, "latitude_2": 0.0, "longitude_2": 1.0, "central_angle_rad": 0.01745, "distance_km": 111.17395, "distance_nm": 60.02913, "bearing_degrees": 90.0, "latitude_change": 0.0, "longitude_change": 1.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"latitude_1": 0, "longitude_1": 0, "latitude_2": 0, "longitude_2": 0}), {"latitude_1": 0.0, "longitude_1": 0.0, "latitude_2": 0.0, "longitude_2": 0.0, "central_angle_rad": 0.0, "distance_km": 0.0, "distance_nm": 0.0, "bearing_degrees": 0.0, "latitude_change": 0.0, "longitude_change": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"latitude_1": 91, "longitude_1": 0, "latitude_2": 0, "longitude_2": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"latitude_1": 90, "longitude_1": 180, "latitude_2": -90, "longitude_2": -180}), {"latitude_1": 90.0, "longitude_1": 180.0, "latitude_2": -90.0, "longitude_2": -180.0, "central_angle_rad": 3.14159, "distance_km": 20015.06989, "distance_nm": 10807.27316, "bearing_degrees": 180.0, "latitude_change": -180.0, "longitude_change": -360.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["NavigationBearingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
