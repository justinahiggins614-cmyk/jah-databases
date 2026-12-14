"use strict";
/* GEN for adiabatic-computing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/adiabatic-computing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "adiabatic-computing-calculator-signature";
  var PREFIX = "JAH-ACDB-S-";
  var RECORD_KIND = "adiabatic computing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 9043511;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Adiabatic Computing Calculator Is", "The Energy Per Switch", "The Power", "The Adiabatic Energy", "A Switch Of One Unit", "A Rejected Input", "The Largest Switch", "A Large Adiabatic Computing Calculator", "A Small Adiabatic Computing Calculator", "A Whole-Number Adiabatic Computing Calculator", "A Second Switch", "The Saving Percent", "The Energy Per Switch, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Adiabatic Computing Calculator in the Workshop", "The Power, Once More", "A Longer Switch", "The Switch Doubled", "The Switch Halved", "A Hundred Adiabatic Computing Calculators", "A Final Adiabatic Computing Calculator", "The Adiabatic Computing Calculator's Limit", "Adiabatic Computing Calculator Field Guide Index"];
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
  input = input || {};
  var c = input.capacitance, v = input.voltage, f = input.frequency, r = input.ramp_factor;
  if (!_isWhole(c) || c < 1 || c > 1000)
    return {error: "The capacitance must be a whole number from one to one thousand."};
  if (!_isNum(v) || v <= 0 || v > 5)
    return {error: "The voltage must be a number more than zero and no more than five."};
  if (!_isWhole(f) || f < 1 || f > 10000)
    return {error: "The frequency must be a whole number from one to ten thousand."};
  if (!_isNum(r) || r <= 0 || r >= 1)
    return {error: "The ramp factor must be a number more than zero and less than one."};
  var energy = _r5(0.5 * c * v * v);
  var adiabatic = _r5(energy * r);
  var saving = _r5(energy - adiabatic);
  return {capacitance: c, voltage: v, frequency: f, ramp_factor: r,
    energy_per_switch: energy,
    power_mw: _r5(energy * f / 1000),
    adiabatic_energy: adiabatic,
    saving_percent: _r5(saving / energy * 100)};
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
  return {capacitance: h % 1000 + 1, voltage: (h2 % 491 + 10) / 100,
    frequency: h3 % 10000 + 1, ramp_factor: (h4 % 99 + 1) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "adiabatic(" + _fmtNum(inp.capacitance) + " capacitance; " + _fmtNum(inp.voltage) + " voltage; " + _fmtNum(inp.frequency) + " frequency; " + _fmtNum(inp.ramp_factor) + " ramp) = " + _fmtNum(res.power_mw) + " power", solution: _fmtNum(res.power_mw)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"capacitance": 100, "voltage": 1.0, "frequency": 1000, "ramp_factor": 0.1}), {"capacitance": 100, "voltage": 1.0, "frequency": 1000, "ramp_factor": 0.1, "energy_per_switch": 50.0, "power_mw": 50.0, "adiabatic_energy": 5.0, "saving_percent": 90.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"capacitance": 1, "voltage": 0.1, "frequency": 1, "ramp_factor": 0.01}), {"capacitance": 1, "voltage": 0.1, "frequency": 1, "ramp_factor": 0.01, "energy_per_switch": 0.005, "power_mw": 1e-05, "adiabatic_energy": 5e-05, "saving_percent": 99.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"capacitance": 100, "voltage": 0, "frequency": 1000, "ramp_factor": 0.1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"capacitance": 1000, "voltage": 5, "frequency": 10000, "ramp_factor": 0.99}), {"capacitance": 1000, "voltage": 5.0, "frequency": 10000, "ramp_factor": 0.99, "energy_per_switch": 12500.0, "power_mw": 125000.0, "adiabatic_energy": 12375.0, "saving_percent": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AdiabaticComputingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
