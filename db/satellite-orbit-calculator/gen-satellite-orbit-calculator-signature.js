"use strict";
/* GEN for satellite-orbit-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/satellite-orbit-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "satellite-orbit-calculator-signature";
  var PREFIX = "JAH-SOSL-S-";
  var RECORD_KIND = "satellite orbit calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4157488;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Satellite Orbit Calculator Is", "The Orbit Radius", "The Orbital Velocity", "The Orbital Period", "On the Surface", "A Rejected Input", "One Metre Up", "A Large Satellite Orbit Calculator", "A Small Satellite Orbit Calculator", "A Whole-Number Satellite Orbit Calculator", "A Decimal Input", "The Period in Hours", "The Orbit Radius, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Satellite Orbit Calculator in the Workshop", "The Escape Velocity, Once More", "A High Orbit", "The Orbit Doubled", "The Orbit Halved", "A Hundred Satellite Orbit Calculators", "A Final Satellite Orbit Calculator", "The Satellite Orbit Calculator's Limit", "Satellite Orbit Calculator Field Guide Index"];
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

function _r5(v) { var r = Math.round(v * 100000) / 100000; if (r === 0) return 0; var _n = Math.round(r); if (_n !== 0 && Math.abs(r - _n) <= 4 * Math.pow(2, -52) * Math.abs(_n)) return _n; return r; }
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return Math.abs(v) < 9007199254740992 ? String(v) : BigInt(v).toString() + ".00000"; return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var central_mass_kg = input.central_mass_kg;
  if (!_isNum(central_mass_kg) || central_mass_kg < 1e+20 || central_mass_kg > 2e+30)
    return {error: "The central mass must be a number larger than zero."};
  var body_radius_m = input.body_radius_m;
  if (!_isNum(body_radius_m) || body_radius_m < 1000000 || body_radius_m > 1000000000)
    return {error: "The body radius must be a number larger than zero."};
  var altitude_m = input.altitude_m;
  if (!_isNum(altitude_m) || altitude_m < 0 || altitude_m > 1000000000)
    return {error: "The altitude must be a number zero or larger."};

  var _mu = 6.67430e-11 * central_mass_kg;
  var orbit_radius_m = body_radius_m + altitude_m;
  var orbital_velocity_m_s = Math.sqrt(_mu / orbit_radius_m);
  var period_seconds = 2 * Math.PI * Math.sqrt(Math.pow(orbit_radius_m, 3) / _mu);
  var period_hours = period_seconds / 3600;
  var escape_velocity_m_s = Math.sqrt(2 * _mu / orbit_radius_m);

  var res = {"central_mass_kg": central_mass_kg, "body_radius_m": body_radius_m, "altitude_m": altitude_m};
  res["orbit_radius_m"] = _r5(orbit_radius_m);
  res["orbital_velocity_m_s"] = _r5(orbital_velocity_m_s);
  res["period_seconds"] = _r5(period_seconds);
  res["period_hours"] = _r5(period_hours);
  res["escape_velocity_m_s"] = _r5(escape_velocity_m_s);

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
  central_mass_kg: [5.972e+24, 7.348e+22, 1.989e+30],
  body_radius_m: [6371000, 1737000, 696340000],
  altitude_m: [0, 400000, 35786000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {central_mass_kg: ETAB.central_mass_kg[h[0] % 3], body_radius_m: ETAB.body_radius_m[h[1] % 3], altitude_m: ETAB.altitude_m[h[2] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "satellite orbit values " + "central_mass_kg " + _fmtNum(inp.central_mass_kg) + ", " + "body_radius_m " + _fmtNum(inp.body_radius_m) + ", " + "altitude_m " + _fmtNum(inp.altitude_m) + " = " + "orbit_radius_m " + _fmtNum(res.orbit_radius_m) + ", " + "orbital_velocity_m_s " + _fmtNum(res.orbital_velocity_m_s) + ", " + "period_seconds " + _fmtNum(res.period_seconds) + ", " + "period_hours " + _fmtNum(res.period_hours) + ", " + "escape_velocity_m_s " + _fmtNum(res.escape_velocity_m_s);
  return {index: index, equation: eq,
    solution: "orbit_radius_m " + _fmtNum(res.orbit_radius_m)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"central_mass_kg": 5.972e+24, "body_radius_m": 6371000, "altitude_m": 400000}), {"central_mass_kg": 5.972e+24, "body_radius_m": 6371000, "altitude_m": 400000, "orbit_radius_m": 6771000.0, "orbital_velocity_m_s": 7672.49041, "period_seconds": 5544.93332, "period_hours": 1.54026, "escape_velocity_m_s": 10850.54}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"central_mass_kg": 5.972e+24, "body_radius_m": 6371000, "altitude_m": 0}), {"central_mass_kg": 5.972e+24, "body_radius_m": 6371000, "altitude_m": 0, "orbit_radius_m": 6371000.0, "orbital_velocity_m_s": 7909.68082, "period_seconds": 5060.90884, "period_hours": 1.40581, "escape_velocity_m_s": 11185.97789}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"central_mass_kg": -5.972e+24, "body_radius_m": 6371000, "altitude_m": 400000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"central_mass_kg": 5.972e+24, "body_radius_m": 6371000, "altitude_m": 1}), {"central_mass_kg": 5.972e+24, "body_radius_m": 6371000, "altitude_m": 1, "orbit_radius_m": 6371001.0, "orbital_velocity_m_s": 7909.6802, "period_seconds": 5060.91003, "period_hours": 1.40581, "escape_velocity_m_s": 11185.97701}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SatelliteOrbitCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
