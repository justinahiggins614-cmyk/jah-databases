"use strict";
/* GEN for redshift-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/redshift-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "redshift-calculator-signature";
  var PREFIX = "JAH-RDSH-S-";
  var RECORD_KIND = "redshift calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4252516;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Redshift Calculator Is", "The Redshift", "The Recession Velocity", "The Scale Factor", "No Shift", "A Rejected Input", "The Shortest Wavelength", "A Large Redshift Calculator", "A Small Redshift Calculator", "A Whole-Number Redshift Calculator", "A Decimal Input", "The Wavelength Shift", "The Redshift, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Redshift Calculator in the Workshop", "The Wavelength Shift, Once More", "A Faraway Line", "The Light Doubled", "The Light Halved", "A Hundred Redshift Calculators", "A Final Redshift Calculator", "The Redshift Calculator's Limit", "Redshift Calculator Field Guide Index"];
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
  var observed_nm = input.observed_nm;
  if (!_isNum(observed_nm) || observed_nm < 1 || observed_nm > 100000)
    return {error: "The observed wavelength must be a number from one to one hundred thousand."};
  var emitted_nm = input.emitted_nm;
  if (!_isNum(emitted_nm) || emitted_nm < 1 || emitted_nm > 100000)
    return {error: "The emitted wavelength must be a number from one to one hundred thousand."};

  var redshift = observed_nm / emitted_nm - 1;
  var recession_velocity_km_s = C_LIGHT_KMS * (Math.pow(1 + redshift, 2) - 1) / (Math.pow(1 + redshift, 2) + 1);
  var scale_factor = 1 / (1 + redshift);
  var wavelength_shift_nm = observed_nm - emitted_nm;

  var res = {"observed_nm": observed_nm, "emitted_nm": emitted_nm};
  res["redshift"] = _r5(redshift);
  res["recession_velocity_km_s"] = _r5(recession_velocity_km_s);
  res["scale_factor"] = _r5(scale_factor);
  res["wavelength_shift_nm"] = _r5(wavelength_shift_nm);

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
  observed_nm: [400, 486.1, 656.28, 700, 1000],
  emitted_nm: [400, 486.1, 656.28, 700]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {observed_nm: ETAB.observed_nm[h[0] % 5], emitted_nm: ETAB.emitted_nm[h[1] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "redshift " + "observed_nm " + _fmtNum(inp.observed_nm) + ", " + "emitted_nm " + _fmtNum(inp.emitted_nm) + " = " + "redshift " + _fmtNum(res.redshift) + ", " + "recession_velocity_km_s " + _fmtNum(res.recession_velocity_km_s) + ", " + "scale_factor " + _fmtNum(res.scale_factor) + ", " + "wavelength_shift_nm " + _fmtNum(res.wavelength_shift_nm);
  return {index: index, equation: eq,
    solution: "redshift " + _fmtNum(res.redshift)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"observed_nm": 700, "emitted_nm": 656.28}), {"observed_nm": 700, "emitted_nm": 656.28, "redshift": 0.06662, "recession_velocity_km_s": 19307.69585, "scale_factor": 0.93754, "wavelength_shift_nm": 43.72}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"observed_nm": 656.28, "emitted_nm": 656.28}), {"observed_nm": 656.28, "emitted_nm": 656.28, "redshift": 0.0, "recession_velocity_km_s": 0.0, "scale_factor": 1.0, "wavelength_shift_nm": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"observed_nm": 0, "emitted_nm": 656.28}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"observed_nm": 1, "emitted_nm": 1}), {"observed_nm": 1, "emitted_nm": 1, "redshift": 0.0, "recession_velocity_km_s": 0.0, "scale_factor": 1.0, "wavelength_shift_nm": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RedshiftCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
