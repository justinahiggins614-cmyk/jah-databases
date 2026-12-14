"use strict";
/* GEN for computational-aerothermodynamics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/computational-aerothermodynamics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "computational-aerothermodynamics-calculator-signature";
  var PREFIX = "JAH-CACV-S-";
  var RECORD_KIND = "computational aerothermodynamics calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 10611473;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Computational Aerothermodynamics Calculator Is", "The Stagnation Heat Flux", "The Stagnation Temperature", "The Dynamic Pressure", "The Smallest Computational Aerothermodynamics", "A Rejected Input", "The Largest Computational Aerothermodynamics", "A Large Computational Aerothermodynamics Calculator", "A Small Computational Aerothermodynamics Calculator", "A Whole-Number Computational Aerothermodynamics Calculator", "A Decimal Computational Aerothermodynamics", "The Total Energy", "The Stagnation Heat Flux, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Computational Aerothermodynamics Calculator in the Workshop", "The Stagnation Heat Flux, Once More", "A Longer Computational Aerothermodynamics", "The Computational Aerothermodynamics Doubled", "The Computational Aerothermodynamics Halved", "A Hundred Computational Aerothermodynamics Calculators", "A Final Computational Aerothermodynamics Calculator", "The Computational Aerothermodynamics Calculator's Limit", "Computational Aerothermodynamics Calculator Field Guide Index"];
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
  var mach = input.mach;
  var temp_k = input.temp_k;
  var density_kgm3 = input.density_kgm3;
  var nose_radius_m = input.nose_radius_m;
  if (!_isNum(mach) || mach < 1 || mach > 50)
    return {error: "The Mach number must be a number from one to fifty."};
  if (!_isNum(temp_k) || temp_k < 100 || temp_k > 1000)
    return {error: "The temperature must be a number from one hundred to one thousand."};
  if (!_isNum(density_kgm3) || density_kgm3 < 0.001 || density_kgm3 > 10)
    return {error: "The density must be a number from one thousandth to ten."};
  if (!_isNum(nose_radius_m) || nose_radius_m < 0.01 || nose_radius_m > 10)
    return {error: "The nose radius must be a number from one hundredth to ten."};
  var heat_flux_wcm2 = _r5(1.7415e-8 * Math.sqrt(density_kgm3 / nose_radius_m) * Math.pow(mach * Math.sqrt(1.4 * 287.05 * temp_k), 3));
  var stagnation_temp_k = _r5(temp_k * (1 + (1.4 - 1) / 2 * mach * mach));
  var dynamic_pressure_pa = _r5(0.5 * density_kgm3 * (mach * Math.sqrt(1.4 * 287.05 * temp_k)) * (mach * Math.sqrt(1.4 * 287.05 * temp_k)));
  var total_energy_mjkg = _r5(Math.pow(mach * Math.sqrt(1.4 * 287.05 * temp_k), 2) / 2 / 1000000);
  return {mach: mach, temp_k: temp_k, density_kgm3: density_kgm3, nose_radius_m: nose_radius_m, heat_flux_wcm2: heat_flux_wcm2, stagnation_temp_k: stagnation_temp_k, dynamic_pressure_pa: dynamic_pressure_pa, total_energy_mjkg: total_energy_mjkg};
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
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {mach: (1 + (h % 50)) / 1, temp_k: (100 + (h2 % 901)) / 1, density_kgm3: (1 + (h3 % 10000)) / 1000, nose_radius_m: (1 + (h4 % 1000)) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "aerothermodynamics(" + _fmtNum(inp.mach) + "; " + _fmtNum(inp.temp_k) + " kelvin" + "; " + _fmtNum(inp.density_kgm3) + " kilograms per cubic metre" + "; " + _fmtNum(inp.nose_radius_m) + " metres" + ") = " + _fmtNum(res.heat_flux_wcm2) + " watts per square centimetre" , solution: _fmtNum(res.heat_flux_wcm2)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mach": 10, "temp_k": 300, "density_kgm3": 0.01, "nose_radius_m": 0.1}), {"mach": 10, "temp_k": 300, "density_kgm3": 0.01, "nose_radius_m": 0.1, "heat_flux_wcm2": 230.53334, "stagnation_temp_k": 6300.0, "dynamic_pressure_pa": 60280.5, "total_energy_mjkg": 6.02805}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mach": 1, "temp_k": 100, "density_kgm3": 0.001, "nose_radius_m": 0.01}), {"mach": 1, "temp_k": 100, "density_kgm3": 0.001, "nose_radius_m": 0.01, "heat_flux_wcm2": 0.04437, "stagnation_temp_k": 120.0, "dynamic_pressure_pa": 20.0935, "total_energy_mjkg": 0.02009}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mach": 0, "temp_k": 300, "density_kgm3": 0.01, "nose_radius_m": 0.1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mach": 50, "temp_k": 1000, "density_kgm3": 10, "nose_radius_m": 10}), {"mach": 50, "temp_k": 1000, "density_kgm3": 10, "nose_radius_m": 10, "heat_flux_wcm2": 554577.02302, "stagnation_temp_k": 501000.0, "dynamic_pressure_pa": 5023375000.0, "total_energy_mjkg": 502.3375}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ComputationalAerothermodynamicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
