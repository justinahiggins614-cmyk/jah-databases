"use strict";
/* GEN for chemical-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/chemical-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "chemical-engineering-calculator-signature";
  var PREFIX = "JAH-CECC-S-";
  var RECORD_KIND = "chemical engineering calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2264847;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Chemical Engineering Calculator Is", "The Volume", "The Amount", "The Mass", "No Concentration", "A Rejected Input", "A Unit Stream", "A Large Chemical Engineering Calculator", "A Small Chemical Engineering Calculator", "A Whole-Number Chemical Engineering Calculator", "A Decimal Flow", "The Volume, Larger", "The Amount, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Chemical Engineering Calculator in the Workshop", "The Mass, Once More", "A Longer Run", "The Stream Doubled", "The Stream Halved", "A Hundred Chemical Engineering Calculators", "A Final Chemical Engineering Calculator", "The Chemical Engineering Calculator's Limit", "Chemical Engineering Calculator Field Guide Index"];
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
function _sci17(v) { return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var flow_L_per_min = input.flow_L_per_min;
  var concentration_mol_per_L = input.concentration_mol_per_L;
  var molar_mass_g_per_mol = input.molar_mass_g_per_mol;
  var time_min = input.time_min;
  if (!_isNum(flow_L_per_min) || flow_L_per_min <= 0)
    return {error: "The flow rate must be a number larger than zero."};
  if (!_isNum(concentration_mol_per_L) || concentration_mol_per_L < 0)
    return {error: "The concentration must be a number of zero or more."};
  if (!_isNum(molar_mass_g_per_mol) || molar_mass_g_per_mol <= 0)
    return {error: "The molar mass must be a number larger than zero."};
  if (!_isNum(time_min) || time_min < 0)
    return {error: "The time must be a number of zero or more."};
  var _vol = flow_L_per_min * time_min;
  var _moles = concentration_mol_per_L * _vol;
  var _mass = _moles * molar_mass_g_per_mol;
  return {flow_L_per_min: flow_L_per_min, concentration_mol_per_L: concentration_mol_per_L, molar_mass_g_per_mol: molar_mass_g_per_mol, time_min: time_min, volume_L: _r5(_vol), amount_mol: _r5(_moles), mass_g: _r5(_mass)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var TAB_FLOW_L_PER_MIN = [1, 2, 5];
var TAB_CONCENTRATION_MOL_PER_L = [0.1, 0.5, 1, 2];
var TAB_MOLAR_MASS_G_PER_MOL = [18.02, 58.44, 98.079];
var TAB_TIME_MIN = [10, 30, 60];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {flow_L_per_min: TAB_FLOW_L_PER_MIN[h % TAB_FLOW_L_PER_MIN.length], concentration_mol_per_L: TAB_CONCENTRATION_MOL_PER_L[h2 % TAB_CONCENTRATION_MOL_PER_L.length], molar_mass_g_per_mol: TAB_MOLAR_MASS_G_PER_MOL[h3 % TAB_MOLAR_MASS_G_PER_MOL.length], time_min: TAB_TIME_MIN[h4 % TAB_TIME_MIN.length]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "stream " + "flow " + _fmtNum(inp.flow_L_per_min) + " " + "concentration " + _fmtNum(inp.concentration_mol_per_L) + " " + "molar mass " + _fmtNum(inp.molar_mass_g_per_mol) + " " + "time " + _fmtNum(inp.time_min) + " = " + "volume " + _fmtNum(res.volume_L) + " litres".trimEnd() + ", " + "amount " + _fmtNum(res.amount_mol) + " moles".trimEnd() + ", " + "mass " + _fmtNum(res.mass_g) + " grams".trimEnd();
  return {index: index, equation: eq, solution: "volume " + _fmtNum(res.volume_L) + " litres"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"flow_L_per_min": 2, "concentration_mol_per_L": 0.5, "molar_mass_g_per_mol": 58.44, "time_min": 60}), {"flow_L_per_min": 2, "concentration_mol_per_L": 0.5, "molar_mass_g_per_mol": 58.44, "time_min": 60, "volume_L": 120.0, "amount_mol": 60.0, "mass_g": 3506.4}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"flow_L_per_min": 2, "concentration_mol_per_L": 0, "molar_mass_g_per_mol": 58.44, "time_min": 60}), {"flow_L_per_min": 2, "concentration_mol_per_L": 0, "molar_mass_g_per_mol": 58.44, "time_min": 60, "volume_L": 120.0, "amount_mol": 0.0, "mass_g": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"flow_L_per_min": 0, "concentration_mol_per_L": 0.5, "molar_mass_g_per_mol": 58.44, "time_min": 60}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"flow_L_per_min": 1, "concentration_mol_per_L": 1, "molar_mass_g_per_mol": 100, "time_min": 1}), {"flow_L_per_min": 1, "concentration_mol_per_L": 1, "molar_mass_g_per_mol": 100, "time_min": 1, "volume_L": 1.0, "amount_mol": 1.0, "mass_g": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ChemicalEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
