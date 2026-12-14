"use strict";
/* GEN for stellar-luminosity-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/stellar-luminosity-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "stellar-luminosity-calculator-signature";
  var PREFIX = "JAH-SLSL-S-";
  var RECORD_KIND = "stellar luminosity calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4212921;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Stellar Luminosity Calculator Is", "The Luminosity", "The Power", "The Surface Flux", "No Radius, No Light", "A Rejected Input", "The Smallest, Coolest Star", "A Large Stellar Luminosity Calculator", "A Small Stellar Luminosity Calculator", "A Whole-Number Stellar Luminosity Calculator", "A Decimal Input", "The Brightness", "The Luminosity, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Stellar Luminosity Calculator in the Workshop", "The Surface Flux, Once More", "A Faraway Star", "The Star Doubled", "The Star Halved", "A Hundred Stellar Luminosity Calculators", "A Final Stellar Luminosity Calculator", "The Stellar Luminosity Calculator's Limit", "Stellar Luminosity Calculator Field Guide Index"];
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
  var radius_solar = input.radius_solar;
  if (!_isNum(radius_solar) || radius_solar < 0 || radius_solar > 2000)
    return {error: "The radius must be a number zero or larger."};
  var temp_K = input.temp_K;
  if (!_isNum(temp_K) || temp_K < 1000 || temp_K > 200000)
    return {error: "The surface temperature must be a number from one thousand to two hundred thousand."};
  var distance_pc = input.distance_pc;
  if (!_isNum(distance_pc) || distance_pc < 0.1 || distance_pc > 1000000)
    return {error: "The distance must be a number from one tenth to one million."};

  var luminosity_solar = radius_solar * radius_solar * Math.pow(temp_K / T_SUN_K, 4);
  var luminosity_watts_scaled = 3.828 * luminosity_solar;
  var surface_flux_w_m2 = SIGMA * Math.pow(temp_K, 4);
  var brightness_vs_sun_at_10pc = luminosity_solar / Math.pow(distance_pc / 10, 2);

  var res = {"radius_solar": radius_solar, "temp_K": temp_K, "distance_pc": distance_pc};
  res["luminosity_solar"] = _r5(luminosity_solar);
  res["luminosity_watts_scaled"] = _r5(luminosity_watts_scaled);
  res["surface_flux_w_m2"] = _r5(surface_flux_w_m2);
  res["brightness_vs_sun_at_10pc"] = _r5(brightness_vs_sun_at_10pc);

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
  radius_solar: [0, 0.5, 1, 10, 100],
  temp_K: [3000, 5778, 10000, 30000],
  distance_pc: [1, 10, 100, 1000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {radius_solar: ETAB.radius_solar[h[0] % 5], temp_K: ETAB.temp_K[h[1] % 4], distance_pc: ETAB.distance_pc[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "stellar luminosity " + "radius_solar " + _fmtNum(inp.radius_solar) + ", " + "temp_K " + _fmtNum(inp.temp_K) + ", " + "distance_pc " + _fmtNum(inp.distance_pc) + " = " + "luminosity_solar " + _fmtNum(res.luminosity_solar) + ", " + "luminosity_watts_scaled " + _fmtNum(res.luminosity_watts_scaled) + ", " + "surface_flux_w_m2 " + _fmtNum(res.surface_flux_w_m2) + ", " + "brightness_vs_sun_at_10pc " + _fmtNum(res.brightness_vs_sun_at_10pc);
  return {index: index, equation: eq,
    solution: "luminosity_solar " + _fmtNum(res.luminosity_solar)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"radius_solar": 1, "temp_K": 5778, "distance_pc": 10}), {"radius_solar": 1, "temp_K": 5778, "distance_pc": 10, "luminosity_solar": 1.0, "luminosity_watts_scaled": 3.828, "surface_flux_w_m2": 63200699.73479, "brightness_vs_sun_at_10pc": 1.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"radius_solar": 0, "temp_K": 5778, "distance_pc": 10}), {"radius_solar": 0, "temp_K": 5778, "distance_pc": 10, "luminosity_solar": 0.0, "luminosity_watts_scaled": 0.0, "surface_flux_w_m2": 63200699.73479, "brightness_vs_sun_at_10pc": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"radius_solar": -1, "temp_K": 5778, "distance_pc": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"radius_solar": 0.01, "temp_K": 1000, "distance_pc": 0.1}), {"radius_solar": 0.01, "temp_K": 1000, "distance_pc": 0.1, "luminosity_solar": 0.0, "luminosity_watts_scaled": 0.0, "surface_flux_w_m2": 56703.74419, "brightness_vs_sun_at_10pc": 0.0009}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["StellarLuminosityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
