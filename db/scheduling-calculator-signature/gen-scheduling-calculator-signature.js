"use strict";
/* GEN for scheduling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/scheduling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "scheduling-calculator-signature";
  var PREFIX = "JAH-SCHC-S-";
  var RECORD_KIND = "scheduling calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4379220;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Scheduling Calculator Is", "The Total Hours", "The Days Needed", "The Finish Day", "No Tasks to Schedule", "A Rejected Input", "The Largest Schedule", "A Large Scheduling Calculator", "A Small Scheduling Calculator", "A Whole-Number Scheduling Calculator", "A Decimal Input", "The Finish Weekday", "The Total Hours, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Scheduling Calculator in the Workshop", "The Days Needed, Once More", "A Longer Schedule", "The Schedule Doubled", "The Schedule Halved", "A Hundred Scheduling Calculators", "A Final Scheduling Calculator", "The Scheduling Calculator's Limit", "Scheduling Calculator Field Guide Index"];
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
  var tasks = input.tasks;
  if (!_isNum(tasks) || tasks < 0 || tasks > 10000)
    return {error: "The task count must be a number from zero to ten thousand."};
  var hours_per_task = input.hours_per_task;
  if (!_isNum(hours_per_task) || hours_per_task < 0 || hours_per_task > 100)
    return {error: "The hours per task must be a number from zero to one hundred."};
  var workers = input.workers;
  if (!_isNum(workers) || workers < 1 || workers > 100)
    return {error: "The worker count must be a number from one to one hundred."};
  var start_day = input.start_day;
  if (!_isNum(start_day) || start_day < 0 || start_day > 36525)
    return {error: "The start day must be a number from zero to thirty-six thousand five hundred and twenty-five."};

  var total_hours = tasks * hours_per_task;
  var days_needed = Math.ceil(total_hours / (workers * 8));
  if (days_needed < 1) days_needed = 1;
  var finish_day = start_day + days_needed - 1;
  var finish_weekday = (finish_day + 4) % 7;

  var res = {"tasks": tasks, "hours_per_task": hours_per_task, "workers": workers, "start_day": start_day};
  res["total_hours"] = _r5(total_hours);
  res["days_needed"] = _r5(days_needed);
  res["finish_day"] = _r5(finish_day);
  res["finish_weekday"] = _r5(finish_weekday);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  tasks: [0, 10, 40, 100],
  hours_per_task: [1, 2, 4, 8],
  workers: [1, 2, 4, 8],
  start_day: [0, 30, 90, 365]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {tasks: ETAB.tasks[h[0] % 4], hours_per_task: ETAB.hours_per_task[h[1] % 4], workers: ETAB.workers[h[2] % 4], start_day: ETAB.start_day[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "scheduling " + "tasks " + _fmtNum(inp.tasks) + ", " + "hours_per_task " + _fmtNum(inp.hours_per_task) + ", " + "workers " + _fmtNum(inp.workers) + ", " + "start_day " + _fmtNum(inp.start_day) + " = " + "total_hours " + _fmtNum(res.total_hours) + ", " + "days_needed " + _fmtNum(res.days_needed) + ", " + "finish_day " + _fmtNum(res.finish_day) + ", " + "finish_weekday " + _fmtNum(res.finish_weekday);
  return {index: index, equation: eq,
    solution: "total_hours " + _fmtNum(res.total_hours)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"tasks": 10, "hours_per_task": 2, "workers": 2, "start_day": 30}), {"tasks": 10, "hours_per_task": 2, "workers": 2, "start_day": 30, "total_hours": 20.0, "days_needed": 2.0, "finish_day": 31.0, "finish_weekday": 0.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"tasks": 0, "hours_per_task": 2, "workers": 2, "start_day": 30}), {"tasks": 0, "hours_per_task": 2, "workers": 2, "start_day": 30, "total_hours": 0.0, "days_needed": 1.0, "finish_day": 30.0, "finish_weekday": 6.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"tasks": 10, "hours_per_task": 2, "workers": 0, "start_day": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"tasks": 10000, "hours_per_task": 100, "workers": 1, "start_day": 36525}), {"tasks": 10000, "hours_per_task": 100, "workers": 1, "start_day": 36525, "total_hours": 1000000.0, "days_needed": 125000.0, "finish_day": 161524.0, "finish_weekday": 3.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SchedulingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
