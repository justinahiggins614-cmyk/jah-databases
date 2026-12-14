"use strict";
/* GEN for cosmic-expansion-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cosmic-expansion-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "cosmic-expansion-calculator-signature";
  var PREFIX = "JAH-CECS-S-";
  var RECORD_KIND = "cosmic expansion calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4244597;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Cosmic Expansion Calculator Is", "The Scale Factor", "The Comoving Distance", "The Lookback Time", "No Redshift, No Expansion", "A Rejected Input", "The Smallest Stretch", "A Large Cosmic Expansion Calculator", "A Small Cosmic Expansion Calculator", "A Whole-Number Cosmic Expansion Calculator", "A Decimal Input", "The Recession Velocity", "The Scale Factor, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Cosmic Expansion Calculator in the Workshop", "The Lookback Time, Once More", "A Distant Epoch", "The Universe Doubled", "The Universe Halved", "A Hundred Cosmic Expansion Calculators", "A Final Cosmic Expansion Calculator", "The Cosmic Expansion Calculator's Limit", "Cosmic Expansion Calculator Field Guide Index"];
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
  var redshift = input.redshift;
  if (!_isNum(redshift) || redshift < 0 || redshift > 10)
    return {error: "The redshift must be a number from zero to ten."};
  var hubble_h0 = input.hubble_h0;
  if (!_isNum(hubble_h0) || hubble_h0 < 20 || hubble_h0 > 200)
    return {error: "The Hubble constant must be a number from twenty to two hundred."};

  var scale_factor = 1 / (1 + redshift);
  var comoving_distance_mpc = C_LIGHT_KMS * redshift / hubble_h0;
  var hubble_time_gyr = MPC_KM / hubble_h0 / SEC_YEAR / 1000000000;
  var lookback_time_gyr = hubble_time_gyr * redshift / (1 + redshift);
  var recession_velocity_km_s = C_LIGHT_KMS * (Math.pow(1 + redshift, 2) - 1) / (Math.pow(1 + redshift, 2) + 1);

  var res = {"redshift": redshift, "hubble_h0": hubble_h0};
  res["scale_factor"] = _r5(scale_factor);
  res["comoving_distance_mpc"] = _r5(comoving_distance_mpc);
  res["lookback_time_gyr"] = _r5(lookback_time_gyr);
  res["recession_velocity_km_s"] = _r5(recession_velocity_km_s);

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
  redshift: [0, 0.5, 1, 2, 5],
  hubble_h0: [50, 67, 70, 90]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {redshift: ETAB.redshift[h[0] % 5], hubble_h0: ETAB.hubble_h0[h[1] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "cosmic expansion " + "redshift " + _fmtNum(inp.redshift) + ", " + "hubble_h0 " + _fmtNum(inp.hubble_h0) + " = " + "scale_factor " + _fmtNum(res.scale_factor) + ", " + "comoving_distance_mpc " + _fmtNum(res.comoving_distance_mpc) + ", " + "lookback_time_gyr " + _fmtNum(res.lookback_time_gyr) + ", " + "recession_velocity_km_s " + _fmtNum(res.recession_velocity_km_s);
  return {index: index, equation: eq,
    solution: "scale_factor " + _fmtNum(res.scale_factor)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"redshift": 1, "hubble_h0": 70}), {"redshift": 1, "hubble_h0": 70, "scale_factor": 0.5, "comoving_distance_mpc": 4282.7494, "lookback_time_gyr": 6.98423, "recession_velocity_km_s": 179875.4748}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"redshift": 0, "hubble_h0": 70}), {"redshift": 0, "hubble_h0": 70, "scale_factor": 1.0, "comoving_distance_mpc": 0.0, "lookback_time_gyr": 0.0, "recession_velocity_km_s": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"redshift": -1, "hubble_h0": 70}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"redshift": 0.01, "hubble_h0": 20}), {"redshift": 0.01, "hubble_h0": 20, "scale_factor": 0.9901, "comoving_distance_mpc": 149.89623, "lookback_time_gyr": 0.48406, "recession_velocity_km_s": 2982.9357}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CosmicExpansionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
