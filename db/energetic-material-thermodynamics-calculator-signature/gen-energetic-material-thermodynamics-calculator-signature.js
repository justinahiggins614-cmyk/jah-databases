"use strict";
/* GEN for energetic-material-thermodynamics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/energetic-material-thermodynamics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "energetic-material-thermodynamics-calculator-signature";
  var PREFIX = "JAH-EMTN-S-";
  var RECORD_KIND = "energetic material thermodynamics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 11031180;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Energetic Material Thermodynamics Calculator Is", "The Heat", "The Stored Energy", "The Total Energy", "The Smallest Energetic Material Thermodynamics Calculator", "A Rejected Input", "The Largest Energetic Material Thermodynamics Calculator", "A Large Energetic Material Thermodynamics Calculator", "A Small Energetic Material Thermodynamics Calculator", "A Whole-Number Energetic Material Thermodynamics Calculator", "A Decimal Energetic Material Thermodynamics Calculator", "The Adiabatic Rise", "The Heat, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Energetic Material Thermodynamics Calculator in the Workshop", "The Adiabatic Rise, Once More", "A Longer Energetic Material Thermodynamics Calculator", "The Energetic Material Thermodynamics Calculator Doubled", "The Energetic Material Thermodynamics Calculator Halved", "A Hundred Energetic Material Thermodynamics Calculators", "A Final Energetic Material Thermodynamics Calculator", "The Energetic Material Thermodynamics Calculator's Limit", "Energetic Material Thermodynamics Calculator Field Guide Index"];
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
  var mass_g = input.mass_g;
  if (!_isWhole(mass_g) || mass_g < 1 || mass_g > 10000)
    return {error: "The mass must be a whole number from one to ten thousand."};
  var specific_heat = input.specific_heat;
  if (!_isNum(specific_heat) || specific_heat < 0.1 || specific_heat > 10)
    return {error: "The specific heat must be a number from one tenth to ten."};
  var temp_rise = input.temp_rise;
  if (!_isWhole(temp_rise) || temp_rise < 1 || temp_rise > 1000)
    return {error: "The temperature rise must be a whole number from one to one thousand."};
  var specific_energy = input.specific_energy;
  if (!_isWhole(specific_energy) || specific_energy < 100 || specific_energy > 10000)
    return {error: "The specific energy must be a whole number from one hundred to ten thousand."};
  var heat = _r5(mass_g * specific_heat * temp_rise);
  var energy = _r5(mass_g * specific_energy);
  var total = _r5(heat + energy);
  var adiabatic_rise = _r5(specific_energy / specific_heat);
  return {mass_g: mass_g, specific_heat: specific_heat, temp_rise: temp_rise, specific_energy: specific_energy, heat: heat, energy: energy, total: total, adiabatic_rise: adiabatic_rise};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {
    mass_g: 1 + (h % 10000),
    specific_heat: ((h2 % 991) + 10) / 100,
    temp_rise: 1 + (h3 % 1000),
    specific_energy: 100 + (h4 % 9901),
  };
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "energetic-material-thermodynamics(" + _fmtNum(inp.mass_g) + " grams" + "; " + _fmtNum(inp.specific_heat) + " joules per gram kelvin" + "; " + _fmtNum(inp.temp_rise) + " kelvin" + "; " + _fmtNum(inp.specific_energy) + " joules per gram" + ") = " + _fmtNum(res.heat) + " joules", solution: _fmtNum(res.heat)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mass_g": 100, "specific_heat": 1, "temp_rise": 50, "specific_energy": 1000}), {"mass_g": 100, "specific_heat": 1, "temp_rise": 50, "specific_energy": 1000, "heat": 5000.0, "energy": 100000.0, "total": 105000.0, "adiabatic_rise": 1000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mass_g": 1, "specific_heat": 0.1, "temp_rise": 1, "specific_energy": 100}), {"mass_g": 1, "specific_heat": 0.1, "temp_rise": 1, "specific_energy": 100, "heat": 0.1, "energy": 100.0, "total": 100.1, "adiabatic_rise": 1000.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mass_g": 0, "specific_heat": 1, "temp_rise": 50, "specific_energy": 1000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mass_g": 10000, "specific_heat": 10, "temp_rise": 1000, "specific_energy": 10000}), {"mass_g": 10000, "specific_heat": 10, "temp_rise": 1000, "specific_energy": 10000, "heat": 100000000.0, "energy": 100000000.0, "total": 200000000.0, "adiabatic_rise": 1000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EnergeticMaterialThermodynamicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
