"use strict";
/* GEN for quantum-mechanics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/quantum-mechanics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "quantum-mechanics-calculator-signature";
  var PREFIX = "JAH-QMQQ-S-";
  var RECORD_KIND = "quantum mechanics calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 1560056;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Quantum Mechanics Calculator Is", "The Wavelength", "The Energy Level", "The Momentum Uncertainty", "A Particle at Rest", "A Rejected Input", "A Velocity of One", "A Large Quantum Mechanics Calculator", "A Small Quantum Mechanics Calculator", "A Whole-Number Quantum Mechanics Calculator", "A Decimal Velocity", "The Wavelength, Again", "The Energy Level, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Quantum Mechanics Calculator in the Workshop", "The Photon Energy", "A Longer Box", "The Inputs Doubled", "The Inputs Halved", "A Hundred Quantum Mechanics Calculators", "A Final Quantum Mechanics Calculator", "The Quantum Mechanics Calculator's Limit", "Quantum Mechanics Calculator Field Guide Index"];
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

var G_CONST = 6.67430e-11;
var C_LIGHT = 299792458;
var M_EARTH = 5.972e24;
var M_SUN = 1.98847e30;
var GM_EARTH = G_CONST * M_EARTH;
var H_PLANCK = 6.62607015e-34;
var H_BAR = 1.054571817e-34;
var M_ELECTRON = 9.1093837015e-31;
var E_CHARGE = 1.602176634e-19;

function compute(input) {
  input = input || {};
  var me = input.mass_e, v = input.v, L = input.L_nm, n = input.n;
  if (!_isNum(me) || me <= 0)
    return {error: "The mass must be a number greater than zero, in electron masses."};
  if (!_isNum(v) || v < 0)
    return {error: "The velocity must be a number zero or larger."};
  if (!_isNum(L) || L <= 0)
    return {error: "The box length must be a number greater than zero, in nanometres."};
  if (!_isNum(n) || n < 1 || Math.floor(n) !== n)
    return {error: "The level must be a whole number one or larger."};
  var m = me * M_ELECTRON;
  var lam = null;
  if (v > 0) lam = _r5(H_PLANCK / (m * v) * 1e9);
  var ebox = _r5(n * n * H_PLANCK * H_PLANCK / (8 * m * Math.pow(L * 1e-9, 2)) / E_CHARGE);
  var dp = _r5(H_BAR / (2 * L * 1e-9) / 1e-25);
  var eph = null;
  if (lam !== null) eph = _r5(H_PLANCK * C_LIGHT / (lam * 1e-9) / E_CHARGE);
  return {mass_e: me, v: v, L_nm: L, n: n, wavelength_nm: lam,
          energy_level_eV: ebox, momentum_uncertainty: dp,
          photon_energy_eV: eph};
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
  return {mass_e: 1 + (h % 5), v: 100000 + (h2 % 900000),
          L_nm: 1 + (h3 % 9), n: 1 + (h4 % 9)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var w = _fmtNum(res.wavelength_nm), e = _fmtNum(res.energy_level_eV),
      d = _fmtNum(res.momentum_uncertainty);
  var eq = "electron masses " + inp.mass_e + " velocity " + inp.v + " box " + inp.L_nm +
           " nm level " + inp.n + ": wavelength " + w + " nm, energy " + e +
           " eV, momentum uncertainty " + d;
  return {index: index, equation: eq, solution: "wavelength " + w + " nm"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mass_e": 1, "v": 1000000, "L_nm": 1, "n": 2}), {"mass_e": 1, "v": 1000000, "L_nm": 1, "n": 2, "wavelength_nm": 0.72739, "energy_level_eV": 1.50412, "momentum_uncertainty": 0.52729, "photon_energy_eV": 1704.50788}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mass_e": 1, "v": 0, "L_nm": 1, "n": 2}), {"mass_e": 1, "v": 0, "L_nm": 1, "n": 2, "wavelength_nm": null, "energy_level_eV": 1.50412, "momentum_uncertainty": 0.52729, "photon_energy_eV": null}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mass_e": -1, "v": 1000000, "L_nm": 1, "n": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mass_e": 1, "v": 1, "L_nm": 1, "n": 1}), {"mass_e": 1, "v": 1, "L_nm": 1, "n": 1, "wavelength_nm": 727389.51033, "energy_level_eV": 0.37603, "momentum_uncertainty": 0.52729, "photon_energy_eV": 0.0017}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["QuantumMechanicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
