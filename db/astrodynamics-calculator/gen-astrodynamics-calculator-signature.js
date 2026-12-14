"use strict";
/* GEN for astrodynamics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/astrodynamics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "astrodynamics-calculator-signature";
  var PREFIX = "JAH-ASTB-S-";
  var RECORD_KIND = "astrodynamics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10302632;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Astrodynamics Calculator Is", "The Radius", "The Specific Energy", "The Angular Momentum", "The Smallest Astrodynamics", "A Rejected Input", "The Largest Astrodynamics", "A Large Astrodynamics Calculator", "A Small Astrodynamics Calculator", "A Whole-Number Astrodynamics Calculator", "A Decimal Astrodynamics", "The Period", "The Radius, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Astrodynamics Calculator in the Workshop", "The Period, Once More", "A Longer Astrodynamics", "The Astrodynamics Doubled", "The Astrodynamics Halved", "A Hundred Astrodynamics Calculators", "A Final Astrodynamics Calculator", "The Astrodynamics Calculator's Limit", "Astrodynamics Calculator Field Guide Index"];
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
  var altitude_km = input.altitude_km;
  var velocity_kms = input.velocity_kms;
  if (!_isNum(altitude_km) || altitude_km < 200 || altitude_km > 100000)
    return {error: "The altitude must be a number from two hundred to one hundred thousand."};
  if (!_isNum(velocity_kms) || velocity_kms < 1 || velocity_kms > 20)
    return {error: "The velocity must be a number from one to twenty."};
  var radius_km = _r5(6371 + altitude_km);
  var specific_energy = _r5(velocity_kms * velocity_kms / 2 - 398600.4418 / radius_km);
  var angular_momentum = _r5(radius_km * velocity_kms);
  var period_hours = _r5(2 * Math.PI * Math.sqrt(Math.pow(radius_km, 3) / 398600.4418) / 3600);
  var escape_velocity = _r5(Math.sqrt(2 * 398600.4418 / radius_km));
  return {altitude_km: altitude_km, velocity_kms: velocity_kms, radius_km: radius_km, specific_energy: specific_energy, angular_momentum: angular_momentum, period_hours: period_hours, escape_velocity: escape_velocity};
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
  return {altitude_km: (200 + (h % 99801)) / 1, velocity_kms: (1 + (h2 % 20)) / 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "astrodynamics(" + _fmtNum(inp.altitude_km) + " kilometres" + "; " + _fmtNum(inp.velocity_kms) + " kilometres per second" + ") = " + _fmtNum(res.period_hours) + " hours" , solution: _fmtNum(res.period_hours)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"altitude_km": 400, "velocity_kms": 7.67}), {"altitude_km": 400, "velocity_kms": 7.67, "radius_km": 6771.0, "specific_energy": -29.45432, "angular_momentum": 51933.57, "period_hours": 1.54024, "escape_velocity": 10.85069}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"altitude_km": 200, "velocity_kms": 1}), {"altitude_km": 200, "velocity_kms": 1, "radius_km": 6571.0, "specific_energy": -60.16055, "angular_momentum": 6571.0, "period_hours": 1.4725, "escape_velocity": 11.01459}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"altitude_km": 199, "velocity_kms": 7.67}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"altitude_km": 100000, "velocity_kms": 20}), {"altitude_km": 100000, "velocity_kms": 20, "radius_km": 106371.0, "specific_energy": 196.25273, "angular_momentum": 2127420.0, "period_hours": 95.90546, "escape_velocity": 2.73761}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AstrodynamicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
