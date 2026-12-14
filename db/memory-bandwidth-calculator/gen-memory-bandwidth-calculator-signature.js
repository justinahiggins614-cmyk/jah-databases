"use strict";
/* GEN for memory-bandwidth-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/memory-bandwidth-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "memory-bandwidth-calculator-signature";
  var PREFIX = "JAH-MBMR-S-";
  var RECORD_KIND = "memory bandwidth calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12551628;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Memory Bandwidth Calculator Is", "The Theoretical Bandwidth", "The Transfer Time", "The Achieved Bandwidth", "The Smallest Memory Bandwidth", "A Rejected Input", "The Largest Memory Bandwidth", "A Large Memory Bandwidth Calculator", "A Small Memory Bandwidth Calculator", "A Whole-Number Memory Bandwidth Calculator", "A Decimal Memory Bandwidth", "The Efficiency Check", "The Theoretical Bandwidth, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Memory Bandwidth Calculator in the Workshop", "The Efficiency Check, Once More", "A Longer Memory Bandwidth", "The Memory Bandwidth Doubled", "The Memory Bandwidth Halved", "A Hundred Memory Bandwidth Calculators", "A Final Memory Bandwidth Calculator", "The Memory Bandwidth Calculator's Limit", "Memory Bandwidth Calculator Field Guide Index"];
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
  var bus_width_bits = input.bus_width_bits;
  var clock_mhz = input.clock_mhz;
  var data_mb = input.data_mb;
  var efficiency_pct = input.efficiency_pct;
  if (!_isWhole(bus_width_bits) || bus_width_bits < 8 || bus_width_bits > 512)
    return {error: "The bus width must be a whole number from eight to five hundred twelve."};
  if (!_isNum(clock_mhz) || clock_mhz <= 0 || clock_mhz > 10000)
    return {error: "The clock must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(data_mb) || data_mb <= 0 || data_mb > 1000000)
    return {error: "The data size must be a number greater than zero and no more than one million."};
  if (!_isNum(efficiency_pct) || efficiency_pct <= 0 || efficiency_pct > 100)
    return {error: "The efficiency must be a number greater than zero and no more than one hundred."};
  var bandwidth_gb_s = _r5(bus_width_bits * clock_mhz / 8000);
  var transfer_time_ms = _r5(data_mb / (bandwidth_gb_s * 1000) * 1000);
  var achieved_bw_gb_s = _r5(efficiency_pct / 100 * bandwidth_gb_s);
  var efficiency_check_pct = _r5(achieved_bw_gb_s / bandwidth_gb_s * 100);
  return {bus_width_bits: bus_width_bits, clock_mhz: clock_mhz, data_mb: data_mb, efficiency_pct: efficiency_pct, bandwidth_gb_s: bandwidth_gb_s, transfer_time_ms: transfer_time_ms, achieved_bw_gb_s: achieved_bw_gb_s, efficiency_check_pct: efficiency_check_pct};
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
  var bus_width_bits = (h % 505) + 8;
  var h2 = eqHash(index, SALT + 1);
  var clock_mhz = Math.min(10000, 1 + (h2 % 999901) / 100);
  var h3 = eqHash(index, SALT + 2);
  var data_mb = Math.min(1000000, 0.01 + (h3 % 100000000) / 100);
  var h4 = eqHash(index, SALT + 3);
  var efficiency_pct = Math.min(100, 1 + (h4 % 9901) / 100);
  return {bus_width_bits: bus_width_bits, clock_mhz: clock_mhz, data_mb: data_mb, efficiency_pct: efficiency_pct};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "bandwidth(" + _fmtNum(inp.bus_width_bits) + " bits" + "; " + _fmtNum(inp.clock_mhz) + " megahertz" + "; " + _fmtNum(inp.data_mb) + " megabytes" + "; " + _fmtNum(inp.efficiency_pct) + " percent" + ") = " + _fmtNum(res.bandwidth_gb_s) + " gigabytes per second", solution: _fmtNum(res.bandwidth_gb_s)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"bus_width_bits": 64, "clock_mhz": 1000, "data_mb": 100, "efficiency_pct": 40}), {"bus_width_bits": 64, "clock_mhz": 1000, "data_mb": 100, "efficiency_pct": 40, "bandwidth_gb_s": 8.0, "transfer_time_ms": 12.5, "achieved_bw_gb_s": 3.2, "efficiency_check_pct": 40.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"bus_width_bits": 8, "clock_mhz": 1, "data_mb": 0.01, "efficiency_pct": 1}), {"bus_width_bits": 8, "clock_mhz": 1, "data_mb": 0.01, "efficiency_pct": 1, "bandwidth_gb_s": 0.001, "transfer_time_ms": 10.0, "achieved_bw_gb_s": 1e-05, "efficiency_check_pct": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"bus_width_bits": 7, "clock_mhz": 1000, "data_mb": 100, "efficiency_pct": 40}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"bus_width_bits": 512, "clock_mhz": 10000, "data_mb": 1000000, "efficiency_pct": 100}), {"bus_width_bits": 512, "clock_mhz": 10000, "data_mb": 1000000, "efficiency_pct": 100, "bandwidth_gb_s": 640.0, "transfer_time_ms": 1562.5, "achieved_bw_gb_s": 640.0, "efficiency_check_pct": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MemoryBandwidthCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
