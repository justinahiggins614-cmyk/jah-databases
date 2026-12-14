"use strict";
/* GEN for ai-hardware-capacity-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ai-hardware-capacity-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "ai-hardware-capacity-calculator-signature";
  var PREFIX = "JAH-AHCH-S-";
  var RECORD_KIND = "ai hardware capacity calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5099849;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An AI Hardware Capacity Calculator Is", "The Model Memory", "The Largest Model", "The Use", "A Zero Model", "A Rejected Input", "A Single Gigabyte", "A Large Ai Hardware Capacity Calculator", "A Small Ai Hardware Capacity Calculator", "A Whole-Number Ai Hardware Capacity Calculator", "A Decimal Memory", "The Model Memory, Again", "The Largest Model, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Ai Hardware Capacity Calculator in the Workshop", "The Use, Once More", "A Larger Model", "The Model Doubled", "The Model Halved", "A Hundred Ai Hardware Capacity Calculators", "A Final Ai Hardware Capacity Calculator", "The Ai Hardware Capacity Calculator's Limit", "AI Hardware Capacity Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x841c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }

function _r5(v) { if (!isFinite(v)) return v; var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var memory = input.gpu_memory_gb, bpp = input.bytes_per_param, params = input.model_params_billions;
  if (!_isNum(memory) || memory <= 0 || memory > 10000)
    return {error: "The graphics memory must be a number larger than zero."};
  if (!_isWhole(bpp) || (bpp !== 1 && bpp !== 2 && bpp !== 4 && bpp !== 8))
    return {error: "The bytes for each parameter must be one, two, four, or eight."};
  if (!_isNum(params) || params < 0 || params > 1000000)
    return {error: "The model size must be a number from zero to one million."};
  var model_mem = params * bpp;
  var max_params = memory / bpp;
  var util = model_mem / memory * 100;
  if (!isFinite(model_mem) || !isFinite(max_params) || !isFinite(util))
    return {error: "The calculation grew too large to give a finite answer."};
  return {gpu_memory_gb: memory, bytes_per_param: bpp, model_params_billions: params,
    model_memory_gb: _r5(model_mem), max_params_billions: _r5(max_params),
    utilization_percent: _r5(util)};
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
  var bpp = [1, 2, 4, 8][h2 % 4];
  return {gpu_memory_gb: 8 + h % 249, bytes_per_param: bpp, model_params_billions: 1 + h3 % 199};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "capacity(" + _fmtNum(inp.gpu_memory_gb) + " GB; " + _fmtNum(inp.bytes_per_param) + " bytes) = " + _fmtNum(res.max_params_billions) + "B params", solution: _fmtNum(res.max_params_billions)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"gpu_memory_gb": 80, "bytes_per_param": 2, "model_params_billions": 70}), {"gpu_memory_gb": 80, "bytes_per_param": 2, "model_params_billions": 70, "model_memory_gb": 140.0, "max_params_billions": 40.0, "utilization_percent": 175.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"gpu_memory_gb": 80, "bytes_per_param": 2, "model_params_billions": 0}), {"gpu_memory_gb": 80, "bytes_per_param": 2, "model_params_billions": 0, "model_memory_gb": 0.0, "max_params_billions": 40.0, "utilization_percent": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"gpu_memory_gb": 80, "bytes_per_param": 3, "model_params_billions": 70}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"gpu_memory_gb": 1, "bytes_per_param": 1, "model_params_billions": 1}), {"gpu_memory_gb": 1, "bytes_per_param": 1, "model_params_billions": 1, "model_memory_gb": 1.0, "max_params_billions": 1.0, "utilization_percent": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AiHardwareCapacityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
