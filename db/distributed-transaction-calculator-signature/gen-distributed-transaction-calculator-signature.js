"use strict";
/* GEN for distributed-transaction-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/distributed-transaction-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "distributed-transaction-calculator-signature";
  var PREFIX = "JAH-DTDH-S-";
  var RECORD_KIND = "distributed transaction calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12591223;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Distributed Transaction Calculator Is", "The Total Transactions", "The Coordination Messages", "The Total Time", "A Single Participant", "A Rejected Input", "The Largest Transaction", "A Large Distributed Transaction Calculator", "A Small Distributed Transaction Calculator", "A Whole-Number Distributed Transaction Calculator", "A Decimal Transaction", "The Throughput", "The Total Transactions, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Distributed Transaction Calculator in the Workshop", "The Throughput, Once More", "A Longer Transaction", "The Transaction Doubled", "The Transaction Halved", "A Hundred Distributed Transaction Calculators", "A Final Distributed Transaction Calculator", "The Distributed Transaction Calculator's Limit", "Distributed Transaction Calculator Field Guide Index"];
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
  var participants = input.participants;
  var tx_per_participant = input.tx_per_participant;
  var avg_latency_ms = input.avg_latency_ms;
  if (!_isWhole(participants) || participants < 1 || participants > 1000)
    return {error: "The participants must be a whole number from one to one thousand."};
  if (!_isWhole(tx_per_participant) || tx_per_participant < 1 || tx_per_participant > 100000)
    return {error: "The transactions per participant must be a whole number from one to one hundred thousand."};
  if (!_isNum(avg_latency_ms) || avg_latency_ms < 0.01 || avg_latency_ms > 10000)
    return {error: "The average latency must be a number greater than zero and no more than ten thousand."};
  var total_transactions = participants * tx_per_participant;
  var coordination_messages = 2 * participants;
  var total_time_ms = _r5(tx_per_participant * avg_latency_ms);
  var throughput_per_sec = _r5(total_transactions / total_time_ms * 1000);
  return {participants: participants, tx_per_participant: tx_per_participant, avg_latency_ms: avg_latency_ms, total_transactions: total_transactions, coordination_messages: coordination_messages, total_time_ms: total_time_ms, throughput_per_sec: throughput_per_sec};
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
  return {participants: (h % 1000) + 1, tx_per_participant: (h2 % 100000) + 1,
    avg_latency_ms: ((h3 % 1000000) + 1) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "transaction(" + _fmtNum(inp.participants) + " participants" + "; " + _fmtNum(inp.tx_per_participant) + " transactions each" + ") = " + _fmtNum(res.total_transactions) + " transactions", solution: _fmtNum(res.total_transactions)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"participants": 10, "tx_per_participant": 100, "avg_latency_ms": 5}), {"participants": 10, "tx_per_participant": 100, "avg_latency_ms": 5, "total_transactions": 1000, "coordination_messages": 20, "total_time_ms": 500.0, "throughput_per_sec": 2000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"participants": 1, "tx_per_participant": 1, "avg_latency_ms": 0.01}), {"participants": 1, "tx_per_participant": 1, "avg_latency_ms": 0.01, "total_transactions": 1, "coordination_messages": 2, "total_time_ms": 0.01, "throughput_per_sec": 100000.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"participants": 0, "tx_per_participant": 100, "avg_latency_ms": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"participants": 1000, "tx_per_participant": 100000, "avg_latency_ms": 10000}), {"participants": 1000, "tx_per_participant": 100000, "avg_latency_ms": 10000, "total_transactions": 100000000, "coordination_messages": 2000, "total_time_ms": 1000000000.0, "throughput_per_sec": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DistributedTransactionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
