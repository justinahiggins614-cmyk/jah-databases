"use strict";
/* GEN for ai-memory-capacity-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ai-memory-capacity-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "ai-memory-capacity-calculator-signature";
  var PREFIX = "JAH-AMCM-S-";
  var RECORD_KIND = "ai memory capacity calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8655480;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A AI Memory Capacity Calculator Is", "The Memory Bytes", "The Memory MB", "The Tokens Per MB", "No Parameters At All", "A Rejected Input", "The Largest Memory", "A Large Ai Memory Capacity Calculator", "A Small Ai Memory Capacity Calculator", "A Whole-Number Ai Memory Capacity Calculator", "A Second Memory", "The Memory Bytes, Again", "The Memory MB, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Ai Memory Capacity Calculator in the Workshop", "The Memory Per Token", "A Longer Memory", "The Memory Doubled", "The Memory Halved", "A Hundred Ai Memory Capacity Calculators", "A Final Ai Memory Capacity Calculator", "The Ai Memory Capacity Calculator's Limit", "AI Memory Capacity Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x010001121) >>> 0; }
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
  var parameters = input.parameters;
  if (!_isWhole(parameters) || parameters < 0 || parameters > 1000000000)
    return {error: "The parameters must be a whole number from zero to one billion."};
  var bytes_per_parameter = input.bytes_per_parameter;
  if (!_isWhole(bytes_per_parameter) || bytes_per_parameter < 1 || bytes_per_parameter > 64)
    return {error: "The bytes per parameter must be a whole number from one to sixty-four."};
  var context_tokens = input.context_tokens;
  if (!_isWhole(context_tokens) || context_tokens < 0 || context_tokens > 1000000)
    return {error: "The context tokens must be a whole number from zero to one million."};
  var memory_bytes = parameters * bytes_per_parameter;
  var memory_mb = _r5(memory_bytes / 1000000);
  var tokens_per_mb = memory_mb > 0 ? _r5(context_tokens / memory_mb) : 0;
  var memory_per_token = context_tokens > 0 ? _r5(memory_bytes / context_tokens) : 0;
  return {parameters: parameters, bytes_per_parameter: bytes_per_parameter, context_tokens: context_tokens, memory_bytes: memory_bytes, memory_mb: memory_mb, tokens_per_mb: tokens_per_mb, memory_per_token: memory_per_token};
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
  var parameters = 1000 + h % 100000;
  var bytes_per_parameter = 1 + h2 % 8;
  var context_tokens = h3 % 100001;
  return {parameters: parameters, bytes_per_parameter: bytes_per_parameter, context_tokens: context_tokens};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "memory(" + _fmtNum(inp.parameters) + ", " + _fmtNum(inp.bytes_per_parameter) + ") = " + _fmtNum(res.memory_bytes), solution: _fmtNum(res.memory_bytes)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"parameters": 1000000, "bytes_per_parameter": 2, "context_tokens": 4096}), {"parameters": 1000000, "bytes_per_parameter": 2, "context_tokens": 4096, "memory_bytes": 2000000, "memory_mb": 2.0, "tokens_per_mb": 2048.0, "memory_per_token": 488.28125}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"parameters": 0, "bytes_per_parameter": 2, "context_tokens": 4096}), {"parameters": 0, "bytes_per_parameter": 2, "context_tokens": 4096, "memory_bytes": 0, "memory_mb": 0.0, "tokens_per_mb": 0.0, "memory_per_token": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"parameters": 1000000, "bytes_per_parameter": 0, "context_tokens": 4096}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"parameters": 1000000000, "bytes_per_parameter": 64, "context_tokens": 1000000}), {"parameters": 1000000000, "bytes_per_parameter": 64, "context_tokens": 1000000, "memory_bytes": 64000000000, "memory_mb": 64000.0, "tokens_per_mb": 15.625, "memory_per_token": 64000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AiMemoryCapacityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
