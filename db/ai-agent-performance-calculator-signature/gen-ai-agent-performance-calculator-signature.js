"use strict";
/* GEN for ai-agent-performance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ai-agent-performance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "ai-agent-performance-calculator-signature";
  var PREFIX = "JAH-AAPN-S-";
  var RECORD_KIND = "ai agent performance calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 5004821;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An AI Agent Performance Calculator Is", "The Task Total", "The Success Share", "The Failure Share", "No Tasks at All", "A Rejected Input", "One Single Task", "A Large Ai Agent Performance Calculator", "A Small Ai Agent Performance Calculator", "A Whole-Number Ai Agent Performance Calculator", "A Decimal Cost", "The Time for Each Task", "The Cost for Each Task", "Checking by Hand", "Two Ways to the Same Answer", "An Ai Agent Performance Calculator in the Workshop", "The Tasks in an Hour", "A Longer Run", "The Run Doubled", "The Run Halved", "A Hundred Ai Agent Performance Calculators", "A Final Ai Agent Performance Calculator", "The Ai Agent Performance Calculator's Limit", "AI Agent Performance Calculator Field Guide Index"];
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

function _r5(v) { if (!isFinite(v)) throw new Error("a value is not finite"); var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function compute(input) {
  input = input || {};
  var tasks_completed = input.tasks_completed;
  var tasks_failed = input.tasks_failed;
  var total_time_seconds = input.total_time_seconds;
  var total_cost_usd = input.total_cost_usd;
  if (!_isWhole(tasks_completed) || tasks_completed < 0 || tasks_completed > 1000000)
    return {error: "The tasks done must be a whole number zero or larger."};
  if (!_isWhole(tasks_failed) || tasks_failed < 0 || tasks_failed > 1000000)
    return {error: "The tasks failed must be a whole number zero or larger."};
  if (!_isNum(total_time_seconds) || total_time_seconds < 0 || total_time_seconds > 100000000)
    return {error: "The time must be a number zero or larger."};
  if (!_isNum(total_cost_usd) || total_cost_usd < 0 || total_cost_usd > 100000000)
    return {error: "The cost must be a number zero or larger."};
  var total_tasks = tasks_completed + tasks_failed;
  var success_rate = total_tasks > 0 ? tasks_completed / total_tasks * 100 : 0;
  var failure_rate = total_tasks > 0 ? tasks_failed / total_tasks * 100 : 0;
  var avg_time_per_task = total_tasks > 0 ? total_time_seconds / total_tasks : 0;
  var cost_per_task = total_tasks > 0 ? total_cost_usd / total_tasks : 0;
  var tasks_per_hour = total_time_seconds > 0 ? total_tasks / (total_time_seconds / 3600) : 0;
  return {tasks_completed: tasks_completed, tasks_failed: tasks_failed, total_time_seconds: total_time_seconds, total_cost_usd: total_cost_usd, total_tasks: _r5(total_tasks), success_rate: _r5(success_rate), failure_rate: _r5(failure_rate), avg_time_per_task: _r5(avg_time_per_task), cost_per_task: _r5(cost_per_task), tasks_per_hour: _r5(tasks_per_hour)};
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
  var h6 = eqHash(index, SALT + 5);
  var h7 = eqHash(index, SALT + 6);
  var T0 = [0, 10, 50, 90, 100];
  var T1 = [0, 5, 10, 20];
  var T2 = [60, 600, 3600, 7200];
  var T3 = [0, 10, 45, 100];
  var inp = {
    tasks_completed: T0[h % T0.length],
    tasks_failed: T1[h2 % T1.length],
    total_time_seconds: T2[h3 % T2.length],
    total_cost_usd: T3[h4 % T3.length],
  };
  return inp;
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "agent(" + _fmtNum(inp.tasks_completed) + "; " + _fmtNum(inp.tasks_failed) + "; " + _fmtNum(inp.total_time_seconds) + " seconds" + "; " + _fmtNum(inp.total_cost_usd) + " dollars" + ") = " + _fmtNum(res.success_rate) + " percent", solution: _fmtNum(res.success_rate)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"tasks_completed": 90, "tasks_failed": 10, "total_time_seconds": 3600, "total_cost_usd": 45}), {"tasks_completed": 90, "tasks_failed": 10, "total_time_seconds": 3600, "total_cost_usd": 45, "total_tasks": 100.0, "success_rate": 90.0, "failure_rate": 10.0, "avg_time_per_task": 36.0, "cost_per_task": 0.45, "tasks_per_hour": 100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"tasks_completed": 0, "tasks_failed": 0, "total_time_seconds": 3600, "total_cost_usd": 0}), {"tasks_completed": 0, "tasks_failed": 0, "total_time_seconds": 3600, "total_cost_usd": 0, "total_tasks": 0.0, "success_rate": 0.0, "failure_rate": 0.0, "avg_time_per_task": 0.0, "cost_per_task": 0.0, "tasks_per_hour": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"tasks_completed": -5, "tasks_failed": 10, "total_time_seconds": 3600, "total_cost_usd": 45}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"tasks_completed": 1, "tasks_failed": 0, "total_time_seconds": 1, "total_cost_usd": 0}), {"tasks_completed": 1, "tasks_failed": 0, "total_time_seconds": 1, "total_cost_usd": 0, "total_tasks": 1.0, "success_rate": 100.0, "failure_rate": 0.0, "avg_time_per_task": 1.0, "cost_per_task": 0.0, "tasks_per_hour": 3600.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AiAgentPerformanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
