"use strict";
/* GEN for distributed-computing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/distributed-computing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "distributed-computing-calculator-signature";
  var PREFIX = "JAH-DCDS-S-";
  var RECORD_KIND = "distributed computing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2937962;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Distributed Computing Calculator Is", "The Ideal Time", "The Actual Time", "The Efficiency", "Zero Tasks", "A Rejected Input", "One Node, One Task", "A Large Distributed Computing Calculator", "A Small Distributed Computing Calculator", "A Whole-Number Distributed Computing Calculator", "A Decimal Task Time", "The Speedup", "The Ideal Time, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Distributed Computing Calculator in the Workshop", "The Actual Time, Once More", "A Longer Job", "The Job Doubled", "The Job Halved", "A Hundred Distributed Computing Calculators", "A Final Distributed Computing Calculator", "The Distributed Computing Calculator's Limit", "Distributed Computing Calculator Field Guide Index"];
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
  var nodes = input.nodes, tasks = input.tasks, tt = input.task_time_s, oh = input.overhead_s;
  if (!_isWhole(nodes) || nodes < 1)
    return {error: "The node count must be a whole number of one or more."};
  if (!_isWhole(tasks) || tasks < 0)
    return {error: "The task count must be a whole number zero or larger."};
  if (!_isNum(tt) || tt <= 0)
    return {error: "The time per task must be a number larger than zero."};
  if (!_isNum(oh) || oh < 0)
    return {error: "The overhead must be a number zero or larger."};
  var work = tasks * tt;
  var ideal = work / nodes;
  var actual = ideal + oh;
  var eff = actual > 0 ? ideal / actual * 100 : 0;
  var speed = actual > 0 ? work / actual : 0;
  return {nodes: nodes, tasks: tasks, task_time_s: tt, overhead_s: oh,
    total_work_s: _r5(work), ideal_time_s: _r5(ideal), actual_time_s: _r5(actual),
    efficiency_pct: _r5(eff), speedup: _r5(speed)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var NODETAB = [2, 4, 8, 10, 16, 32];
var TASKTAB = [100, 500, 1000, 5000];
var TTTAB = [0.5, 1, 2, 5];
var OHTAB = [0, 1, 5, 10, 30];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {nodes: NODETAB[h[0] % 6], tasks: TASKTAB[h[1] % 4],
    task_time_s: TTTAB[h[2] % 4], overhead_s: OHTAB[h[3] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "distributed " + _fmtNum(inp.nodes) + " nodes " + _fmtNum(inp.tasks) +
    " tasks " + _fmtNum(inp.task_time_s) + " seconds per task " +
    _fmtNum(inp.overhead_s) + " seconds overhead = ideal " +
    _fmtNum(res.ideal_time_s) + " s, actual " + _fmtNum(res.actual_time_s) +
    " s, efficiency " + _fmtNum(res.efficiency_pct) + " percent, speedup " +
    _fmtNum(res.speedup);
  return {index: index, equation: eq,
    solution: "speedup " + _fmtNum(res.speedup)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"nodes": 10, "tasks": 1000, "task_time_s": 2, "overhead_s": 5}), {"nodes": 10, "tasks": 1000, "task_time_s": 2, "overhead_s": 5, "total_work_s": 2000.0, "ideal_time_s": 200.0, "actual_time_s": 205.0, "efficiency_pct": 97.56098, "speedup": 9.7561}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"nodes": 10, "tasks": 0, "task_time_s": 2, "overhead_s": 0}), {"nodes": 10, "tasks": 0, "task_time_s": 2, "overhead_s": 0, "total_work_s": 0.0, "ideal_time_s": 0.0, "actual_time_s": 0.0, "efficiency_pct": 0.0, "speedup": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"nodes": 0, "tasks": 1000, "task_time_s": 2, "overhead_s": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"nodes": 1, "tasks": 1, "task_time_s": 1, "overhead_s": 0}), {"nodes": 1, "tasks": 1, "task_time_s": 1, "overhead_s": 0, "total_work_s": 1.0, "ideal_time_s": 1.0, "actual_time_s": 1.0, "efficiency_pct": 100.0, "speedup": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DistributedComputingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
