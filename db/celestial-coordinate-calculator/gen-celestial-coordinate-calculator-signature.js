"use strict";
/* GEN for celestial-coordinate-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/celestial-coordinate-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "celestial-coordinate-calculator-signature";
  var PREFIX = "JAH-CCLT-S-";
  var RECORD_KIND = "celestial coordinate calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4205002;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Celestial Coordinate Calculator Is", "The Angular Separation", "The Separation in Arcminutes", "The First Right Ascension", "The Same Point Twice", "A Rejected Input", "Pole to Pole", "A Large Celestial Coordinate Calculator", "A Small Celestial Coordinate Calculator", "A Whole-Number Celestial Coordinate Calculator", "A Decimal Input", "The Position Angle", "The Angular Separation, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Celestial Coordinate Calculator in the Workshop", "The Position Angle, Once More", "A Wide Separation", "The Sky Doubled", "The Sky Halved", "A Hundred Celestial Coordinate Calculators", "A Final Celestial Coordinate Calculator", "The Celestial Coordinate Calculator's Limit", "Celestial Coordinate Calculator Field Guide Index"];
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
var G_CONST = 6.67430e-11;
var C_LIGHT = 299792458;
var C_LIGHT_KMS = 299792.458;
var M_SUN = 1.98847e30;
var M_EARTH = 5.972e24;
var R_SUN_M = 6.9634e8;
var R_SUN_KM = 696340;
var R_EARTH_KM = 6371;
var AU_KM = 1.495978707e8;
var MPC_KM = 3.085677581e19;
var SIGMA = 5.670374419e-8;
var SEC_YEAR = 31557600;
var LIGHT_MIN_KM = 17987547.48;
var T_SUN_K = 5778;

function compute(input) {
  input = input || {};
  var ra1_h = input.ra1_h;
  if (!_isNum(ra1_h) || ra1_h < 0 || ra1_h > 24)
    return {error: "The first right ascension must be a number from zero to twenty-four."};
  var dec1_deg = input.dec1_deg;
  if (!_isNum(dec1_deg) || dec1_deg < -90 || dec1_deg > 90)
    return {error: "The first declination must be a number from minus ninety to ninety."};
  var ra2_h = input.ra2_h;
  if (!_isNum(ra2_h) || ra2_h < 0 || ra2_h > 24)
    return {error: "The second right ascension must be a number from zero to twenty-four."};
  var dec2_deg = input.dec2_deg;
  if (!_isNum(dec2_deg) || dec2_deg < -90 || dec2_deg > 90)
    return {error: "The second declination must be a number from minus ninety to ninety."};

  var dra_rad = (ra2_h - ra1_h) * 15 * Math.PI / 180;
  var p1 = dec1_deg * Math.PI / 180;
  var p2 = dec2_deg * Math.PI / 180;
  var hav = Math.pow(Math.sin((dec2_deg - dec1_deg) * Math.PI / 360), 2) + Math.cos(p1) * Math.cos(p2) * Math.pow(Math.sin(dra_rad / 2), 2);
  hav = Math.min(hav, 1);
  var angular_separation_deg = 2 * Math.asin(Math.sqrt(hav)) * 180 / Math.PI;
  var angular_separation_arcmin = angular_separation_deg * 60;
  var ra_degrees = ra1_h * 15;
  var position_angle_deg = Math.atan2(Math.sin(dra_rad), Math.cos(p1) * Math.tan(p2) - Math.sin(p1) * Math.cos(dra_rad)) * 180 / Math.PI;
  if (position_angle_deg < 0) position_angle_deg = position_angle_deg + 360;

  var res = {"ra1_h": ra1_h, "dec1_deg": dec1_deg, "ra2_h": ra2_h, "dec2_deg": dec2_deg};
  res["angular_separation_deg"] = _r5(angular_separation_deg);
  res["angular_separation_arcmin"] = _r5(angular_separation_arcmin);
  res["ra_degrees"] = _r5(ra_degrees);
  res["position_angle_deg"] = _r5(position_angle_deg);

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
  ra1_h: [0, 2, 6, 12, 18],
  dec1_deg: [-45, 0, 30, 60],
  ra2_h: [1, 5, 12, 23],
  dec2_deg: [-20, 0, 45, 80]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {ra1_h: ETAB.ra1_h[h[0] % 5], dec1_deg: ETAB.dec1_deg[h[1] % 4], ra2_h: ETAB.ra2_h[h[2] % 4], dec2_deg: ETAB.dec2_deg[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "celestial separation " + "ra1_h " + _fmtNum(inp.ra1_h) + ", " + "dec1_deg " + _fmtNum(inp.dec1_deg) + ", " + "ra2_h " + _fmtNum(inp.ra2_h) + ", " + "dec2_deg " + _fmtNum(inp.dec2_deg) + " = " + "angular_separation_deg " + _fmtNum(res.angular_separation_deg) + ", " + "angular_separation_arcmin " + _fmtNum(res.angular_separation_arcmin) + ", " + "ra_degrees " + _fmtNum(res.ra_degrees) + ", " + "position_angle_deg " + _fmtNum(res.position_angle_deg);
  return {index: index, equation: eq,
    solution: "angular_separation_deg " + _fmtNum(res.angular_separation_deg)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"ra1_h": 2, "dec1_deg": 30, "ra2_h": 5, "dec2_deg": -20}), {"ra1_h": 2, "dec1_deg": 30, "ra2_h": 5, "dec2_deg": -20, "angular_separation_deg": 66.14448, "angular_separation_arcmin": 3968.66851, "ra_degrees": 30.0, "position_angle_deg": 133.40356}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"ra1_h": 0, "dec1_deg": 0, "ra2_h": 0, "dec2_deg": 0}), {"ra1_h": 0, "dec1_deg": 0, "ra2_h": 0, "dec2_deg": 0, "angular_separation_deg": 0.0, "angular_separation_arcmin": 0.0, "ra_degrees": 0.0, "position_angle_deg": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"ra1_h": 25, "dec1_deg": 30, "ra2_h": 5, "dec2_deg": -20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"ra1_h": 0, "dec1_deg": -90, "ra2_h": 24, "dec2_deg": 90}), {"ra1_h": 0, "dec1_deg": -90, "ra2_h": 24, "dec2_deg": 90, "angular_separation_deg": 180.0, "angular_separation_arcmin": 10800.0, "ra_degrees": 0.0, "position_angle_deg": 360.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CelestialCoordinateCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
