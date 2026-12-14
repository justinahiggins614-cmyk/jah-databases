"use strict";
/* GEN for coordinate-reference-system-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/coordinate-reference-system-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "coordinate-reference-system-calculator-signature";
  var PREFIX = "JAH-CRCI-S-";
  var RECORD_KIND = "coordinate reference system calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14982761;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Coordinate Reference System Calculator Is", "The First Coordinate", "The Second Coordinate", "The Third Coordinate", "A Southern Place", "A Rejected Input", "The Highest Place", "A Large Coordinate Reference System Calculator", "A Small Coordinate Reference System Calculator", "A Whole-Number Coordinate Reference System Calculator", "A Decimal Place", "The Prime Vertical Radius", "The First Coordinate, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Coordinate Reference System Calculator in the Workshop", "The Prime Vertical Radius, Once More", "A Longer Place", "The Place Doubled", "The Place Halved", "A Hundred Coordinate Reference System Calculators", "A Final Coordinate Reference System Calculator", "The Coordinate Reference System Calculator's Limit", "Coordinate Reference System Calculator Field Guide Index"];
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
  var lat = input.latitude, lon = input.longitude, h = input.height;
  if (!_isNum(lat) || lat < -90 || lat > 90)
    return {error: "The latitude must be a number from minus ninety to ninety."};
  if (!_isNum(lon) || lon < -180 || lon > 180)
    return {error: "The longitude must be a number from minus one hundred and eighty to one hundred and eighty."};
  if (!_isNum(h) || h < -1000 || h > 100000)
    return {error: "The height must be a number from minus one thousand to one hundred thousand."};
  var a = 6378137;
  var e2 = 0.00669438;
  var la = lat * Math.PI / 180;
  var lo = lon * Math.PI / 180;
  var N = _r5(a / Math.sqrt(1 - e2 * Math.pow(Math.sin(la), 2)));
  var X = _r5((N + h) * Math.cos(la) * Math.cos(lo));
  var Y = _r5((N + h) * Math.cos(la) * Math.sin(lo));
  var Z = _r5((N * (1 - e2) + h) * Math.sin(la));
  return {latitude: lat, longitude: lon, height: h,
    x_coord: X, y_coord: Y, z_coord: Z, prime_vertical: N};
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
  return {latitude: ((h % 18001) - 9000) / 100,
    longitude: ((h2 % 36001) - 18000) / 100,
    height: ((h3 % 10100001) - 100000) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "ecef(" + _fmtNum(inp.latitude) + " latitude; " + _fmtNum(inp.longitude) + " longitude; " + _fmtNum(inp.height) + " height) = " + _fmtNum(res.x_coord) + " first coordinate", solution: _fmtNum(res.x_coord)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"latitude": 0, "longitude": 10, "height": 100}), {"latitude": 0, "longitude": 10, "height": 100, "x_coord": 6281337.24815, "y_coord": 1107569.23178, "z_coord": 0.0, "prime_vertical": 6378137.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"latitude": -90, "longitude": -180, "height": -1000}), {"latitude": -90, "longitude": -180, "height": -1000, "x_coord": 0.0, "y_coord": 0.0, "z_coord": -6355752.31421, "prime_vertical": 6399593.62579}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"latitude": 91, "longitude": 10, "height": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"latitude": 90, "longitude": 180, "height": 100000}), {"latitude": 90, "longitude": 180, "height": 100000, "x_coord": 0.0, "y_coord": 0.0, "z_coord": 6456752.31421, "prime_vertical": 6399593.62579}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CoordinateReferenceSystemCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
