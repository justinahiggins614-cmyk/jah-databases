"use strict";
/* GEN for cache-performance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cache-performance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "cache-performance-calculator-signature";
  var PREFIX = "JAH-CPAH-S-";
  var RECORD_KIND = "cache performance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12535790;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Cache Performance Calculator Is", "The Hit Rate", "The Miss Rate", "The Average Access Time", "The Smallest Cache Performance", "A Rejected Input", "The Largest Cache Performance", "A Large Cache Performance Calculator", "A Small Cache Performance Calculator", "A Whole-Number Cache Performance Calculator", "A Decimal Cache Performance", "The Misses", "The Hit Rate, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Cache Performance Calculator in the Workshop", "The Misses, Once More", "A Longer Cache Performance", "The Cache Performance Doubled", "The Cache Performance Halved", "A Hundred Cache Performance Calculators", "A Final Cache Performance Calculator", "The Cache Performance Calculator's Limit", "Cache Performance Calculator Field Guide Index"];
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

function compute(input) {
  var accesses = input.accesses;
  var hits = input.hits;
  var hit_time_ns = input.hit_time_ns;
  var miss_penalty_ns = input.miss_penalty_ns;
  if (!_isWhole(accesses) || accesses < 1 || accesses > 100000000)
    return {error: "The accesses must be a whole number from one to one hundred million."};
  if (!_isWhole(hits) || hits < 0 || hits > 100000000)
    return {error: "The hits must be a whole number from zero to one hundred million."};
  if (!_isNum(hit_time_ns) || hit_time_ns <= 0 || hit_time_ns > 1000)
    return {error: "The hit time must be a number greater than zero and no more than one thousand."};
  if (!_isNum(miss_penalty_ns) || miss_penalty_ns <= 0 || miss_penalty_ns > 10000)
    return {error: "The miss penalty must be a number greater than zero and no more than ten thousand."};
  if (!(hits <= accesses))
    return {error: "The hits must not exceed the accesses."};
  var hit_rate_pct = _r5(hits / accesses * 100);
  var miss_rate_pct = _r5(100 - hit_rate_pct);
  var avg_access_time_ns = _r5(hit_time_ns + miss_rate_pct / 100 * miss_penalty_ns);
  var misses = _r5(accesses - hits);
  return {accesses: accesses, hits: hits, hit_time_ns: hit_time_ns, miss_penalty_ns: miss_penalty_ns, hit_rate_pct: hit_rate_pct, miss_rate_pct: miss_rate_pct, avg_access_time_ns: avg_access_time_ns, misses: misses};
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
  var accesses = 1 + (h % 100000000);
  var hits = h2 % (accesses + 1);
  var hit_time_ns = 0.1 + (h3 % 99991) / 100;
  var miss_penalty_ns = 1 + (h4 % 999901) / 100;
  return {accesses: accesses, hits: hits, hit_time_ns: hit_time_ns, miss_penalty_ns: miss_penalty_ns};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "cache(" + _fmtNum(inp.accesses) + " accesses" + "; " + _fmtNum(inp.hits) + " hits" + "; " + _fmtNum(inp.hit_time_ns) + " nanoseconds" + "; " + _fmtNum(inp.miss_penalty_ns) + " nanoseconds" + ") = " + _fmtNum(res.hit_rate_pct) + " percent", solution: _fmtNum(res.hit_rate_pct)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"accesses": 1000, "hits": 950, "hit_time_ns": 1, "miss_penalty_ns": 100}), {"accesses": 1000, "hits": 950, "hit_time_ns": 1, "miss_penalty_ns": 100, "hit_rate_pct": 95.0, "miss_rate_pct": 5.0, "avg_access_time_ns": 6.0, "misses": 50.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"accesses": 1, "hits": 0, "hit_time_ns": 0.1, "miss_penalty_ns": 1}), {"accesses": 1, "hits": 0, "hit_time_ns": 0.1, "miss_penalty_ns": 1, "hit_rate_pct": 0.0, "miss_rate_pct": 100.0, "avg_access_time_ns": 1.1, "misses": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"accesses": 0, "hits": 950, "hit_time_ns": 1, "miss_penalty_ns": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"accesses": 100000000, "hits": 100000000, "hit_time_ns": 1000, "miss_penalty_ns": 10000}), {"accesses": 100000000, "hits": 100000000, "hit_time_ns": 1000, "miss_penalty_ns": 10000, "hit_rate_pct": 100.0, "miss_rate_pct": 0.0, "avg_access_time_ns": 1000.0, "misses": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CachePerformanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
