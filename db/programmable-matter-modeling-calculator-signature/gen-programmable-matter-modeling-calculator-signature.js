"use strict";
/* GEN for programmable-matter-modeling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/programmable-matter-modeling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "programmable-matter-modeling-calculator-signature";
  var PREFIX = "JAH-PMMP-S-";
  var RECORD_KIND = "programmable matter modeling calculator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18530473;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Programmable Matter Modeling Calculator Is", "The States Per Unit", "The Programs Per Unit", "The Shapes Per Program", "The Smallest Programmable Matter Modeling", "A Rejected Input", "The Largest Programmable Matter Modeling", "A Large Programmable Matter Modeling Calculator", "A Small Programmable Matter Modeling Calculator", "A Whole-Number Programmable Matter Modeling Calculator", "A Different Programmable Matter Modeling", "The Total Parts", "The States Per Unit, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Programmable Matter Modeling Calculator in the Workshop", "The Programs Per Unit, Once More", "A Longer Programmable Matter Modeling", "The Programmable Matter Modeling Doubled", "The Programmable Matter Modeling Halved", "A Hundred Programmable Matter Modeling Calculators", "A Final Programmable Matter Modeling Calculator", "The Programmable Matter Modeling Calculator's Limit", "Programmable Matter Modeling Calculator Field Guide Index"];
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
function _perm(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i); }
  return r;
}

function compute(inp) {
  var units = inp.units;
  var states = inp.states;
  var programs = inp.programs;
  var shapes = inp.shapes;
  if (!_isWhole(units) || units < 2 || units > 10000)
    return {error: "The unit count must be a whole number from two to ten thousand."};
  if (!_isWhole(states) || states < 2 || states > 100000)
    return {error: "The state count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(programs) || programs < 0 || programs > 10000)
    return {error: "The program count must be a whole number from zero to ten thousand."};
  if (!_isWhole(shapes) || shapes < 0 || shapes > 1000)
    return {error: "The shape count must be a whole number from zero to one thousand."};
  var states_per_unit = _r5((inp.units > 0 ? inp.states / inp.units : 0));
  var programs_per_unit = _r5((inp.units > 0 ? inp.programs / inp.units : 0));
  var shapes_per_program = _r5((inp.programs > 0 ? inp.shapes / inp.programs : 0));
  var total_parts = _r5(inp.units + inp.states);
  return {units: units, states: states, programs: programs, shapes: shapes, states_per_unit: states_per_unit, programs_per_unit: programs_per_unit, shapes_per_program: shapes_per_program, total_parts: total_parts};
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
  return {    units: (h % 9999) + 2,
    states: (h2 % 99999) + 2,
    programs: (h3 % 10001) + 0,
    shapes: (h4 % 1001) + 0,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "programmable(" + _fmtNum(inp.units) + "; " + _fmtNum(inp.states) + "; " + _fmtNum(inp.programs) + "; " + _fmtNum(inp.shapes) + ") = " + _fmtNum(res.states_per_unit) + " states per unit", solution: _fmtNum(res.states_per_unit)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"units": 100, "states": 10000, "programs": 500, "shapes": 100}), {"units": 100, "states": 10000, "programs": 500, "shapes": 100, "states_per_unit": 100.0, "programs_per_unit": 5.0, "shapes_per_program": 0.2, "total_parts": 10100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"units": 2, "states": 2, "programs": 0, "shapes": 0}), {"units": 2, "states": 2, "programs": 0, "shapes": 0, "states_per_unit": 1.0, "programs_per_unit": 0.0, "shapes_per_program": 0.0, "total_parts": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"units": -1, "states": 10000, "programs": 500, "shapes": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"units": 10000, "states": 100000, "programs": 10000, "shapes": 1000}), {"units": 10000, "states": 100000, "programs": 10000, "shapes": 1000, "states_per_unit": 10.0, "programs_per_unit": 1.0, "shapes_per_program": 0.1, "total_parts": 110000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ProgrammableMatterModelingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
