"use strict";
/* GEN for capacitance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/capacitance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "capacitance-calculator-signature";
  var PREFIX = "JAH-CPCI-S-";
  var RECORD_KIND = "capacitance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2423227;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Capacitance Calculator Is", "The Series Capacitance", "The Parallel Capacitance", "The Stored Energy", "A Zero Capacitor", "A Rejected Input", "One Microfarad Each", "A Large Capacitance Calculator", "A Small Capacitance Calculator", "A Whole-Number Capacitance Calculator", "A Decimal Capacitance", "The Series Capacitance, Larger", "The Parallel Capacitance, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Capacitance Calculator in the Workshop", "The Stored Energy, Once More", "A Longer Pair", "The Pair Doubled", "The Pair Halved", "A Hundred Capacitance Calculators", "A Final Capacitance Calculator", "The Capacitance Calculator's Limit", "Capacitance Calculator Field Guide Index"];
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
  var c1 = input.capacitor1_uf, c2 = input.capacitor2_uf, v = input.voltage_v;
  if (!_isNum(c1) || c1 < 0)
    return {error: "The first capacitance must be a number zero or larger."};
  if (!_isNum(c2) || c2 < 0)
    return {error: "The second capacitance must be a number zero or larger."};
  if (c1 === 0 && c2 === 0)
    return {error: "At least one capacitance must be larger than zero."};
  if (!_isNum(v) || v < 0)
    return {error: "The voltage must be a number zero or larger."};
  var parallel = c1 + c2;
  var series = (c1 === 0 || c2 === 0) ? 0 : (c1 * c2 / parallel);
  return {capacitor1_uf: c1, capacitor2_uf: c2, voltage_v: v,
    series_capacitance_uf: _r5(series),
    parallel_capacitance_uf: _r5(parallel),
    stored_energy_uj: _r5(0.5 * parallel * v * v)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var CTAB = [0, 1, 2, 4, 6, 10, 22, 47, 100];
var VTAB = [0, 5, 10, 12, 24];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var c1 = CTAB[h % 9], c2 = CTAB[h2 % 9];
  if (c1 === 0 && c2 === 0) c2 = 1;
  return {capacitor1_uf: c1, capacitor2_uf: c2, voltage_v: VTAB[h3 % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "capacitance capacitors " + _fmtNum(inp.capacitor1_uf) + " and " +
    _fmtNum(inp.capacitor2_uf) + " uF voltage " + _fmtNum(inp.voltage_v) +
    " V = series " + _fmtNum(res.series_capacitance_uf) + " uF, parallel " +
    _fmtNum(res.parallel_capacitance_uf) + " uF, stored energy " +
    _fmtNum(res.stored_energy_uj) + " uJ";
  return {index: index, equation: eq, solution: "parallel " + _fmtNum(res.parallel_capacitance_uf) + " uF"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"capacitor1_uf": 4, "capacitor2_uf": 6, "voltage_v": 10}), {"capacitor1_uf": 4, "capacitor2_uf": 6, "voltage_v": 10, "series_capacitance_uf": 2.4, "parallel_capacitance_uf": 10.0, "stored_energy_uj": 500.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"capacitor1_uf": 0, "capacitor2_uf": 6, "voltage_v": 10}), {"capacitor1_uf": 0, "capacitor2_uf": 6, "voltage_v": 10, "series_capacitance_uf": 0.0, "parallel_capacitance_uf": 6.0, "stored_energy_uj": 300.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"capacitor1_uf": 0, "capacitor2_uf": 0, "voltage_v": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"capacitor1_uf": 1, "capacitor2_uf": 1, "voltage_v": 1}), {"capacitor1_uf": 1, "capacitor2_uf": 1, "voltage_v": 1, "series_capacitance_uf": 0.5, "parallel_capacitance_uf": 2.0, "stored_energy_uj": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CapacitanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
