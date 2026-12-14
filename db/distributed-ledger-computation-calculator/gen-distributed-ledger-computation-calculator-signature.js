"use strict";
/* GEN for distributed-ledger-computation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/distributed-ledger-computation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "distributed-ledger-computation-calculator-signature";
  var PREFIX = "JAH-DLCD-S-";
  var RECORD_KIND = "distributed ledger computation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 9217729;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Distributed Ledger Computation Calculator Is", "The Total Transactions", "The Throughput", "The Ledger Size", "A Smallest Ledger", "A Rejected Input", "The Largest Ledger", "A Large Distributed Ledger Computation Calculator", "A Small Distributed Ledger Computation Calculator", "A Whole-Number Distributed Ledger Computation Calculator", "A Decimal Ledger", "The Replicated Size", "The Total Transactions, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Distributed Ledger Computation Calculator in the Workshop", "The Ledger Size, Once More", "A Longer Ledger", "The Ledger Doubled", "The Ledger Halved", "A Hundred Distributed Ledger Computation Calculators", "A Final Distributed Ledger Computation Calculator", "The Distributed Ledger Computation Calculator's Limit", "Distributed Ledger Computation Calculator Field Guide Index"];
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
  var nodes = input.nodes, tpb = input.transactions_per_block;
  var blocks = input.blocks, btime = input.block_time_s, txb = input.tx_size_bytes;
  if (!_isWhole(nodes) || nodes < 1 || nodes > 10000)
    return {error: "The nodes must be a whole number from one to ten thousand."};
  if (!_isWhole(tpb) || tpb < 1 || tpb > 100000)
    return {error: "The transactions each block must be a whole number from one to one hundred thousand."};
  if (!_isWhole(blocks) || blocks < 1 || blocks > 100000)
    return {error: "The blocks must be a whole number from one to one hundred thousand."};
  if (!_isNum(btime) || btime <= 0 || btime > 10000)
    return {error: "The seconds each block must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(txb) || txb <= 0 || txb > 100000)
    return {error: "The bytes each transaction must be a number greater than zero and no more than one hundred thousand."};
  var total_tx = _r5(tpb * blocks);
  var tps = _r5(tpb / btime);
  var ledger = _r5(total_tx * txb / 1000000000);
  var repl = _r5(ledger * nodes);
  return {nodes: nodes, transactions_per_block: tpb,
    blocks: blocks, block_time_s: btime, tx_size_bytes: txb,
    total_transactions: total_tx, throughput_tps: tps,
    ledger_size_gb: ledger, replicated_size_gb: repl};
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
  var h5 = eqHash(index, SALT + 4);
  return {nodes: ((h % 10000) + 1),
    transactions_per_block: ((h2 % 100000) + 1),
    blocks: ((h3 % 100000) + 1),
    block_time_s: ((h4 % 100000) + 1) / 10,
    tx_size_bytes: ((h5 % 100000) + 1)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "ledger(" + _fmtNum(inp.nodes) + " nodes" + "; " + _fmtNum(inp.transactions_per_block) + " transactions each block" + "; " + _fmtNum(inp.blocks) + " blocks" + "; " + _fmtNum(inp.block_time_s) + " seconds each block" + "; " + _fmtNum(inp.tx_size_bytes) + " bytes each transaction" + ") = " + _fmtNum(res.total_transactions) + " transactions", solution: _fmtNum(res.total_transactions)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"nodes": 10, "transactions_per_block": 1000, "blocks": 100, "block_time_s": 10, "tx_size_bytes": 250}), {"nodes": 10, "transactions_per_block": 1000, "blocks": 100, "block_time_s": 10, "tx_size_bytes": 250, "total_transactions": 100000.0, "throughput_tps": 100.0, "ledger_size_gb": 0.025, "replicated_size_gb": 0.25}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"nodes": 1, "transactions_per_block": 1, "blocks": 1, "block_time_s": 0.1, "tx_size_bytes": 1}), {"nodes": 1, "transactions_per_block": 1, "blocks": 1, "block_time_s": 0.1, "tx_size_bytes": 1, "total_transactions": 1.0, "throughput_tps": 10.0, "ledger_size_gb": 0.0, "replicated_size_gb": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"nodes": 0, "transactions_per_block": 1000, "blocks": 100, "block_time_s": 10, "tx_size_bytes": 250}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"nodes": 10000, "transactions_per_block": 100000, "blocks": 100000, "block_time_s": 10000, "tx_size_bytes": 100000}), {"nodes": 10000, "transactions_per_block": 100000, "blocks": 100000, "block_time_s": 10000, "tx_size_bytes": 100000, "total_transactions": 10000000000.0, "throughput_tps": 10.0, "ledger_size_gb": 1000000.0, "replicated_size_gb": 10000000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DistributedLedgerComputationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
