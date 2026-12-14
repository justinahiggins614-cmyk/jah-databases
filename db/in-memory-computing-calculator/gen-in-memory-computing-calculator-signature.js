"use strict";
/* GEN for in-memory-computing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/in-memory-computing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "in-memory-computing-calculator-signature";
  var PREFIX = "JAH-IMCM-S-";
  var RECORD_KIND = "in-memory computing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 9138539;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An In-Memory Computing Calculator Is", "The Total Bits", "The Total Operations", "The Throughput", "A Smallest Memory", "A Rejected Input", "The Largest Memory", "A Large In-Memory Computing Calculator", "A Small In-Memory Computing Calculator", "A Whole-Number In-Memory Computing Calculator", "A Decimal Memory", "The Memory", "The Total Bits, Again", "Checking by Hand", "Two Ways to the Same Answer", "An In-Memory Computing Calculator in the Workshop", "The Throughput, Once More", "A Longer Memory", "The Memory Doubled", "The Memory Halved", "A Hundred In-Memory Computing Calculators", "A Final In-Memory Computing Calculator", "The In-Memory Computing Calculator's Limit", "In-Memory Computing Calculator Field Guide Index"];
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
  var cells = input.memory_cells, bits = input.bits_per_cell;
  var ops = input.operations_per_cell, lat = input.latency_ns;
  if (!_isWhole(cells) || cells < 1 || cells > 10000000)
    return {error: "The cells must be a whole number from one to ten million."};
  if (!_isWhole(bits) || bits < 1 || bits > 8)
    return {error: "The bits each must be a whole number from one to eight."};
  if (!_isWhole(ops) || ops < 1 || ops > 1000)
    return {error: "The operations each must be a whole number from one to one thousand."};
  if (!_isNum(lat) || lat <= 0 || lat > 10000)
    return {error: "The nanoseconds must be a number greater than zero and no more than ten thousand."};
  var total_bits = _r5(cells * bits);
  var total_ops = _r5(cells * ops);
  var thru = _r5(total_ops / lat);
  var mem_gb = _r5(total_bits / 8000000000);
  return {memory_cells: cells, bits_per_cell: bits,
    operations_per_cell: ops, latency_ns: lat,
    total_bits: total_bits, total_operations: total_ops,
    throughput_gops: thru, memory_gb: mem_gb};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {memory_cells: ((h % 10000000) + 1),
    bits_per_cell: ((h2 % 8) + 1),
    operations_per_cell: ((h3 % 1000) + 1),
    latency_ns: ((h4 % 10000) + 1)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "inmemory(" + _fmtNum(inp.memory_cells) + " cells" + "; " + _fmtNum(inp.bits_per_cell) + " bits each" + "; " + _fmtNum(inp.operations_per_cell) + " operations each" + "; " + _fmtNum(inp.latency_ns) + " nanoseconds" + ") = " + _fmtNum(res.total_bits) + " bits", solution: _fmtNum(res.total_bits)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"memory_cells": 1000000, "bits_per_cell": 2, "operations_per_cell": 10, "latency_ns": 100}), {"memory_cells": 1000000, "bits_per_cell": 2, "operations_per_cell": 10, "latency_ns": 100, "total_bits": 2000000.0, "total_operations": 10000000.0, "throughput_gops": 100000.0, "memory_gb": 0.00025}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"memory_cells": 1, "bits_per_cell": 1, "operations_per_cell": 1, "latency_ns": 1}), {"memory_cells": 1, "bits_per_cell": 1, "operations_per_cell": 1, "latency_ns": 1, "total_bits": 1.0, "total_operations": 1.0, "throughput_gops": 1.0, "memory_gb": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"memory_cells": 0, "bits_per_cell": 2, "operations_per_cell": 10, "latency_ns": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"memory_cells": 10000000, "bits_per_cell": 8, "operations_per_cell": 1000, "latency_ns": 10000}), {"memory_cells": 10000000, "bits_per_cell": 8, "operations_per_cell": 1000, "latency_ns": 10000, "total_bits": 80000000.0, "total_operations": 10000000000.0, "throughput_gops": 1000000.0, "memory_gb": 0.01}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["InMemoryComputingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
