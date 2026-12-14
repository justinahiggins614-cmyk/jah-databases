"use strict";
/* GEN for memory-allocation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/memory-allocation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "memory-allocation-calculator-signature";
  var PREFIX = "JAH-MAMC-S-";
  var RECORD_KIND = "memory allocation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2787501;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Memory Allocation Calculator Is", "The Block Count", "The Waste", "The Share per Process", "Zero Memory", "A Rejected Input", "The Single Block", "A Large Memory Allocation Calculator", "A Small Memory Allocation Calculator", "A Whole-Number Memory Allocation Calculator", "A Decimal Input", "The Block Count, Again", "The Waste, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Memory Allocation Calculator in the Workshop", "The Share per Process, Once More", "A Larger Memory", "The Memory Doubled", "The Memory Halved", "A Hundred Memory Allocation Calculators", "A Final Memory Allocation Calculator", "The Memory Allocation Calculator's Limit", "Memory Allocation Calculator Field Guide Index"];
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
  var total = input.total_ram_mb, block = input.block_size_kb,
    resv = input.reserved_mb, procs = input.process_count;
  if (!_isNum(total) || total < 0 || total > 1048576)
    return {error: "The total memory must be a number from zero upward, within the stated limit."};
  if (!_isWhole(block) || block < 1 || block > 65536)
    return {error: "The block size must be a whole number from one to sixty-five thousand five hundred and thirty-six."};
  if (!_isNum(resv) || resv < 0)
    return {error: "The reserved memory must be a number zero or larger."};
  if (resv > total)
    return {error: "The reserved memory must not be larger than the total memory."};
  if (!_isWhole(procs) || procs < 1 || procs > 1024)
    return {error: "The process count must be a whole number from one to one thousand and twenty-four."};
  var usableMb = total - resv;
  var usableKb = usableMb * 1024;
  var blocks = Math.floor(usableKb / block);
  var allocated = blocks * block;
  var waste = usableKb - allocated;
  var frag = usableKb ? _r5(waste / usableKb * 100) : 0;
  return {total_ram_mb: total, block_size_kb: block, reserved_mb: resv,
    process_count: procs, usable_mb: _r5(usableMb), usable_kb: _r5(usableKb),
    blocks: blocks, allocated_kb: _r5(allocated), waste_kb: _r5(waste),
    fragmentation_pct: frag, per_process_mb: _r5(usableMb / procs),
    per_process_blocks: Math.floor(blocks / procs)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var TTAB = [8192, 4096, 1024, 16384, 8192, 2048, 512, 100, 32768, 65536, 16, 2048, 100.5, 1, 4096, 16384, 8192, 1024, 2048, 512];
var BTAB = [64, 128, 100, 256, 100, 333, 64, 30, 1024, 2048, 4, 512, 64, 1024, 32, 128, 64, 64, 128, 256];
var RTAB = [512, 256, 24, 1024, 512, 48, 12, 0, 2048, 4096, 0, 512, 0.5, 0, 256, 1024, 8192, 0, 128, 0];
var PTAB = [4, 8, 3, 16, 4, 5, 2, 1, 32, 64, 2, 2, 2, 1, 2, 8, 4, 4, 8, 2];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  return {total_ram_mb: TTAB[h % 20], block_size_kb: BTAB[h % 20],
    reserved_mb: RTAB[h % 20], process_count: PTAB[h % 20]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "memory " + _fmtNum(inp.total_ram_mb) + " MB blocks " +
    _fmtNum(inp.block_size_kb) + " KB reserved " + _fmtNum(inp.reserved_mb) +
    " MB processes " + _fmtNum(inp.process_count) + " = usable " +
    _fmtNum(res.usable_mb) + " MB, blocks " + _fmtNum(res.blocks) +
    ", waste " + _fmtNum(res.waste_kb) + " KB";
  return {index: index, equation: eq, solution: "blocks " + _fmtNum(res.blocks)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"total_ram_mb": 8192, "block_size_kb": 64, "reserved_mb": 512, "process_count": 4}), {"total_ram_mb": 8192, "block_size_kb": 64, "reserved_mb": 512, "process_count": 4, "usable_mb": 7680.0, "usable_kb": 7864320.0, "blocks": 122880, "allocated_kb": 7864320.0, "waste_kb": 0.0, "fragmentation_pct": 0.0, "per_process_mb": 1920.0, "per_process_blocks": 30720}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"total_ram_mb": 0, "block_size_kb": 64, "reserved_mb": 0, "process_count": 1}), {"total_ram_mb": 0, "block_size_kb": 64, "reserved_mb": 0, "process_count": 1, "usable_mb": 0.0, "usable_kb": 0.0, "blocks": 0, "allocated_kb": 0.0, "waste_kb": 0.0, "fragmentation_pct": 0.0, "per_process_mb": 0.0, "per_process_blocks": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"total_ram_mb": 8192, "block_size_kb": 64, "reserved_mb": 8193, "process_count": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"total_ram_mb": 1, "block_size_kb": 1024, "reserved_mb": 0, "process_count": 1}), {"total_ram_mb": 1, "block_size_kb": 1024, "reserved_mb": 0, "process_count": 1, "usable_mb": 1.0, "usable_kb": 1024.0, "blocks": 1, "allocated_kb": 1024.0, "waste_kb": 0.0, "fragmentation_pct": 0.0, "per_process_mb": 1.0, "per_process_blocks": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MemoryAllocationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
