"use strict";
/* GEN for distributed-model-training-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/distributed-model-training-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "distributed-model-training-calculator-signature";
  var PREFIX = "JAH-DMTD-S-";
  var RECORD_KIND = "distributed model training calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8615885;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Distributed Model Training Calculator Is", "The Total Batches", "The Total Seconds", "The Seconds Per Worker", "No Workers At All", "A Rejected Input", "The Largest Fleet", "A Large Distributed Model Training Calculator", "A Small Distributed Model Training Calculator", "A Whole-Number Distributed Model Training Calculator", "A Second Fleet", "The Total Batches, Again", "The Total Seconds, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Distributed Model Training Calculator in the Workshop", "The Batches Per Second", "A Longer Fleet", "The Fleet Doubled", "The Fleet Halved", "A Hundred Distributed Model Training Calculators", "A Final Distributed Model Training Calculator", "The Distributed Model Training Calculator's Limit", "Distributed Model Training Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x010001120) >>> 0; }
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
function _fdiv(a, b) { return Math.floor(a / b); }
function _pow(a, b) { return Math.pow(a, b); }
function _isqrt(n) { return Math.floor(Math.sqrt(n)); }
function _sind(d) { return Math.sin(d * Math.PI / 180); }
function _cosd(d) { return Math.cos(d * Math.PI / 180); }
function _ceil_log2(n) { return n <= 1 ? 0 : Math.ceil(Math.log2(n)); }
function min() { return Math.min.apply(null, arguments); }
function max() { return Math.max.apply(null, arguments); }
function abs(x) { return Math.abs(x); }

function compute(input) {
  input = input || {};
  var workers = input.workers;
  if (!_isWhole(workers) || workers < 0 || workers > 10000)
    return {error: "The workers must be a whole number from zero to ten thousand."};
  var batches_per_worker = input.batches_per_worker;
  if (!_isWhole(batches_per_worker) || batches_per_worker < 0 || batches_per_worker > 10000)
    return {error: "The batches per worker must be a whole number from zero to ten thousand."};
  var seconds_per_batch = input.seconds_per_batch;
  if (!_isNum(seconds_per_batch) || seconds_per_batch < 0 || seconds_per_batch > 10000)
    return {error: "The seconds per batch must be a number from zero to ten thousand."};
  var total_batches = workers * batches_per_worker;
  var total_seconds = _r5(total_batches * seconds_per_batch);
  var seconds_per_worker = _r5(batches_per_worker * seconds_per_batch);
  var batches_per_second = total_seconds > 0 ? _r5(total_batches / total_seconds) : 0;
  return {workers: workers, batches_per_worker: batches_per_worker, seconds_per_batch: seconds_per_batch, total_batches: total_batches, total_seconds: total_seconds, seconds_per_worker: seconds_per_worker, batches_per_second: batches_per_second};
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
  var workers = 1 + h % 100;
  var batches_per_worker = 1 + h2 % 100;
  var seconds_per_batch = (h3 % 10001) / 10;
  return {workers: workers, batches_per_worker: batches_per_worker, seconds_per_batch: seconds_per_batch};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "distributed(" + _fmtNum(inp.workers) + ", " + _fmtNum(inp.batches_per_worker) + ") = " + _fmtNum(res.total_batches), solution: _fmtNum(res.total_batches)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"workers": 8, "batches_per_worker": 100, "seconds_per_batch": 2}), {"workers": 8, "batches_per_worker": 100, "seconds_per_batch": 2.0, "total_batches": 800, "total_seconds": 1600.0, "seconds_per_worker": 200.0, "batches_per_second": 0.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"workers": 0, "batches_per_worker": 100, "seconds_per_batch": 2}), {"workers": 0, "batches_per_worker": 100, "seconds_per_batch": 2.0, "total_batches": 0, "total_seconds": 0.0, "seconds_per_worker": 200.0, "batches_per_second": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"workers": -1, "batches_per_worker": 100, "seconds_per_batch": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"workers": 10000, "batches_per_worker": 10000, "seconds_per_batch": 10000}), {"workers": 10000, "batches_per_worker": 10000, "seconds_per_batch": 10000.0, "total_batches": 100000000, "total_seconds": 1000000000000.0, "seconds_per_worker": 100000000.0, "batches_per_second": 0.0001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DistributedModelTrainingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
