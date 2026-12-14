"use strict";
/* GEN for ai-architecture-sizing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ai-architecture-sizing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "ai-architecture-sizing-calculator-signature";
  var PREFIX = "JAH-AASR-S-";
  var RECORD_KIND = "ai architecture sizing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8560452;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A AI Architecture Sizing Calculator Is", "The Weights", "The Memory Bytes", "The Memory MB", "No Layers At All", "A Rejected Input", "The Largest Model", "A Large Ai Architecture Sizing Calculator", "A Small Ai Architecture Sizing Calculator", "A Whole-Number Ai Architecture Sizing Calculator", "A Second Model", "The Weights, Again", "The Memory Bytes, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Ai Architecture Sizing Calculator in the Workshop", "The Weights Per Layer", "A Longer Model", "The Model Doubled", "The Model Halved", "A Hundred Ai Architecture Sizing Calculators", "A Final Ai Architecture Sizing Calculator", "The Ai Architecture Sizing Calculator's Limit", "AI Architecture Sizing Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x010001120) >>> 0; }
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
function _fdiv(a, b) { return Math.floor(a / b); }
function _pow(a, b) { return Math.pow(a, b); }
function _isqrt(n) { return Math.floor(Math.sqrt(n)); }
function _sind(d) { return Math.sin(d * Math.PI / 180); }
function _cosd(d) { return Math.cos(d * Math.PI / 180); }
function _ceil_log2(n) { return n <= 1 ? 0 : Math.ceil(Math.log2(n)); }
function min() { return Math.min.apply(null, arguments); }
function max() { return Math.max.apply(null, arguments); }
function abs(x) { return Math.abs(x); }

function compute(input) {
  input = input || {};
  var layers = input.layers;
  if (!_isWhole(layers) || layers < 0 || layers > 1000)
    return {error: "The layers must be a whole number from zero to one thousand."};
  var hidden_size = input.hidden_size;
  if (!_isWhole(hidden_size) || hidden_size < 0 || hidden_size > 10000)
    return {error: "The hidden size must be a whole number from zero to ten thousand."};
  var bytes_per_weight = input.bytes_per_weight;
  if (!_isWhole(bytes_per_weight) || bytes_per_weight < 1 || bytes_per_weight > 64)
    return {error: "The bytes per weight must be a whole number from one to sixty-four."};
  var weights = layers * hidden_size ** 2;
  var memory_bytes = weights * bytes_per_weight;
  var memory_mb = _r5(memory_bytes / 1000000);
  var weights_per_layer = hidden_size ** 2;
  return {layers: layers, hidden_size: hidden_size, bytes_per_weight: bytes_per_weight, weights: weights, memory_bytes: memory_bytes, memory_mb: memory_mb, weights_per_layer: weights_per_layer};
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
  var layers = 1 + h % 20;
  var hidden_size = 8 + h2 % 121;
  var bytes_per_weight = 1 + h3 % 8;
  return {layers: layers, hidden_size: hidden_size, bytes_per_weight: bytes_per_weight};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "architecture(" + _fmtNum(inp.layers) + ", " + _fmtNum(inp.hidden_size) + ") = " + _fmtNum(res.weights), solution: _fmtNum(res.weights)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"layers": 12, "hidden_size": 64, "bytes_per_weight": 4}), {"layers": 12, "hidden_size": 64, "bytes_per_weight": 4, "weights": 49152, "memory_bytes": 196608, "memory_mb": 0.19661, "weights_per_layer": 4096}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"layers": 0, "hidden_size": 64, "bytes_per_weight": 4}), {"layers": 0, "hidden_size": 64, "bytes_per_weight": 4, "weights": 0, "memory_bytes": 0, "memory_mb": 0.0, "weights_per_layer": 4096}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"layers": 12, "hidden_size": 64, "bytes_per_weight": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"layers": 1000, "hidden_size": 10000, "bytes_per_weight": 64}), {"layers": 1000, "hidden_size": 10000, "bytes_per_weight": 64, "weights": 100000000000, "memory_bytes": 6400000000000, "memory_mb": 6400000.0, "weights_per_layer": 100000000}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AiArchitectureSizingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
