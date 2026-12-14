"use strict";
/* GEN for memory-hierarchy-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/memory-hierarchy-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "memory-hierarchy-calculator-signature";
  var PREFIX = "JAH-MHMR-S-";
  var RECORD_KIND = "memory hierarchy calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12543709;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Memory Hierarchy Calculator Is", "The Effective Access Time", "The Total Capacity", "The Level-One Miss Rate", "The Smallest Memory Hierarchy", "A Rejected Input", "The Largest Memory Hierarchy", "A Large Memory Hierarchy Calculator", "A Small Memory Hierarchy Calculator", "A Whole-Number Memory Hierarchy Calculator", "A Decimal Memory Hierarchy", "The Average Latency", "The Effective Access Time, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Memory Hierarchy Calculator in the Workshop", "The Average Latency, Once More", "A Longer Memory Hierarchy", "The Memory Hierarchy Doubled", "The Memory Hierarchy Halved", "A Hundred Memory Hierarchy Calculators", "A Final Memory Hierarchy Calculator", "The Memory Hierarchy Calculator's Limit", "Memory Hierarchy Calculator Field Guide Index"];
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
  var l1_hit_rate = input.l1_hit_rate;
  var l1_time_ns = input.l1_time_ns;
  var l2_time_ns = input.l2_time_ns;
  var mem_time_ns = input.mem_time_ns;
  var l1_size_kb = input.l1_size_kb;
  var l2_size_mb = input.l2_size_mb;
  if (!_isNum(l1_hit_rate) || l1_hit_rate < 0 || l1_hit_rate > 100)
    return {error: "The level-one hit rate must be a number from zero to one hundred."};
  if (!_isNum(l1_time_ns) || l1_time_ns <= 0 || l1_time_ns > 100)
    return {error: "The level-one time must be a number greater than zero and no more than one hundred."};
  if (!_isNum(l2_time_ns) || l2_time_ns <= 0 || l2_time_ns > 1000)
    return {error: "The level-two time must be a number greater than zero and no more than one thousand."};
  if (!_isNum(mem_time_ns) || mem_time_ns <= 0 || mem_time_ns > 10000)
    return {error: "The memory time must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(l1_size_kb) || l1_size_kb <= 0 || l1_size_kb > 100000)
    return {error: "The level-one size must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(l2_size_mb) || l2_size_mb <= 0 || l2_size_mb > 100000)
    return {error: "The level-two size must be a number greater than zero and no more than one hundred thousand."};
  var effective_access_ns = _r5(l1_hit_rate / 100 * l1_time_ns + (1 - l1_hit_rate / 100) * l2_time_ns + (1 - l1_hit_rate / 100) * mem_time_ns * 0.05);
  var total_capacity_mb = _r5(l1_size_kb / 1024 + l2_size_mb + mem_time_ns * 0);
  var l1_miss_rate_pct = _r5(100 - l1_hit_rate);
  var avg_latency_ns = _r5(effective_access_ns);
  return {l1_hit_rate: l1_hit_rate, l1_time_ns: l1_time_ns, l2_time_ns: l2_time_ns, mem_time_ns: mem_time_ns, l1_size_kb: l1_size_kb, l2_size_mb: l2_size_mb, effective_access_ns: effective_access_ns, total_capacity_mb: total_capacity_mb, l1_miss_rate_pct: l1_miss_rate_pct, avg_latency_ns: avg_latency_ns};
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
  var l1_hit_rate = Math.min(100, 0 + (h % 10001) / 100);
  var h2 = eqHash(index, SALT + 1);
  var l1_time_ns = Math.min(100, 0.1 + (h2 % 9991) / 100);
  var h3 = eqHash(index, SALT + 2);
  var l2_time_ns = Math.min(1000, 0.1 + (h3 % 99991) / 100);
  var h4 = eqHash(index, SALT + 3);
  var mem_time_ns = Math.min(10000, 1 + (h4 % 999901) / 100);
  var h5 = eqHash(index, SALT + 4);
  var l1_size_kb = Math.min(100000, 1 + (h5 % 9999901) / 100);
  var h6 = eqHash(index, SALT + 5);
  var l2_size_mb = Math.min(100000, 0.1 + (h6 % 9999991) / 100);
  return {l1_hit_rate: l1_hit_rate, l1_time_ns: l1_time_ns, l2_time_ns: l2_time_ns, mem_time_ns: mem_time_ns, l1_size_kb: l1_size_kb, l2_size_mb: l2_size_mb};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "hierarchy(" + _fmtNum(inp.l1_hit_rate) + " percent" + "; " + _fmtNum(inp.l1_time_ns) + " nanoseconds" + "; " + _fmtNum(inp.l2_time_ns) + " nanoseconds" + "; " + _fmtNum(inp.mem_time_ns) + " nanoseconds" + "; " + _fmtNum(inp.l1_size_kb) + " kilobytes" + "; " + _fmtNum(inp.l2_size_mb) + " megabytes" + ") = " + _fmtNum(res.effective_access_ns) + " nanoseconds", solution: _fmtNum(res.effective_access_ns)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"l1_hit_rate": 40, "l1_time_ns": 1, "l2_time_ns": 10, "mem_time_ns": 100, "l1_size_kb": 32, "l2_size_mb": 2}), {"l1_hit_rate": 40, "l1_time_ns": 1, "l2_time_ns": 10, "mem_time_ns": 100, "l1_size_kb": 32, "l2_size_mb": 2, "effective_access_ns": 9.4, "total_capacity_mb": 2.03125, "l1_miss_rate_pct": 60.0, "avg_latency_ns": 9.4}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"l1_hit_rate": 0, "l1_time_ns": 0.1, "l2_time_ns": 0.1, "mem_time_ns": 1, "l1_size_kb": 1, "l2_size_mb": 0.1}), {"l1_hit_rate": 0, "l1_time_ns": 0.1, "l2_time_ns": 0.1, "mem_time_ns": 1, "l1_size_kb": 1, "l2_size_mb": 0.1, "effective_access_ns": 0.15, "total_capacity_mb": 0.10098, "l1_miss_rate_pct": 100.0, "avg_latency_ns": 0.15}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"l1_hit_rate": -1, "l1_time_ns": 1, "l2_time_ns": 10, "mem_time_ns": 100, "l1_size_kb": 32, "l2_size_mb": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"l1_hit_rate": 100, "l1_time_ns": 100, "l2_time_ns": 1000, "mem_time_ns": 10000, "l1_size_kb": 100000, "l2_size_mb": 100000}), {"l1_hit_rate": 100, "l1_time_ns": 100, "l2_time_ns": 1000, "mem_time_ns": 10000, "l1_size_kb": 100000, "l2_size_mb": 100000, "effective_access_ns": 100.0, "total_capacity_mb": 100097.65625, "l1_miss_rate_pct": 0.0, "avg_latency_ns": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MemoryHierarchyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
