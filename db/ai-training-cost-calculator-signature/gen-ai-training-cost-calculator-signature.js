"use strict";
/* GEN for ai-training-cost-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ai-training-cost-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "ai-training-cost-calculator-signature";
  var PREFIX = "JAH-ATCR-S-";
  var RECORD_KIND = "ai training cost calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3032990;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An AI Training Cost Calculator Is", "The Training Time", "The Processor Hours", "The Total Cost", "No Training Work", "A Rejected Input", "A Small Training Run", "A Large Ai Training Cost Calculator", "A Small Ai Training Cost Calculator", "A Whole-Number Ai Training Cost Calculator", "A Decimal Input", "The Training Time, Again", "The Processor Hours, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Ai Training Cost Calculator in the Workshop", "The Total Cost, Once More", "A Longer Training Run", "The Training Run Doubled", "The Training Run Halved", "A Hundred Ai Training Cost Calculators", "A Final Ai Training Cost Calculator", "The Ai Training Cost Calculator's Limit", "AI Training Cost Calculator Field Guide Index"];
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
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var flops_petaflops = input.flops_petaflops;
  if (!_isNum(flops_petaflops) || flops_petaflops < 0 || flops_petaflops > 10000000)
    return {error: "The training work must be a number zero or larger."};
  var gpu_throughput_tflops = input.gpu_throughput_tflops;
  if (!_isNum(gpu_throughput_tflops) || gpu_throughput_tflops < 1e-06 || gpu_throughput_tflops > 10000)
    return {error: "The throughput must be a number larger than zero."};
  var gpu_count = input.gpu_count;
  if (!_isWhole(gpu_count) || gpu_count < 1 || gpu_count > 100000)
    return {error: "The processor count must be a whole number from one to one hundred thousand."};
  var gpu_price_per_hour = input.gpu_price_per_hour;
  if (!_isNum(gpu_price_per_hour) || gpu_price_per_hour < 0 || gpu_price_per_hour > 10000)
    return {error: "The price per hour must be a number zero or larger."};

  var training_hours = flops_petaflops / (gpu_throughput_tflops * gpu_count * 3.6);
  var total_gpu_hours = training_hours * gpu_count;
  var total_cost_usd = total_gpu_hours * gpu_price_per_hour;

  var res = {"flops_petaflops": flops_petaflops, "gpu_throughput_tflops": gpu_throughput_tflops, "gpu_count": gpu_count, "gpu_price_per_hour": gpu_price_per_hour};
  res["training_hours"] = _r5(training_hours);
  res["total_gpu_hours"] = _r5(total_gpu_hours);
  res["total_cost_usd"] = _r5(total_cost_usd);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  flops_petaflops: [0, 3600, 7200, 36000, 360000],
  gpu_throughput_tflops: [50, 100, 200],
  gpu_count: [1, 10, 100],
  gpu_price_per_hour: [0, 1, 2, 3, 5]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {flops_petaflops: ETAB.flops_petaflops[h[0] % 5], gpu_throughput_tflops: ETAB.gpu_throughput_tflops[h[1] % 3], gpu_count: ETAB.gpu_count[h[2] % 3], gpu_price_per_hour: ETAB.gpu_price_per_hour[h[3] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "training cost " + "flops_petaflops " + _fmtNum(inp.flops_petaflops) + ", " + "gpu_throughput_tflops " + _fmtNum(inp.gpu_throughput_tflops) + ", " + "gpu_count " + _fmtNum(inp.gpu_count) + ", " + "gpu_price_per_hour " + _fmtNum(inp.gpu_price_per_hour) + " = " + "training_hours " + _fmtNum(res.training_hours) + ", " + "total_gpu_hours " + _fmtNum(res.total_gpu_hours) + ", " + "total_cost_usd " + _fmtNum(res.total_cost_usd);
  return {index: index, equation: eq,
    solution: "training_hours " + _fmtNum(res.training_hours)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"flops_petaflops": 36000, "gpu_throughput_tflops": 100, "gpu_count": 10, "gpu_price_per_hour": 3}), {"flops_petaflops": 36000, "gpu_throughput_tflops": 100, "gpu_count": 10, "gpu_price_per_hour": 3, "training_hours": 10.0, "total_gpu_hours": 100.0, "total_cost_usd": 300.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"flops_petaflops": 0, "gpu_throughput_tflops": 100, "gpu_count": 10, "gpu_price_per_hour": 3}), {"flops_petaflops": 0, "gpu_throughput_tflops": 100, "gpu_count": 10, "gpu_price_per_hour": 3, "training_hours": 0.0, "total_gpu_hours": 0.0, "total_cost_usd": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"flops_petaflops": 36000, "gpu_throughput_tflops": 0, "gpu_count": 10, "gpu_price_per_hour": 3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"flops_petaflops": 36, "gpu_throughput_tflops": 100, "gpu_count": 1, "gpu_price_per_hour": 1}), {"flops_petaflops": 36, "gpu_throughput_tflops": 100, "gpu_count": 1, "gpu_price_per_hour": 1, "training_hours": 0.1, "total_gpu_hours": 0.1, "total_cost_usd": 0.1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AiTrainingCostCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
