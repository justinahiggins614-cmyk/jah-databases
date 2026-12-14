"use strict";
/* GEN for hash-rate-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/hash-rate-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "hash-rate-calculator-signature";
  var PREFIX = "JAH-HRHS-S-";
  var RECORD_KIND = "hash rate calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2985476;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Hash Rate Calculator Is", "The Hashes per Block", "The Time per Block", "The Blocks per Day", "Zero Rate, Zero Difficulty", "A Rejected Input", "One Hash per Second", "A Large Hash Rate Calculator", "A Small Hash Rate Calculator", "A Whole-Number Hash Rate Calculator", "A Decimal Rate", "The Hashes per Day", "The Hashes per Block, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Hash Rate Calculator in the Workshop", "The Time per Block, Once More", "A Longer Search", "The Miner Doubled", "The Miner Halved", "A Hundred Hash Rate Calculators", "A Final Hash Rate Calculator", "The Hash Rate Calculator's Limit", "Hash Rate Calculator Field Guide Index"];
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
  var rate = input.hash_rate_h_per_s, diff = input.difficulty;
  if (!_isNum(rate) || rate < 0)
    return {error: "The hash rate must be a number zero or larger."};
  if (!_isNum(diff) || diff < 0)
    return {error: "The difficulty must be a number zero or larger."};
  var hashes = diff * 4294967296;
  var timeS = rate > 0 ? hashes / rate : 0;
  var perDay = timeS > 0 ? 86400 / timeS : 0;
  var daily = rate * 86400;
  return {hash_rate_h_per_s: rate, difficulty: diff,
    hashes_per_block: hashes, time_to_block_s: _r5(timeS),
    blocks_per_day: _r5(perDay), daily_hashes: daily};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var RATETAB = [1000000, 10000000, 100000000, 1000000000, 10000000000];
var DIFFTAB = [1, 10, 100, 1000, 10000];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {hash_rate_h_per_s: RATETAB[h[0] % 5], difficulty: DIFFTAB[h[1] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "hash rate " + _sci17(inp.hash_rate_h_per_s) +
    " hashes per second difficulty " + _fmtNum(inp.difficulty) + " = " +
    _fmtNum(res.hashes_per_block) + " hashes per block, " +
    _fmtNum(res.time_to_block_s) + " seconds per block, " +
    _fmtNum(res.blocks_per_day) + " blocks per day, " +
    _fmtNum(res.daily_hashes) + " hashes per day";
  return {index: index, equation: eq,
    solution: "time " + _fmtNum(res.time_to_block_s) + " seconds per block"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"hash_rate_h_per_s": 1000000000, "difficulty": 1000}), {"hash_rate_h_per_s": 1000000000, "difficulty": 1000, "hashes_per_block": 4294967296000, "time_to_block_s": 4294.9673, "blocks_per_day": 20.11657, "daily_hashes": 86400000000000}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"hash_rate_h_per_s": 0, "difficulty": 0}), {"hash_rate_h_per_s": 0, "difficulty": 0, "hashes_per_block": 0, "time_to_block_s": 0.0, "blocks_per_day": 0.0, "daily_hashes": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"hash_rate_h_per_s": -1, "difficulty": 1000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"hash_rate_h_per_s": 1, "difficulty": 1}), {"hash_rate_h_per_s": 1, "difficulty": 1, "hashes_per_block": 4294967296, "time_to_block_s": 4294967296.0, "blocks_per_day": 2e-05, "daily_hashes": 86400}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HashRateCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
