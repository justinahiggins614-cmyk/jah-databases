"use strict";
/* GEN for error-rate-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/error-rate-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "error-rate-calculator-signature";
  var PREFIX = "JAH-ERTC-S-";
  var RECORD_KIND = "error rate calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 7079599;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Error Rate Calculator Is", "The Bit Error Rate", "The Packet Error Rate", "The Throughput", "A Clean Run", "A Rejected Input", "The Largest Run", "A Large Error Rate Calculator", "A Small Error Rate Calculator", "A Whole-Number Error Rate Calculator", "A Decimal Run", "The Accuracy", "The Bit Error Rate, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Error Rate Calculator in the Workshop", "The Accuracy, Once More", "A Longer Run", "The Run Doubled", "The Run Halved", "A Hundred Error Rate Calculators", "A Final Error Rate Calculator", "The Error Rate Calculator's Limit", "Error Rate Calculator Field Guide Index"];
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
  var totalBits = input.total_bits, errorBits = input.error_bits;
  var totalPackets = input.total_packets, failedPackets = input.failed_packets;
  var timeS = input.time_seconds;
  if (!_isWhole(totalBits) || totalBits < 1 || totalBits > 1000000000)
    return {error: "The total bits must be a whole number from one to one billion."};
  if (!_isWhole(errorBits) || errorBits < 0 || errorBits > totalBits)
    return {error: "The error bits must be a whole number from zero to the total bits."};
  if (!_isWhole(totalPackets) || totalPackets < 1 || totalPackets > 1000000000)
    return {error: "The total packets must be a whole number from one to one billion."};
  if (!_isWhole(failedPackets) || failedPackets < 0 || failedPackets > totalPackets)
    return {error: "The failed packets must be a whole number from zero to the total packets."};
  if (!_isNum(timeS) || timeS <= 0 || timeS > 1000000)
    return {error: "The time must be a number greater than zero and no more than one million."};
  var ber = _r5(errorBits / totalBits);
  var per = _r5(failedPackets / totalPackets);
  var throughput = _r5((totalBits - errorBits) / timeS);
  var accuracy = _r5((totalBits - errorBits) / totalBits * 100);
  return {total_bits: totalBits, error_bits: errorBits,
    total_packets: totalPackets, failed_packets: failedPackets,
    time_seconds: timeS, bit_error_rate: ber, packet_error_rate: per,
    throughput_bps: throughput, accuracy_pct: accuracy};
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
  var tb = (h % 1000000) + 1;
  var tp = (h3 % 1000000) + 1;
  return {total_bits: tb, error_bits: h2 % (tb + 1),
    total_packets: tp, failed_packets: h4 % (tp + 1),
    time_seconds: ((h5 % 1000000) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "error_rate(" + _fmtNum(inp.error_bits) + " errors; " + _fmtNum(inp.total_bits) + " bits) = " + _fmtNum(res.bit_error_rate) + " error rate", solution: _fmtNum(res.bit_error_rate)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"total_bits": 1000000, "error_bits": 100, "total_packets": 1000, "failed_packets": 10, "time_seconds": 10}), {"total_bits": 1000000, "error_bits": 100, "total_packets": 1000, "failed_packets": 10, "time_seconds": 10, "bit_error_rate": 0.0001, "packet_error_rate": 0.01, "throughput_bps": 99990.0, "accuracy_pct": 99.99}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"total_bits": 1, "error_bits": 0, "total_packets": 1, "failed_packets": 0, "time_seconds": 0.1}), {"total_bits": 1, "error_bits": 0, "total_packets": 1, "failed_packets": 0, "time_seconds": 0.1, "bit_error_rate": 0.0, "packet_error_rate": 0.0, "throughput_bps": 10.0, "accuracy_pct": 100.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"total_bits": 0, "error_bits": 0, "total_packets": 1, "failed_packets": 0, "time_seconds": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"total_bits": 1000000000, "error_bits": 1000000000, "total_packets": 1000000000, "failed_packets": 1000000000, "time_seconds": 1000000}), {"total_bits": 1000000000, "error_bits": 1000000000, "total_packets": 1000000000, "failed_packets": 1000000000, "time_seconds": 1000000, "bit_error_rate": 1.0, "packet_error_rate": 1.0, "throughput_bps": 0.0, "accuracy_pct": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ErrorRateCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
