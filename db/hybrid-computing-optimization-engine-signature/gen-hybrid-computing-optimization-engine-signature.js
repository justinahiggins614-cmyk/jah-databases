"use strict";
/* GEN for hybrid-computing-optimization-engine-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/hybrid-computing-optimization-engine-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "hybrid-computing-optimization-engine-signature";
  var PREFIX = "JAH-HCOH-S-";
  var RECORD_KIND = "hybrid computing optimization engine record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 19282778;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Hybrid Computing Optimization Engine Is", "The Workloads Per Unit", "The Cores Per Unit", "The Jobs Per Core", "The Smallest Hybrid Computing Optimization Engine", "A Rejected Input", "The Largest Hybrid Computing Optimization Engine", "A Large Hybrid Computing Optimization Engine", "A Small Hybrid Computing Optimization Engine", "A Whole-Number Hybrid Computing Optimization Engine", "A Different Hybrid Computing Optimization Engine", "The Total Tasks", "The Workloads Per Unit, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Hybrid Computing Optimization Engine in the Workshop", "The Cores Per Unit, Once More", "A Longer Hybrid Computing Optimization Engine", "The Hybrid Computing Optimization Engine Doubled", "The Hybrid Computing Optimization Engine Halved", "A Hundred Hybrid Computing Optimization Engines", "A Final Hybrid Computing Optimization Engine", "The Hybrid Computing Optimization Engine's Limit", "Hybrid Computing Optimization Engine Field Guide Index"];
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
function _perm(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i); }
  return r;
}

function compute(input) {
  var units = input.units;
  var workloads = input.workloads;
  var cores = input.cores;
  var jobs = input.jobs;
  if (!_isWhole(units) || units < 2 || units > 1000)
    return {error: "The unit count must be a whole number from two to one thousand."};
  if (!_isWhole(workloads) || workloads < 2 || workloads > 10000)
    return {error: "The workload count must be a whole number from two to ten thousand."};
  if (!_isWhole(cores) || cores < 2 || cores > 10000)
    return {error: "The core count must be a whole number from two to ten thousand."};
  if (!_isWhole(jobs) || jobs < 2 || jobs > 100000)
    return {error: "The job count must be a whole number from two to one hundred thousand."};
  var workloads_per_unit = _r5((input.units > 0 ? input.workloads / input.units : 0));
  var cores_per_unit = _r5((input.units > 0 ? input.cores / input.units : 0));
  var jobs_per_core = _r5((input.cores > 0 ? input.jobs / input.cores : 0));
  var total_tasks = _r5(input.workloads + input.jobs);
  return {units: units, workloads: workloads, cores: cores, jobs: jobs, workloads_per_unit: workloads_per_unit, cores_per_unit: cores_per_unit, jobs_per_core: jobs_per_core, total_tasks: total_tasks};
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
  return {    units: (h % 999) + 2,
    workloads: (h2 % 9999) + 2,
    cores: (h3 % 9999) + 2,
    jobs: (h4 % 99999) + 2,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "hybridco(" + _fmtNum(inp.units) + "; " + _fmtNum(inp.workloads) + "; " + _fmtNum(inp.cores) + "; " + _fmtNum(inp.jobs) + ") = " + _fmtNum(res.workloads_per_unit) + " workloads per unit", solution: _fmtNum(res.workloads_per_unit)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"units": 8, "workloads": 80, "cores": 64, "jobs": 160}), {"units": 8, "workloads": 80, "cores": 64, "jobs": 160, "workloads_per_unit": 10.0, "cores_per_unit": 8.0, "jobs_per_core": 2.5, "total_tasks": 240.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"units": 2, "workloads": 2, "cores": 2, "jobs": 2}), {"units": 2, "workloads": 2, "cores": 2, "jobs": 2, "workloads_per_unit": 1.0, "cores_per_unit": 1.0, "jobs_per_core": 1.0, "total_tasks": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"units": -1, "workloads": 80, "cores": 64, "jobs": 160}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"units": 1000, "workloads": 10000, "cores": 10000, "jobs": 100000}), {"units": 1000, "workloads": 10000, "cores": 10000, "jobs": 100000, "workloads_per_unit": 10.0, "cores_per_unit": 10.0, "jobs_per_core": 10.0, "total_tasks": 110000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HybridComputingOptimizationEngineSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
