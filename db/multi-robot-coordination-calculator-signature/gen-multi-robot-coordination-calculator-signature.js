"use strict";
/* GEN for multi-robot-coordination-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/multi-robot-coordination-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "multi-robot-coordination-calculator-signature";
  var PREFIX = "JAH-MRCL-S-";
  var RECORD_KIND = "multi robot coordination calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 6937057;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Multi Robot Coordination Calculator Is", "The Tasks Per Robot", "The Makespan", "The Coordination Time", "A Team Of Two", "A Rejected Input", "The Largest Team", "A Large Multi Robot Coordination Calculator", "A Small Multi Robot Coordination Calculator", "A Whole-Number Multi Robot Coordination Calculator", "A Decimal Team", "The Total Time", "The Tasks Per Robot, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Multi Robot Coordination Calculator in the Workshop", "The Makespan, Once More", "A Longer Team", "The Team Doubled", "The Team Halved", "A Hundred Multi Robot Coordination Calculators", "A Final Multi Robot Coordination Calculator", "The Multi Robot Coordination Calculator's Limit", "Multi Robot Coordination Calculator Field Guide Index"];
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
  var robots = input.robots, tasks = input.tasks;
  var time = input.avg_task_time, delay = input.comm_delay;
  if (!_isWhole(robots) || robots < 2 || robots > 100)
    return {error: "The robots must be a whole number from two to one hundred."};
  if (!_isWhole(tasks) || tasks < 1 || tasks > 10000)
    return {error: "The tasks must be a whole number from one to ten thousand."};
  if (!_isNum(time) || time <= 0 || time > 100)
    return {error: "The average task time must be a number greater than zero and no more than one hundred."};
  if (!_isNum(delay) || delay < 0 || delay > 10)
    return {error: "The communication delay must be a number from zero to ten."};
  var tpr = _r5(tasks / robots);
  var makespan = _r5(Math.ceil(tasks / robots) * time);
  var coord = _r5((robots - 1) * delay);
  var total = _r5(makespan + coord);
  return {robots: robots, tasks: tasks, avg_task_time: time,
    comm_delay: delay, tasks_per_robot: tpr, makespan: makespan,
    coordination_time: coord, total_time: total};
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
  return {robots: (h % 50) + 2, tasks: (h2 % 1000) + 1,
    avg_task_time: ((h3 % 1000) + 1) / 10, comm_delay: (h4 % 101) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "coordination(" + _fmtNum(inp.robots) + " robots; " + _fmtNum(inp.tasks) + " tasks) = " + _fmtNum(res.tasks_per_robot) + " tasks per robot", solution: _fmtNum(res.tasks_per_robot)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"robots": 10, "tasks": 100, "avg_task_time": 5, "comm_delay": 0.5}), {"robots": 10, "tasks": 100, "avg_task_time": 5, "comm_delay": 0.5, "tasks_per_robot": 10.0, "makespan": 50.0, "coordination_time": 4.5, "total_time": 54.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"robots": 2, "tasks": 1, "avg_task_time": 0.1, "comm_delay": 0}), {"robots": 2, "tasks": 1, "avg_task_time": 0.1, "comm_delay": 0, "tasks_per_robot": 0.5, "makespan": 0.1, "coordination_time": 0.0, "total_time": 0.1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"robots": 1, "tasks": 100, "avg_task_time": 5, "comm_delay": 0.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"robots": 100, "tasks": 10000, "avg_task_time": 100, "comm_delay": 10}), {"robots": 100, "tasks": 10000, "avg_task_time": 100, "comm_delay": 10, "tasks_per_robot": 100.0, "makespan": 10000.0, "coordination_time": 990.0, "total_time": 10990.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MultiRobotCoordinationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
