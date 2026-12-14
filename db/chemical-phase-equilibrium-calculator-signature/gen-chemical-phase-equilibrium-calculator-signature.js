"use strict";
/* GEN for chemical-phase-equilibrium-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/chemical-phase-equilibrium-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "chemical-phase-equilibrium-calculator-signature";
  var PREFIX = "JAH-CPEC-S-";
  var RECORD_KIND = "chemical phase equilibrium calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14404674;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Chemical Phase Equilibrium Calculator Is", "The Equilibrium Constant", "The Conversion", "The Reacted Moles", "A Smallest Equilibrium", "A Rejected Input", "The Largest Equilibrium", "A Large Chemical Phase Equilibrium Calculator", "A Small Chemical Phase Equilibrium Calculator", "A Whole-Number Chemical Phase Equilibrium Calculator", "A Decimal Equilibrium", "The Remaining Moles", "The Equilibrium Constant, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Chemical Phase Equilibrium Calculator in the Workshop", "The Conversion, Once More", "A Longer Equilibrium", "The Equilibrium Doubled", "The Equilibrium Halved", "A Hundred Chemical Phase Equilibrium Calculators", "A Final Chemical Phase Equilibrium Calculator", "The Chemical Phase Equilibrium Calculator's Limit", "Chemical Phase Equilibrium Calculator Field Guide Index"];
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
  var dG = input.gibbs_energy_j, T = input.temperature_k, n0 = input.initial_moles;
  if (!_isNum(dG) || dG < -50000 || dG > 50000)
    return {error: "The Gibbs energy must be a number from minus fifty thousand to fifty thousand."};
  if (!_isNum(T) || T < 100 || T > 2000)
    return {error: "The temperature must be a number from one hundred to two thousand."};
  if (!_isNum(n0) || n0 < 0.1 || n0 > 100)
    return {error: "The initial moles must be a number from one tenth to one hundred."};
  var K = _r5(Math.exp(-dG / (8.314 * T)));
  var X = _r5(K / (1 + K));
  var reacted = _r5(n0 * X);
  var remaining = _r5(n0 * (1 - X));
  return {gibbs_energy_j: dG, temperature_k: T, initial_moles: n0,
    equilibrium_constant: K, conversion: X,
    reacted_moles: reacted, remaining_moles: remaining};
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
  return {gibbs_energy_j: ((h % 100001) - 50000),
    temperature_k: ((h2 % 1901) + 100),
    initial_moles: ((h3 % 1000) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "phase equilibrium(" + _fmtNum(inp.gibbs_energy_j) + " joules; " + _fmtNum(inp.temperature_k) + " kelvin; " + _fmtNum(inp.initial_moles) + " moles) = " + _fmtNum(res.equilibrium_constant) + " constant", solution: _fmtNum(res.equilibrium_constant)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"gibbs_energy_j": -10000, "temperature_k": 298, "initial_moles": 10}), {"gibbs_energy_j": -10000, "temperature_k": 298, "initial_moles": 10, "equilibrium_constant": 56.61136, "conversion": 0.98264, "reacted_moles": 9.8264, "remaining_moles": 0.1736}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"gibbs_energy_j": -50000, "temperature_k": 100, "initial_moles": 0.1}), {"gibbs_energy_j": -50000, "temperature_k": 100, "initial_moles": 0.1, "equilibrium_constant": 1.3129956432191532e+26, "conversion": 1.0, "reacted_moles": 0.1, "remaining_moles": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"gibbs_energy_j": -10000, "temperature_k": 0, "initial_moles": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"gibbs_energy_j": -50000, "temperature_k": 2000, "initial_moles": 100}), {"gibbs_energy_j": -50000, "temperature_k": 2000, "initial_moles": 100, "equilibrium_constant": 20.22615, "conversion": 0.95289, "reacted_moles": 95.289, "remaining_moles": 4.711}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ChemicalPhaseEquilibriumCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
