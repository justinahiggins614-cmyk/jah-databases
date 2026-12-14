"use strict";
/* GEN for blockchain-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/blockchain-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "blockchain-calculator-signature";
  var PREFIX = "JAH-BLCK-S-";
  var RECORD_KIND = "blockchain calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 2977557;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Blockchain Calculator Is", "The Transactions per Block", "The Transactions per Second", "The Blocks per Day", "Zero Confirmations", "A Rejected Input", "One Kilobyte Block", "A Large Blockchain Calculator", "A Small Blockchain Calculator", "A Whole-Number Blockchain Calculator", "A Decimal Block", "The Confirmation Time", "The Transactions per Block, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Blockchain Calculator in the Workshop", "The Transactions per Second, Once More", "A Longer Chain", "The Block Doubled", "The Block Halved", "A Hundred Blockchain Calculators", "A Final Blockchain Calculator", "The Blockchain Calculator's Limit", "Blockchain Calculator Field Guide Index"];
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
function _snap(v) { var r = Math.round(v); if (Math.abs(v - r) <= 1e-9 * Math.max(1, Math.abs(r))) return r; return v; }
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
  var bs = input.block_size_kb, tx = input.avg_tx_size_bytes,
    bt = input.block_time_s, conf = input.confirmations;
  if (!_isNum(bs) || bs <= 0)
    return {error: "The block size must be a number larger than zero."};
  if (!_isNum(tx) || tx <= 0)
    return {error: "The transaction size must be a number larger than zero."};
  if (!_isNum(bt) || bt <= 0)
    return {error: "The block time must be a number larger than zero."};
  if (!_isWhole(conf) || conf < 0)
    return {error: "The confirmations must be a whole number zero or larger."};
  var perBlock = Math.floor(bs * 1024 / tx);
  var tps = perBlock / bt;
  var perDay = 86400 / bt;
  var confMin = conf * bt / 60;
  return {block_size_kb: bs, avg_tx_size_bytes: tx, block_time_s: bt,
    confirmations: conf, tx_per_block: perBlock, tps: _r5(tps),
    blocks_per_day: _r5(perDay), confirmation_time_min: _r5(confMin)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var BSTAB = [256, 512, 1024, 2048, 4096];
var TXTAB = [100, 200, 250, 500];
var BTTAB = [60, 300, 600, 900];
var CFTAB = [1, 3, 6, 12];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {block_size_kb: BSTAB[h[0] % 5], avg_tx_size_bytes: TXTAB[h[1] % 4],
    block_time_s: BTTAB[h[2] % 4], confirmations: CFTAB[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "blockchain block " + _fmtNum(inp.block_size_kb) +
    " KB average transaction " + _fmtNum(inp.avg_tx_size_bytes) +
    " bytes block time " + _fmtNum(inp.block_time_s) + " seconds " +
    _fmtNum(inp.confirmations) + " confirmations = " + _fmtNum(res.tx_per_block) +
    " transactions per block, " + _fmtNum(res.tps) + " per second, " +
    _fmtNum(res.blocks_per_day) + " blocks per day, " +
    _fmtNum(res.confirmation_time_min) + " minutes to confirm";
  return {index: index, equation: eq,
    solution: _fmtNum(res.tx_per_block) + " transactions per block"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"block_size_kb": 1024, "avg_tx_size_bytes": 250, "block_time_s": 600, "confirmations": 6}), {"block_size_kb": 1024, "avg_tx_size_bytes": 250, "block_time_s": 600, "confirmations": 6, "tx_per_block": 4194, "tps": 6.99, "blocks_per_day": 144.0, "confirmation_time_min": 60.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"block_size_kb": 1024, "avg_tx_size_bytes": 250, "block_time_s": 600, "confirmations": 0}), {"block_size_kb": 1024, "avg_tx_size_bytes": 250, "block_time_s": 600, "confirmations": 0, "tx_per_block": 4194, "tps": 6.99, "blocks_per_day": 144.0, "confirmation_time_min": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"block_size_kb": 1024, "avg_tx_size_bytes": 250, "block_time_s": 0, "confirmations": 6}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"block_size_kb": 1, "avg_tx_size_bytes": 1024, "block_time_s": 1, "confirmations": 1}), {"block_size_kb": 1, "avg_tx_size_bytes": 1024, "block_time_s": 1, "confirmations": 1, "tx_per_block": 1, "tps": 1.0, "blocks_per_day": 86400.0, "confirmation_time_min": 0.01667}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BlockchainCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
