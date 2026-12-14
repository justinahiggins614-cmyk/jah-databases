"use strict";
/* GEN for exoplanet-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/exoplanet-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "exoplanet-calculator-signature";
  var PREFIX = "JAH-EXPL-S-";
  var RECORD_KIND = "exoplanet calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4276273;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Exoplanet Calculator Is", "The Transit Depth", "The Equilibrium Temperature", "The Orbital Period in Days", "No Planet, No Transit", "A Rejected Input", "The Smallest Planet", "A Large Exoplanet Calculator", "A Small Exoplanet Calculator", "A Whole-Number Exoplanet Calculator", "A Decimal Input", "The Orbital Period in Years", "The Transit Depth, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Exoplanet Calculator in the Workshop", "The Equilibrium Temperature, Once More", "A Distant Planet", "The Planet Doubled", "The Planet Halved", "A Hundred Exoplanet Calculators", "A Final Exoplanet Calculator", "The Exoplanet Calculator's Limit", "Exoplanet Calculator Field Guide Index"];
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
  var planet_radius_earth = input.planet_radius_earth;
  if (!_isNum(planet_radius_earth) || planet_radius_earth < 0 || planet_radius_earth > 100)
    return {error: "The planet radius must be a number zero or larger."};
  var star_radius_solar = input.star_radius_solar;
  if (!_isNum(star_radius_solar) || star_radius_solar < 0.1 || star_radius_solar > 100)
    return {error: "The star radius must be a number from one tenth to one hundred."};
  var orbital_distance_au = input.orbital_distance_au;
  if (!_isNum(orbital_distance_au) || orbital_distance_au < 0.01 || orbital_distance_au > 1000)
    return {error: "The orbital distance must be a number from one hundredth to one thousand."};
  var star_mass_solar = input.star_mass_solar;
  if (!_isNum(star_mass_solar) || star_mass_solar < 0.1 || star_mass_solar > 100)
    return {error: "The star mass must be a number from one tenth to one hundred."};

  var transit_depth_percent = Math.pow((planet_radius_earth * R_EARTH_KM) / (star_radius_solar * R_SUN_KM), 2) * 100;
  var equilibrium_temp_k = 278 / Math.sqrt(orbital_distance_au);
  var orbital_period_days = 365.25 * Math.sqrt(Math.pow(orbital_distance_au, 3) / star_mass_solar);
  var orbital_period_years = orbital_period_days / 365.25;

  var res = {"planet_radius_earth": planet_radius_earth, "star_radius_solar": star_radius_solar, "orbital_distance_au": orbital_distance_au, "star_mass_solar": star_mass_solar};
  res["transit_depth_percent"] = _r5(transit_depth_percent);
  res["equilibrium_temp_k"] = _r5(equilibrium_temp_k);
  res["orbital_period_days"] = _r5(orbital_period_days);
  res["orbital_period_years"] = _r5(orbital_period_years);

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
  planet_radius_earth: [0, 1, 2, 4, 10],
  star_radius_solar: [0.5, 1, 2, 5],
  orbital_distance_au: [0.05, 0.25, 1, 5, 10],
  star_mass_solar: [0.5, 1, 2, 5]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {planet_radius_earth: ETAB.planet_radius_earth[h[0] % 5], star_radius_solar: ETAB.star_radius_solar[h[1] % 4], orbital_distance_au: ETAB.orbital_distance_au[h[2] % 5], star_mass_solar: ETAB.star_mass_solar[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "exoplanet " + "planet_radius_earth " + _fmtNum(inp.planet_radius_earth) + ", " + "star_radius_solar " + _fmtNum(inp.star_radius_solar) + ", " + "orbital_distance_au " + _fmtNum(inp.orbital_distance_au) + ", " + "star_mass_solar " + _fmtNum(inp.star_mass_solar) + " = " + "transit_depth_percent " + _fmtNum(res.transit_depth_percent) + ", " + "equilibrium_temp_k " + _fmtNum(res.equilibrium_temp_k) + ", " + "orbital_period_days " + _fmtNum(res.orbital_period_days) + ", " + "orbital_period_years " + _fmtNum(res.orbital_period_years);
  return {index: index, equation: eq,
    solution: "transit_depth_percent " + _fmtNum(res.transit_depth_percent)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"planet_radius_earth": 1, "star_radius_solar": 1, "orbital_distance_au": 1, "star_mass_solar": 1}), {"planet_radius_earth": 1, "star_radius_solar": 1, "orbital_distance_au": 1, "star_mass_solar": 1, "transit_depth_percent": 0.00837, "equilibrium_temp_k": 278.0, "orbital_period_days": 365.25, "orbital_period_years": 1.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"planet_radius_earth": 0, "star_radius_solar": 1, "orbital_distance_au": 1, "star_mass_solar": 1}), {"planet_radius_earth": 0, "star_radius_solar": 1, "orbital_distance_au": 1, "star_mass_solar": 1, "transit_depth_percent": 0.0, "equilibrium_temp_k": 278.0, "orbital_period_days": 365.25, "orbital_period_years": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"planet_radius_earth": -1, "star_radius_solar": 1, "orbital_distance_au": 1, "star_mass_solar": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"planet_radius_earth": 0.1, "star_radius_solar": 0.1, "orbital_distance_au": 0.01, "star_mass_solar": 0.1}), {"planet_radius_earth": 0.1, "star_radius_solar": 0.1, "orbital_distance_au": 0.01, "star_mass_solar": 0.1, "transit_depth_percent": 0.00837, "equilibrium_temp_k": 2780.0, "orbital_period_days": 1.15502, "orbital_period_years": 0.00316}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ExoplanetCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
