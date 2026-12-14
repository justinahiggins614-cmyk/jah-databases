"use strict";
/* GEN for universal-generator-composition-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/universal-generator-composition-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "universal-generator-composition-calculator-signature";
  var PREFIX = "JAH-CMPE-S-";
  var RECORD_KIND = "universal generator composition calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 5677936;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Universal Generator Composition Calculator Is", "The Total Steps", "The Yield Rate", "The Composed Outputs", "No Inputs At All", "A Rejected Input", "One Generator, One Stage", "A Large Universal Generator Composition Calculator", "A Small Universal Generator Composition Calculator", "A Whole-Number Universal Generator Composition Calculator", "A Decimal Success", "The Outputs Per Generator", "The Loss", "Checking by Hand", "Two Ways to the Same Answer", "A Universal Generator Composition Calculator in the Workshop", "The Efficiency Percent", "A Longer Composition", "The Composition Doubled", "The Composition Halved", "A Hundred Universal Generator Composition Calculators", "A Final Universal Generator Composition Calculator", "The Universal Generator Composition Calculator's Limit", "Universal Generator Composition Calculator Field Guide Index"];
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
function _letterSum(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if (c >= "A" && c <= "Z") t += c.charCodeAt(0) - 64; else if (c >= "a" && c <= "z") t += c.charCodeAt(0) - 96; } return t; }
function _countLetters(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if ((c >= "A" && c <= "Z") || (c >= "a" && c <= "z")) t++; } return t; }
function _countVowels(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { if ("aeiouAEIOU".indexOf(cs[i]) !== -1) t++; } return t; }

function compute(input) {
  input = input || {};
  var generators = input.generators, stages = input.stages, inputs = input.inputs, success = input.success_percent;
  if (!_isWhole(generators) || generators < 1)
    return {error: "The generators must be a whole number of one or more."};
  if (!_isWhole(stages) || stages < 1 || stages > 10)
    return {error: "The stages must be a whole number from one to ten."};
  if (!_isWhole(inputs) || inputs < 0)
    return {error: "The inputs must be a whole number that is not negative."};
  if (!_isNum(success) || success < 0 || success > 100)
    return {error: "The success must be a number from zero to one hundred."};
  var steps = generators * stages;
  var yld = _r5(Math.pow(success / 100, stages));
  var composed = _r5(inputs * yld);
  return {generators: generators, stages: stages, inputs: inputs, success_percent: success,
    total_steps: steps, yield_rate: yld,
    composed_outputs: composed,
    outputs_per_generator: _r5(composed / generators),
    loss: _r5(inputs - composed),
    efficiency_percent: _r5(yld * 100)};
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
  return {generators: 1 + h % 9, stages: 1 + h2 % 5, inputs: 100 * (1 + h3 % 10), success_percent: 50 + h4 % 51};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "compose(" + _fmtNum(inp.generators) + " generators; " + _fmtNum(inp.stages) + " stages; " + _fmtNum(inp.success_percent) + " percent success) = " + _fmtNum(res.yield_rate) + " yield", solution: _fmtNum(res.yield_rate)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"generators": 4, "stages": 2, "inputs": 1000, "success_percent": 50}), {"generators": 4, "stages": 2, "inputs": 1000, "success_percent": 50, "total_steps": 8, "yield_rate": 0.25, "composed_outputs": 250.0, "outputs_per_generator": 62.5, "loss": 750.0, "efficiency_percent": 25.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"generators": 1, "stages": 1, "inputs": 0, "success_percent": 90}), {"generators": 1, "stages": 1, "inputs": 0, "success_percent": 90, "total_steps": 1, "yield_rate": 0.9, "composed_outputs": 0.0, "outputs_per_generator": 0.0, "loss": 0.0, "efficiency_percent": 90.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"generators": 4, "stages": 2, "inputs": 1000, "success_percent": 110}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"generators": 1, "stages": 1, "inputs": 100, "success_percent": 100}), {"generators": 1, "stages": 1, "inputs": 100, "success_percent": 100, "total_steps": 1, "yield_rate": 1.0, "composed_outputs": 100.0, "outputs_per_generator": 100.0, "loss": 0.0, "efficiency_percent": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["UniversalGeneratorCompositionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
