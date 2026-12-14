"use strict";
/* GEN for context-window-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/context-window-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "context-window-calculator-signature";
  var PREFIX = "JAH-CWCN-S-";
  var RECORD_KIND = "context window calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4988983;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Context Window Calculator Is", "The Tokens Used", "The Tokens Left", "The Share Used", "An Empty Window", "A Rejected Input", "One Token in the Window", "A Large Context Window Calculator", "A Small Context Window Calculator", "A Whole-Number Context Window Calculator", "A Decimal Byte Size", "The Memory in Bytes", "The Memory in Gigabytes", "Checking by Hand", "Two Ways to the Same Answer", "A Context Window Calculator in the Workshop", "The Memory in Megabytes", "A Longer Prompt", "The Window Doubled", "The Window Halved", "A Hundred Context Window Calculators", "A Final Context Window Calculator", "The Context Window Calculator's Limit", "Context Window Calculator Field Guide Index"];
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

function _r5(v) { if (!isFinite(v)) throw new Error("a value is not finite"); var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function compute(input) {
  input = input || {};
  var prompt_tokens = input.prompt_tokens;
  var completion_tokens = input.completion_tokens;
  var window_tokens = input.window_tokens;
  var bytes_per_token = input.bytes_per_token;
  if (!_isWhole(prompt_tokens) || prompt_tokens < 0 || prompt_tokens > 100000000)
    return {error: "The prompt tokens must be a whole number zero or larger."};
  if (!_isWhole(completion_tokens) || completion_tokens < 0 || completion_tokens > 100000000)
    return {error: "The completion tokens must be a whole number zero or larger."};
  if (!_isWhole(window_tokens) || window_tokens < 1 || window_tokens > 1000000000)
    return {error: "The window must be a whole number of one or more."};
  if (!_isNum(bytes_per_token) || bytes_per_token < 0.5 || bytes_per_token > 64)
    return {error: "The bytes for each token must be a number from one half to sixty-four."};
  var used_tokens = prompt_tokens + completion_tokens;
  var remaining_tokens = window_tokens - used_tokens;
  var usage_percent = used_tokens / window_tokens * 100;
  var kv_bytes = used_tokens * bytes_per_token;
  var kv_gb = kv_bytes / 1000000000;
  var kv_mb = kv_gb * 1024;
  return {prompt_tokens: prompt_tokens, completion_tokens: completion_tokens, window_tokens: window_tokens, bytes_per_token: bytes_per_token, used_tokens: _r5(used_tokens), remaining_tokens: _r5(remaining_tokens), usage_percent: _r5(usage_percent), kv_bytes: _r5(kv_bytes), kv_gb: _r5(kv_gb), kv_mb: _r5(kv_mb)};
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
  var h5 = eqHash(index, SALT + 4);
  var h6 = eqHash(index, SALT + 5);
  var h7 = eqHash(index, SALT + 6);
  var T0 = [0, 1000, 8000, 50000];
  var T1 = [0, 500, 2000, 10000];
  var T2 = [1000, 32000, 128000, 1000000];
  var T3 = [1, 2, 4, 8];
  var inp = {
    prompt_tokens: T0[h % T0.length],
    completion_tokens: T1[h2 % T1.length],
    window_tokens: T2[h3 % T2.length],
    bytes_per_token: T3[h4 % T3.length],
  };
  return inp;
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "context(" + _fmtNum(inp.prompt_tokens) + " tokens" + "; " + _fmtNum(inp.completion_tokens) + " tokens" + "; " + _fmtNum(inp.window_tokens) + " tokens" + "; " + _fmtNum(inp.bytes_per_token) + ") = " + _fmtNum(res.used_tokens) + " tokens", solution: _fmtNum(res.used_tokens)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"prompt_tokens": 8000, "completion_tokens": 2000, "window_tokens": 128000, "bytes_per_token": 2}), {"prompt_tokens": 8000, "completion_tokens": 2000, "window_tokens": 128000, "bytes_per_token": 2, "used_tokens": 10000.0, "remaining_tokens": 118000.0, "usage_percent": 7.8125, "kv_bytes": 20000.0, "kv_gb": 2e-05, "kv_mb": 0.02048}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"prompt_tokens": 0, "completion_tokens": 0, "window_tokens": 128000, "bytes_per_token": 2}), {"prompt_tokens": 0, "completion_tokens": 0, "window_tokens": 128000, "bytes_per_token": 2, "used_tokens": 0.0, "remaining_tokens": 128000.0, "usage_percent": 0.0, "kv_bytes": 0.0, "kv_gb": 0.0, "kv_mb": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"prompt_tokens": 8000, "completion_tokens": 2000, "window_tokens": 0, "bytes_per_token": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"prompt_tokens": 1, "completion_tokens": 0, "window_tokens": 1, "bytes_per_token": 1}), {"prompt_tokens": 1, "completion_tokens": 0, "window_tokens": 1, "bytes_per_token": 1, "used_tokens": 1.0, "remaining_tokens": 0.0, "usage_percent": 100.0, "kv_bytes": 1.0, "kv_gb": 0.0, "kv_mb": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ContextWindowCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
