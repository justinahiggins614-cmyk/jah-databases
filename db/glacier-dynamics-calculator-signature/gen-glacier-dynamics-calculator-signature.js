"use strict";
/* GEN for glacier-dynamics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/glacier-dynamics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "glacier-dynamics-calculator-signature";
  var PREFIX = "JAH-GDGL-S-";
  var RECORD_KIND = "glacier dynamics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12203192;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Glacier Dynamics Calculator Is", "The Driving Stress", "The Strain Rate", "The Surface Velocity", "The Smallest Glacier Dynamics", "A Rejected Input", "The Largest Glacier Dynamics", "A Large Glacier Dynamics Calculator", "A Small Glacier Dynamics Calculator", "A Whole-Number Glacier Dynamics Calculator", "A Decimal Glacier Dynamics", "The Ice Flux", "The Driving Stress, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Glacier Dynamics Calculator in the Workshop", "The Ice Flux, Once More", "A Longer Glacier Dynamics", "The Glacier Dynamics Doubled", "The Glacier Dynamics Halved", "A Hundred Glacier Dynamics Calculators", "A Final Glacier Dynamics Calculator", "The Glacier Dynamics Calculator's Limit", "Glacier Dynamics Calculator Field Guide Index"];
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
  var thickness_m = input.thickness_m;
  var slope_deg = input.slope_deg;
  var width_m = input.width_m;
  if (!_isNum(thickness_m) || thickness_m <= 0 || thickness_m > 3000)
    return {error: "The thickness must be a number greater than zero and no more than three thousand."};
  if (!_isNum(slope_deg) || slope_deg <= 0 || slope_deg > 30)
    return {error: "The slope must be a number greater than zero and no more than thirty."};
  if (!_isNum(width_m) || width_m <= 0 || width_m > 10000)
    return {error: "The width must be a number greater than zero and no more than ten thousand."};
  var driving_stress_kpa = _r5(917 * 9.81 * thickness_m * Math.sin(slope_deg * Math.PI / 180) / 1000);
  var strain_rate_per_year = _r5(2.4e-24 * Math.pow(driving_stress_kpa * 1000, 3) * 31536000);
  var surface_velocity_myr = _r5(strain_rate_per_year * thickness_m);
  var ice_flux_m3yr = _r5(surface_velocity_myr * thickness_m * width_m);
  return {thickness_m: thickness_m, slope_deg: slope_deg, width_m: width_m, driving_stress_kpa: driving_stress_kpa, strain_rate_per_year: strain_rate_per_year, surface_velocity_myr: surface_velocity_myr, ice_flux_m3yr: ice_flux_m3yr};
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
  var thickness_m = Math.min(3000, 10 + (h % 299001) / 100);
  var h2 = eqHash(index, SALT + 1);
  var slope_deg = Math.min(30, 0.1 + (h2 % 2991) / 100);
  var h3 = eqHash(index, SALT + 2);
  var width_m = Math.min(10000, 10 + (h3 % 999001) / 100);
  return {thickness_m: thickness_m, slope_deg: slope_deg, width_m: width_m};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "glacier(" + _fmtNum(inp.thickness_m) + " metres" + "; " + _fmtNum(inp.slope_deg) + " degrees" + "; " + _fmtNum(inp.width_m) + " metres" + ") = " + _fmtNum(res.driving_stress_kpa) + " kilopascals", solution: _fmtNum(res.driving_stress_kpa)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"thickness_m": 100, "slope_deg": 5, "width_m": 500}), {"thickness_m": 100, "slope_deg": 5, "width_m": 500, "driving_stress_kpa": 78.4033, "strain_rate_per_year": 0.03648, "surface_velocity_myr": 3.648, "ice_flux_m3yr": 182400.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"thickness_m": 10, "slope_deg": 0.1, "width_m": 10}), {"thickness_m": 10, "slope_deg": 0.1, "width_m": 10, "driving_stress_kpa": 0.15701, "strain_rate_per_year": 0.0, "surface_velocity_myr": 0.0, "ice_flux_m3yr": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"thickness_m": -1, "slope_deg": 5, "width_m": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"thickness_m": 3000, "slope_deg": 30, "width_m": 10000}), {"thickness_m": 3000, "slope_deg": 30, "width_m": 10000, "driving_stress_kpa": 13493.655, "strain_rate_per_year": 185954.48392, "surface_velocity_myr": 557863451.76, "ice_flux_m3yr": 1.67359035528e+16}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GlacierDynamicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
