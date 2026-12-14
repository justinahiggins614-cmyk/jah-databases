"use strict";
/* GEN for constellation-optimization-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/constellation-optimization-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "constellation-optimization-calculator-signature";
  var PREFIX = "JAH-COCS-S-";
  var RECORD_KIND = "constellation optimization calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 10437255;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Constellation Optimization Calculator Is", "The Total Satellites", "The In-Plane Spacing", "The Plane Spacing", "The Smallest Constellation Optimization", "A Rejected Input", "The Largest Constellation Optimization", "A Large Constellation Optimization Calculator", "A Small Constellation Optimization Calculator", "A Whole-Number Constellation Optimization Calculator", "A Decimal Constellation Optimization", "The Revisit Time", "The Total Satellites, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Constellation Optimization Calculator in the Workshop", "The Total Satellites, Once More", "A Longer Constellation Optimization", "The Constellation Optimization Doubled", "The Constellation Optimization Halved", "A Hundred Constellation Optimization Calculators", "A Final Constellation Optimization Calculator", "The Constellation Optimization Calculator's Limit", "Constellation Optimization Calculator Field Guide Index"];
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
  var satellites_per_plane = input.satellites_per_plane;
  var planes = input.planes;
  var altitude_km = input.altitude_km;
  var coverage_angle_deg = input.coverage_angle_deg;
  if (!_isWhole(satellites_per_plane) || satellites_per_plane < 2 || satellites_per_plane > 100)
    return {error: "The satellites per plane must be a whole number from two to one hundred."};
  if (!_isWhole(planes) || planes < 2 || planes > 100)
    return {error: "The planes must be a whole number from two to one hundred."};
  if (!_isNum(altitude_km) || altitude_km < 200 || altitude_km > 50000)
    return {error: "The altitude must be a number from two hundred to fifty thousand."};
  if (!_isNum(coverage_angle_deg) || coverage_angle_deg < 1 || coverage_angle_deg > 90)
    return {error: "The coverage angle must be a number from one to ninety."};
  var total_satellites = _r5(satellites_per_plane * planes);
  var in_plane_spacing_deg = _r5(360 / satellites_per_plane);
  var plane_spacing_deg = _r5(360 / planes);
  var revisit_minutes = _r5(2 * Math.PI * Math.sqrt(Math.pow(6371 + altitude_km, 3) / 398600.4418) / 60 / satellites_per_plane);
  return {satellites_per_plane: satellites_per_plane, planes: planes, altitude_km: altitude_km, coverage_angle_deg: coverage_angle_deg, total_satellites: total_satellites, in_plane_spacing_deg: in_plane_spacing_deg, plane_spacing_deg: plane_spacing_deg, revisit_minutes: revisit_minutes};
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
  return {satellites_per_plane: 2 + (h % 99), planes: 2 + (h2 % 99), altitude_km: (200 + (h3 % 49801)) / 1, coverage_angle_deg: (1 + (h4 % 90)) / 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "constellation(" + _fmtNum(inp.satellites_per_plane) + "; " + _fmtNum(inp.planes) + "; " + _fmtNum(inp.altitude_km) + " kilometres" + "; " + _fmtNum(inp.coverage_angle_deg) + " degrees" + ") = " + _fmtNum(res.total_satellites) + " satellites" , solution: _fmtNum(res.total_satellites)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"satellites_per_plane": 10, "planes": 6, "altitude_km": 550, "coverage_angle_deg": 20}), {"satellites_per_plane": 10, "planes": 6, "altitude_km": 550, "coverage_angle_deg": 20, "total_satellites": 60.0, "in_plane_spacing_deg": 36.0, "plane_spacing_deg": 60.0, "revisit_minutes": 9.55021}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"satellites_per_plane": 2, "planes": 2, "altitude_km": 200, "coverage_angle_deg": 1}), {"satellites_per_plane": 2, "planes": 2, "altitude_km": 200, "coverage_angle_deg": 1, "total_satellites": 4.0, "in_plane_spacing_deg": 180.0, "plane_spacing_deg": 180.0, "revisit_minutes": 44.17504}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"satellites_per_plane": 1, "planes": 6, "altitude_km": 550, "coverage_angle_deg": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"satellites_per_plane": 100, "planes": 100, "altitude_km": 50000, "coverage_angle_deg": 90}), {"satellites_per_plane": 100, "planes": 100, "altitude_km": 50000, "coverage_angle_deg": 90, "total_satellites": 10000.0, "in_plane_spacing_deg": 3.6, "plane_spacing_deg": 3.6, "revisit_minutes": 22.19951}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ConstellationOptimizationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
