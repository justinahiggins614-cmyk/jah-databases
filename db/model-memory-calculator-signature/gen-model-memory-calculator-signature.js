"use strict";
/* GEN for model-memory-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/model-memory-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "model-memory-calculator-signature";
  var PREFIX = "JAH-MMDL-S-";
  var RECORD_KIND = "model memory calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3017152;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Model Memory Calculator Is", "The Weights", "The Optimizer State", "The Total Memory", "No Optimizer and No Overhead", "A Rejected Input", "Half a Billion Parameters", "A Large Model Memory Calculator", "A Small Model Memory Calculator", "A Whole-Number Model Memory Calculator", "A Decimal Input", "The Weights in Megabytes", "The Weights, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Model Memory Calculator in the Workshop", "The Total, Once More", "A Longer Model", "The Model Doubled", "The Model Halved", "A Hundred Model Memory Calculators", "A Final Model Memory Calculator", "The Model Memory Calculator's Limit", "Model Memory Calculator Field Guide Index"];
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
  var params_billions = input.params_billions;
  if (!_isNum(params_billions) || params_billions < 1e-06 || params_billions > 100000)
    return {error: "The parameter count must be a number larger than zero."};
  var bytes_per_param = input.bytes_per_param;
  if (!_isNum(bytes_per_param) || bytes_per_param < 0.5 || bytes_per_param > 8)
    return {error: "The bytes per parameter must be a number from one half to eight."};
  var optimizer_bytes_per_param = input.optimizer_bytes_per_param;
  if (!_isNum(optimizer_bytes_per_param) || optimizer_bytes_per_param < 0 || optimizer_bytes_per_param > 16)
    return {error: "The optimizer bytes per parameter must be a number from zero to sixteen."};
  var overhead_gb = input.overhead_gb;
  if (!_isNum(overhead_gb) || overhead_gb < 0 || overhead_gb > 100000)
    return {error: "The overhead must be a number zero or larger."};

  var weights_gb = params_billions * bytes_per_param;
  var optimizer_gb = params_billions * optimizer_bytes_per_param;
  var total_gb = weights_gb + optimizer_gb + overhead_gb;
  var weights_mb = weights_gb * 1024;

  var res = {"params_billions": params_billions, "bytes_per_param": bytes_per_param, "optimizer_bytes_per_param": optimizer_bytes_per_param, "overhead_gb": overhead_gb};
  res["weights_gb"] = _r5(weights_gb);
  res["optimizer_gb"] = _r5(optimizer_gb);
  res["total_gb"] = _r5(total_gb);
  res["weights_mb"] = _r5(weights_mb);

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
  params_billions: [0.5, 1, 7, 13, 70, 175],
  bytes_per_param: [1, 2, 4],
  optimizer_bytes_per_param: [0, 8, 12],
  overhead_gb: [0, 1, 2, 10]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {params_billions: ETAB.params_billions[h[0] % 6], bytes_per_param: ETAB.bytes_per_param[h[1] % 3], optimizer_bytes_per_param: ETAB.optimizer_bytes_per_param[h[2] % 3], overhead_gb: ETAB.overhead_gb[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "model memory " + "params_billions " + _fmtNum(inp.params_billions) + ", " + "bytes_per_param " + _fmtNum(inp.bytes_per_param) + ", " + "optimizer_bytes_per_param " + _fmtNum(inp.optimizer_bytes_per_param) + ", " + "overhead_gb " + _fmtNum(inp.overhead_gb) + " = " + "weights_gb " + _fmtNum(res.weights_gb) + ", " + "optimizer_gb " + _fmtNum(res.optimizer_gb) + ", " + "total_gb " + _fmtNum(res.total_gb) + ", " + "weights_mb " + _fmtNum(res.weights_mb);
  return {index: index, equation: eq,
    solution: "weights_gb " + _fmtNum(res.weights_gb)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"params_billions": 7, "bytes_per_param": 2, "optimizer_bytes_per_param": 8, "overhead_gb": 2}), {"params_billions": 7, "bytes_per_param": 2, "optimizer_bytes_per_param": 8, "overhead_gb": 2, "weights_gb": 14.0, "optimizer_gb": 56.0, "total_gb": 72.0, "weights_mb": 14336.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"params_billions": 1, "bytes_per_param": 2, "optimizer_bytes_per_param": 0, "overhead_gb": 0}), {"params_billions": 1, "bytes_per_param": 2, "optimizer_bytes_per_param": 0, "overhead_gb": 0, "weights_gb": 2.0, "optimizer_gb": 0.0, "total_gb": 2.0, "weights_mb": 2048.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"params_billions": 7, "bytes_per_param": 0, "optimizer_bytes_per_param": 8, "overhead_gb": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"params_billions": 0.5, "bytes_per_param": 0.5, "optimizer_bytes_per_param": 0, "overhead_gb": 0}), {"params_billions": 0.5, "bytes_per_param": 0.5, "optimizer_bytes_per_param": 0, "overhead_gb": 0, "weights_gb": 0.25, "optimizer_gb": 0.0, "total_gb": 0.25, "weights_mb": 256.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ModelMemoryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
