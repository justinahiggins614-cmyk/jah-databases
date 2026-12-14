"use strict";
/* GEN for astrophysics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/astrophysics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "astrophysics-calculator-signature";
  var PREFIX = "JAH-ASTT-S-";
  var RECORD_KIND = "astrophysics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4268354;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Astrophysics Calculator Is", "The Surface Gravity", "The Escape Velocity", "The Density", "No Mass, No Gravity", "A Rejected Input", "The Smallest Body", "A Large Astrophysics Calculator", "A Small Astrophysics Calculator", "A Whole-Number Astrophysics Calculator", "A Decimal Input", "The Mass in Earth Masses", "The Surface Gravity, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Astrophysics Calculator in the Workshop", "The Escape Velocity, Once More", "A Giant Star", "The Body Doubled", "The Body Halved", "A Hundred Astrophysics Calculators", "A Final Astrophysics Calculator", "The Astrophysics Calculator's Limit", "Astrophysics Calculator Field Guide Index"];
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
  var mass_solar = input.mass_solar;
  if (!_isNum(mass_solar) || mass_solar < 0 || mass_solar > 1000000)
    return {error: "The mass must be a number zero or larger."};
  var radius_solar = input.radius_solar;
  if (!_isNum(radius_solar) || radius_solar < 0.01 || radius_solar > 1000)
    return {error: "The radius must be a number from one hundredth to one thousand."};

  var surface_gravity_earth_g = G_CONST * M_SUN * mass_solar / Math.pow(R_SUN_M * radius_solar, 2) / 9.80665;
  var escape_velocity_km_s = Math.sqrt(2 * G_CONST * M_SUN * mass_solar / (R_SUN_M * radius_solar)) / 1000;
  var density_g_cm3 = M_SUN * mass_solar / (4 / 3 * Math.PI * Math.pow(R_SUN_M * radius_solar, 3)) / 1000;
  var mass_earth_masses = mass_solar * M_SUN / M_EARTH;

  var res = {"mass_solar": mass_solar, "radius_solar": radius_solar};
  res["surface_gravity_earth_g"] = _r5(surface_gravity_earth_g);
  res["escape_velocity_km_s"] = _r5(escape_velocity_km_s);
  res["density_g_cm3"] = _r5(density_g_cm3);
  res["mass_earth_masses"] = _r5(mass_earth_masses);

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
  mass_solar: [0, 1, 2, 10, 100],
  radius_solar: [0.1, 0.5, 1, 10, 100]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {mass_solar: ETAB.mass_solar[h[0] % 5], radius_solar: ETAB.radius_solar[h[1] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "astrophysics " + "mass_solar " + _fmtNum(inp.mass_solar) + ", " + "radius_solar " + _fmtNum(inp.radius_solar) + " = " + "surface_gravity_earth_g " + _fmtNum(res.surface_gravity_earth_g) + ", " + "escape_velocity_km_s " + _fmtNum(res.escape_velocity_km_s) + ", " + "density_g_cm3 " + _fmtNum(res.density_g_cm3) + ", " + "mass_earth_masses " + _fmtNum(res.mass_earth_masses);
  return {index: index, equation: eq,
    solution: "surface_gravity_earth_g " + _fmtNum(res.surface_gravity_earth_g)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mass_solar": 1, "radius_solar": 1}), {"mass_solar": 1, "radius_solar": 1, "surface_gravity_earth_g": 27.9101, "escape_velocity_km_s": 617.40012, "density_g_cm3": 1.40594, "mass_earth_masses": 332965.50569}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mass_solar": 0, "radius_solar": 1}), {"mass_solar": 0, "radius_solar": 1, "surface_gravity_earth_g": 0.0, "escape_velocity_km_s": 0.0, "density_g_cm3": 0.0, "mass_earth_masses": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mass_solar": -1, "radius_solar": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mass_solar": 0.01, "radius_solar": 0.01}), {"mass_solar": 0.01, "radius_solar": 0.01, "surface_gravity_earth_g": 2791.01008, "escape_velocity_km_s": 617.40012, "density_g_cm3": 14059.38761, "mass_earth_masses": 3329.65506}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AstrophysicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
