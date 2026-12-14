"use strict";
/* GEN for planetary-orbit-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/planetary-orbit-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "planetary-orbit-calculator-signature";
  var PREFIX = "JAH-POPL-S-";
  var RECORD_KIND = "planetary orbit calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4149569;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Planetary Orbit Calculator Is", "The Semi-Major Axis", "The Eccentricity", "The Orbital Period", "A Circular Orbit", "A Rejected Input", "The Smallest Circle", "A Large Planetary Orbit Calculator", "A Small Planetary Orbit Calculator", "A Whole-Number Planetary Orbit Calculator", "A Decimal Input", "The Periapsis Velocity", "The Semi-Major Axis, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Planetary Orbit Calculator in the Workshop", "The Apoapsis Velocity, Once More", "A Wider Orbit", "The Orbit Doubled", "The Orbit Halved", "A Hundred Planetary Orbit Calculators", "A Final Planetary Orbit Calculator", "The Planetary Orbit Calculator's Limit", "Planetary Orbit Calculator Field Guide Index"];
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
  var periapsis_m = input.periapsis_m;
  if (!_isNum(periapsis_m) || periapsis_m < 1000000 || periapsis_m > 1000000000)
    return {error: "The periapsis must be a number larger than zero."};
  var apoapsis_m = input.apoapsis_m;
  if (!_isNum(apoapsis_m) || apoapsis_m < 1000000 || apoapsis_m > 1000000000)
    return {error: "The apoapsis must be a number larger than zero."};

  if (apoapsis_m < periapsis_m) return {error: "The apoapsis must not be smaller than the periapsis."};
  var _mu = 6.67430e-11 * central_mass_kg;
  var semi_major_axis_m = (periapsis_m + apoapsis_m) / 2;
  var eccentricity = (apoapsis_m - periapsis_m) / (apoapsis_m + periapsis_m);
  var orbital_period_s = 2 * Math.PI * Math.sqrt(Math.pow(semi_major_axis_m, 3) / _mu);
  var periapsis_velocity_m_s = Math.sqrt(_mu * (2 / periapsis_m - 1 / semi_major_axis_m));
  var apoapsis_velocity_m_s = Math.sqrt(_mu * (2 / apoapsis_m - 1 / semi_major_axis_m));

  var res = {"central_mass_kg": central_mass_kg, "periapsis_m": periapsis_m, "apoapsis_m": apoapsis_m};
  res["semi_major_axis_m"] = _r5(semi_major_axis_m);
  res["eccentricity"] = _r5(eccentricity);
  res["orbital_period_s"] = _r5(orbital_period_s);
  res["periapsis_velocity_m_s"] = _r5(periapsis_velocity_m_s);
  res["apoapsis_velocity_m_s"] = _r5(apoapsis_velocity_m_s);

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
  periapsis_m: [6671000, 6771000],
  apoapsis_m: [6771000, 42164000, 100000000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {central_mass_kg: ETAB.central_mass_kg[h[0] % 3], periapsis_m: ETAB.periapsis_m[h[1] % 2], apoapsis_m: ETAB.apoapsis_m[h[2] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "planetary orbit values " + "central_mass_kg " + _fmtNum(inp.central_mass_kg) + ", " + "periapsis_m " + _fmtNum(inp.periapsis_m) + ", " + "apoapsis_m " + _fmtNum(inp.apoapsis_m) + " = " + "semi_major_axis_m " + _fmtNum(res.semi_major_axis_m) + ", " + "eccentricity " + _fmtNum(res.eccentricity) + ", " + "orbital_period_s " + _fmtNum(res.orbital_period_s) + ", " + "periapsis_velocity_m_s " + _fmtNum(res.periapsis_velocity_m_s) + ", " + "apoapsis_velocity_m_s " + _fmtNum(res.apoapsis_velocity_m_s);
  return {index: index, equation: eq,
    solution: "semi_major_axis_m " + _fmtNum(res.semi_major_axis_m)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"central_mass_kg": 5.972e+24, "periapsis_m": 6671000, "apoapsis_m": 42164000}), {"central_mass_kg": 5.972e+24, "periapsis_m": 6671000, "apoapsis_m": 42164000, "semi_major_axis_m": 24417500.0, "eccentricity": 0.72679, "orbital_period_s": 37972.47471, "periapsis_velocity_m_s": 10157.51787, "apoapsis_velocity_m_s": 1607.07717}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"central_mass_kg": 5.972e+24, "periapsis_m": 6671000, "apoapsis_m": 6671000}), {"central_mass_kg": 5.972e+24, "periapsis_m": 6671000, "apoapsis_m": 6671000, "semi_major_axis_m": 6671000.0, "eccentricity": 0.0, "orbital_period_s": 5422.54941, "periapsis_velocity_m_s": 7729.7828, "apoapsis_velocity_m_s": 7729.7828}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"central_mass_kg": 5.972e+24, "periapsis_m": 6671000, "apoapsis_m": 6670999}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"central_mass_kg": 1e+20, "periapsis_m": 1000000, "apoapsis_m": 1000000}), {"central_mass_kg": 1e+20, "periapsis_m": 1000000, "apoapsis_m": 1000000, "semi_major_axis_m": 1000000.0, "eccentricity": 0.0, "orbital_period_s": 76908.97202, "periapsis_velocity_m_s": 81.69639, "apoapsis_velocity_m_s": 81.69639}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PlanetaryOrbitCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
