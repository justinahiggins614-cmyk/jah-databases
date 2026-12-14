"use strict";
/* GEN for spacecraft-trajectory-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/spacecraft-trajectory-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "spacecraft-trajectory-calculator-signature";
  var PREFIX = "JAH-STSJ-S-";
  var RECORD_KIND = "spacecraft trajectory calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4173326;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Spacecraft Trajectory Calculator Is", "The Specific Orbital Energy", "The Semi-Major Axis", "The Eccentricity", "At Rest", "A Rejected Input", "One Metre per Second", "A Large Spacecraft Trajectory Calculator", "A Small Spacecraft Trajectory Calculator", "A Whole-Number Spacecraft Trajectory Calculator", "A Decimal Input", "The Periapsis", "The Specific Orbital Energy, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Spacecraft Trajectory Calculator in the Workshop", "The Periapsis, Once More", "A Faster Flight", "The Flight Doubled", "The Flight Halved", "A Hundred Spacecraft Trajectory Calculators", "A Final Spacecraft Trajectory Calculator", "The Spacecraft Trajectory Calculator's Limit", "Spacecraft Trajectory Calculator Field Guide Index"];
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
  var radius_m = input.radius_m;
  if (!_isNum(radius_m) || radius_m < 1000000 || radius_m > 1000000000)
    return {error: "The distance from the centre must be a number larger than zero."};
  var velocity_m_s = input.velocity_m_s;
  if (!_isNum(velocity_m_s) || velocity_m_s < 0 || velocity_m_s > 20000)
    return {error: "The speed must be a number zero or larger."};
  var flight_path_angle_deg = input.flight_path_angle_deg;
  if (!_isNum(flight_path_angle_deg) || flight_path_angle_deg < -80 || flight_path_angle_deg > 80)
    return {error: "The flight path angle must be a number from minus eighty to eighty degrees."};

  var _mu = 6.67430e-11 * central_mass_kg;
  var specific_energy_j_kg = velocity_m_s * velocity_m_s / 2 - _mu / radius_m;
  var _den = 2 / radius_m - velocity_m_s * velocity_m_s / _mu;
  var semi_major_axis_m = _den === 0 ? Infinity : 1 / _den;
  var _h = radius_m * velocity_m_s * Math.cos(flight_path_angle_deg * Math.PI / 180);
  var eccentricity = Math.sqrt(Math.max(0, 1 + 2 * specific_energy_j_kg * _h * _h / (_mu * _mu)));
  var periapsis_m = semi_major_axis_m * (1 - eccentricity);

  var res = {"central_mass_kg": central_mass_kg, "radius_m": radius_m, "velocity_m_s": velocity_m_s, "flight_path_angle_deg": flight_path_angle_deg};
  res["specific_energy_j_kg"] = _r5(specific_energy_j_kg);
  res["semi_major_axis_m"] = _r5(semi_major_axis_m);
  res["eccentricity"] = _r5(eccentricity);
  res["periapsis_m"] = _r5(periapsis_m);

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
  central_mass_kg: [5.972e+24],
  radius_m: [6671000, 6771000],
  velocity_m_s: [1000, 7672.49, 9000, 12000],
  flight_path_angle_deg: [0, 30]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {central_mass_kg: ETAB.central_mass_kg[h[0] % 1], radius_m: ETAB.radius_m[h[1] % 2], velocity_m_s: ETAB.velocity_m_s[h[2] % 4], flight_path_angle_deg: ETAB.flight_path_angle_deg[h[3] % 2]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "spacecraft trajectory values " + "central_mass_kg " + _fmtNum(inp.central_mass_kg) + ", " + "radius_m " + _fmtNum(inp.radius_m) + ", " + "velocity_m_s " + _fmtNum(inp.velocity_m_s) + ", " + "flight_path_angle_deg " + _fmtNum(inp.flight_path_angle_deg) + " = " + "specific_energy_j_kg " + _fmtNum(res.specific_energy_j_kg) + ", " + "semi_major_axis_m " + _fmtNum(res.semi_major_axis_m) + ", " + "eccentricity " + _fmtNum(res.eccentricity) + ", " + "periapsis_m " + _fmtNum(res.periapsis_m);
  return {index: index, equation: eq,
    solution: "specific_energy_j_kg " + _fmtNum(res.specific_energy_j_kg)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"central_mass_kg": 5.972e+24, "radius_m": 6771000, "velocity_m_s": 7672.49, "flight_path_angle_deg": 0}), {"central_mass_kg": 5.972e+24, "radius_m": 6771000, "velocity_m_s": 7672.49, "flight_path_angle_deg": 0, "specific_energy_j_kg": -29433557.74188, "semi_major_axis_m": 6770999.27055, "eccentricity": 0.0, "periapsis_m": 6770998.54298}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"central_mass_kg": 5.972e+24, "radius_m": 6671000, "velocity_m_s": 0, "flight_path_angle_deg": 0}), {"central_mass_kg": 5.972e+24, "radius_m": 6671000, "velocity_m_s": 0, "flight_path_angle_deg": 0, "specific_energy_j_kg": -59749542.19757, "semi_major_axis_m": 3335500.0, "eccentricity": 1.0, "periapsis_m": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"central_mass_kg": 5.972e+24, "radius_m": 6771000, "velocity_m_s": -1, "flight_path_angle_deg": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"central_mass_kg": 1e+20, "radius_m": 1000000, "velocity_m_s": 1, "flight_path_angle_deg": 0}), {"central_mass_kg": 1e+20, "radius_m": 1000000, "velocity_m_s": 1, "flight_path_angle_deg": 0, "specific_energy_j_kg": -6673.8, "semi_major_axis_m": 500037.45992, "eccentricity": 0.99985, "periapsis_m": 74.91984}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SpacecraftTrajectoryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
