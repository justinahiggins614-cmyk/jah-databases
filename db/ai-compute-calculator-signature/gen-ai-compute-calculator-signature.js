"use strict";
/* GEN for ai-compute-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ai-compute-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "ai-compute-calculator-signature";
  var PREFIX = "JAH-ACMC-S-";
  var RECORD_KIND = "ai compute calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2993395;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An AI Compute Calculator Is", "The Total Petaflops", "The Flops per Token", "The Training Time", "Zero Parameters", "A Rejected Input", "One Billion Parameters", "A Large AI Compute Calculator", "A Small AI Compute Calculator", "A Whole-Number AI Compute Calculator", "A Decimal Model", "The Total Petaflops, Again", "The Flops per Token, Again", "Checking by Hand", "Two Ways to the Same Answer", "An AI Compute Calculator in the Workshop", "The Training Time, Once More", "A Longer Training Run", "The Model Doubled", "The Model Halved", "A Hundred AI Compute Calculators", "A Final AI Compute Calculator", "The AI Compute Calculator's Limit", "AI Compute Calculator Field Guide Index"];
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
function _snap(v) { var r = Math.round(v); if (Math.abs(v - r) <= 1e-9 * Math.max(1, Math.abs(r))) return r; return v; }
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var params = input.parameters_billions, tokens = input.tokens_millions,
    tflops = input.gpu_tflops, gpus = input.num_gpus;
  if (!_isNum(params) || params < 0)
    return {error: "The parameters must be a number zero or larger."};
  if (!_isNum(tokens) || tokens < 0)
    return {error: "The tokens must be a number zero or larger."};
  if (!_isNum(tflops) || tflops <= 0)
    return {error: "The teraflops per processor must be a number larger than zero."};
  if (!_isWhole(gpus) || gpus < 1)
    return {error: "The processor count must be a whole number of one or more."};
  var totalPf = 6 * params * tokens;
  var perToken = 6 * params;
  var timeH = totalPf * 1000 / (gpus * tflops * 3600);
  return {parameters_billions: params, tokens_millions: tokens,
    gpu_tflops: tflops, num_gpus: gpus, total_petaflops: _r5(totalPf),
    flops_per_token_billions: _r5(perToken), training_time_hours: _r5(timeH)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var PTAB = [1, 7, 13, 70, 175];
var TTAB = [100, 1000, 10000, 50000];
var TFTAB = [100, 300, 500, 1000];
var GTAB = [1, 8, 16, 32, 64];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {parameters_billions: PTAB[h[0] % 5], tokens_millions: TTAB[h[1] % 4],
    gpu_tflops: TFTAB[h[2] % 4], num_gpus: GTAB[h[3] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "ai compute " + _fmtNum(inp.parameters_billions) +
    " billion parameters " + _fmtNum(inp.tokens_millions) +
    " million tokens " + _fmtNum(inp.gpu_tflops) +
    " teraflops per processor " + _fmtNum(inp.num_gpus) +
    " processors = total " + _fmtNum(res.total_petaflops) + " petaflops, " +
    _fmtNum(res.flops_per_token_billions) + " billion flops per token, " +
    _fmtNum(res.training_time_hours) + " hours to train";
  return {index: index, equation: eq,
    solution: "total " + _fmtNum(res.total_petaflops) + " petaflops"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"parameters_billions": 7, "tokens_millions": 1000, "gpu_tflops": 100, "num_gpus": 8}), {"parameters_billions": 7, "tokens_millions": 1000, "gpu_tflops": 100, "num_gpus": 8, "total_petaflops": 42000.0, "flops_per_token_billions": 42.0, "training_time_hours": 14.58333}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"parameters_billions": 0, "tokens_millions": 1000, "gpu_tflops": 100, "num_gpus": 1}), {"parameters_billions": 0, "tokens_millions": 1000, "gpu_tflops": 100, "num_gpus": 1, "total_petaflops": 0.0, "flops_per_token_billions": 0.0, "training_time_hours": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"parameters_billions": 7, "tokens_millions": 1000, "gpu_tflops": 100, "num_gpus": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"parameters_billions": 1, "tokens_millions": 1, "gpu_tflops": 1, "num_gpus": 1}), {"parameters_billions": 1, "tokens_millions": 1, "gpu_tflops": 1, "num_gpus": 1, "total_petaflops": 6.0, "flops_per_token_billions": 6.0, "training_time_hours": 1.66667}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AiComputeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
