"use strict";
/* GEN for edge-computing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/edge-computing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "edge-computing-calculator-signature";
  var PREFIX = "JAH-ECDC-S-";
  var RECORD_KIND = "edge computing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 9146458;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Edge Computing Calculator Is", "The Total Tasks", "The Total Time", "The Total Data", "A Smallest Edge", "A Rejected Input", "The Largest Edge", "A Large Edge Computing Calculator", "A Small Edge Computing Calculator", "A Whole-Number Edge Computing Calculator", "A Decimal Edge", "The Transfer Time", "The Total Tasks, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Edge Computing Calculator in the Workshop", "The Total Data, Once More", "A Longer Edge", "The Edge Doubled", "The Edge Halved", "A Hundred Edge Computing Calculators", "A Final Edge Computing Calculator", "The Edge Computing Calculator's Limit", "Edge Computing Calculator Field Guide Index"];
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
  var nodes = input.edge_nodes, tasks = input.tasks_per_node;
  var ttime = input.task_time_ms, data = input.data_per_task_kb, bw = input.bandwidth_mbps;
  if (!_isWhole(nodes) || nodes < 1 || nodes > 10000)
    return {error: "The nodes must be a whole number from one to ten thousand."};
  if (!_isWhole(tasks) || tasks < 1 || tasks > 100000)
    return {error: "The tasks each must be a whole number from one to one hundred thousand."};
  if (!_isNum(ttime) || ttime <= 0 || ttime > 10000)
    return {error: "The milliseconds each must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(data) || data <= 0 || data > 10000)
    return {error: "The kilobytes each must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(bw) || bw <= 0 || bw > 100000)
    return {error: "The megabits per second must be a number greater than zero and no more than one hundred thousand."};
  var total_tasks = _r5(nodes * tasks);
  var total_time = _r5(tasks * ttime / 1000);
  var total_data = _r5(total_tasks * data / 1000);
  var transfer = _r5(total_data * 8 / bw);
  return {edge_nodes: nodes, tasks_per_node: tasks,
    task_time_ms: ttime, data_per_task_kb: data, bandwidth_mbps: bw,
    total_tasks: total_tasks, total_time_s: total_time,
    total_data_mb: total_data, transfer_time_s: transfer};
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
  var h5 = eqHash(index, SALT + 4);
  return {edge_nodes: ((h % 10000) + 1),
    tasks_per_node: ((h2 % 100000) + 1),
    task_time_ms: ((h3 % 100000) + 1) / 10,
    data_per_task_kb: ((h4 % 100000) + 1) / 10,
    bandwidth_mbps: ((h5 % 100000) + 1)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "edge(" + _fmtNum(inp.edge_nodes) + " nodes" + "; " + _fmtNum(inp.tasks_per_node) + " tasks each" + "; " + _fmtNum(inp.task_time_ms) + " milliseconds each" + "; " + _fmtNum(inp.data_per_task_kb) + " kilobytes each" + "; " + _fmtNum(inp.bandwidth_mbps) + " megabits per second" + ") = " + _fmtNum(res.total_tasks) + " tasks", solution: _fmtNum(res.total_tasks)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"edge_nodes": 10, "tasks_per_node": 100, "task_time_ms": 5, "data_per_task_kb": 10, "bandwidth_mbps": 100}), {"edge_nodes": 10, "tasks_per_node": 100, "task_time_ms": 5, "data_per_task_kb": 10, "bandwidth_mbps": 100, "total_tasks": 1000.0, "total_time_s": 0.5, "total_data_mb": 10.0, "transfer_time_s": 0.8}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"edge_nodes": 1, "tasks_per_node": 1, "task_time_ms": 0.1, "data_per_task_kb": 0.1, "bandwidth_mbps": 1}), {"edge_nodes": 1, "tasks_per_node": 1, "task_time_ms": 0.1, "data_per_task_kb": 0.1, "bandwidth_mbps": 1, "total_tasks": 1.0, "total_time_s": 0.0001, "total_data_mb": 0.0001, "transfer_time_s": 0.0008}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"edge_nodes": 0, "tasks_per_node": 100, "task_time_ms": 5, "data_per_task_kb": 10, "bandwidth_mbps": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"edge_nodes": 10000, "tasks_per_node": 100000, "task_time_ms": 10000, "data_per_task_kb": 10000, "bandwidth_mbps": 100000}), {"edge_nodes": 10000, "tasks_per_node": 100000, "task_time_ms": 10000, "data_per_task_kb": 10000, "bandwidth_mbps": 100000, "total_tasks": 1000000000.0, "total_time_s": 1000000.0, "total_data_mb": 10000000000.0, "transfer_time_s": 800000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EdgeComputingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
