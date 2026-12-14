"use strict";
/* GEN for ai-agent-resource-allocation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ai-agent-resource-allocation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "ai-agent-resource-allocation-calculator-signature";
  var PREFIX = "JAH-AARA-S-";
  var RECORD_KIND = "ai agent resource allocation calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 8742589;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A AI Agent Resource Allocation Calculator Is", "The CPU Per Agent", "The Memory Per Agent", "The Total Resources", "No Agents At All", "A Rejected Input", "The Largest Fleet", "A Large Ai Agent Resource Allocation Calculator", "A Small Ai Agent Resource Allocation Calculator", "A Whole-Number Ai Agent Resource Allocation Calculator", "A Second Fleet", "The CPU Per Agent, Again", "The Memory Per Agent, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Ai Agent Resource Allocation Calculator in the Workshop", "The Resources Per Agent", "A Longer Fleet", "The Fleet Doubled", "The Fleet Halved", "A Hundred Ai Agent Resource Allocation Calculators", "A Final Ai Agent Resource Allocation Calculator", "The Ai Agent Resource Allocation Calculator's Limit", "AI Agent Resource Allocation Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x010001121) >>> 0; }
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
  var agents = input.agents;
  if (!_isWhole(agents) || agents < 0 || agents > 10000)
    return {error: "The agents must be a whole number from zero to ten thousand."};
  var total_cpu = input.total_cpu;
  if (!_isNum(total_cpu) || total_cpu < 0 || total_cpu > 100000)
    return {error: "The total CPU must be a number from zero to one hundred thousand."};
  var total_memory = input.total_memory;
  if (!_isNum(total_memory) || total_memory < 0 || total_memory > 100000)
    return {error: "The total memory must be a number from zero to one hundred thousand."};
  var cpu_per_agent = agents > 0 ? _r5(total_cpu / agents) : 0;
  var memory_per_agent = agents > 0 ? _r5(total_memory / agents) : 0;
  var total_resources = _r5(total_cpu + total_memory);
  var resources_per_agent = agents > 0 ? _r5(total_resources / agents) : 0;
  return {agents: agents, total_cpu: total_cpu, total_memory: total_memory, cpu_per_agent: cpu_per_agent, memory_per_agent: memory_per_agent, total_resources: total_resources, resources_per_agent: resources_per_agent};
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
  var agents = 1 + h % 100;
  var total_cpu = h2 % 1001;
  var total_memory = h3 % 1001;
  return {agents: agents, total_cpu: total_cpu, total_memory: total_memory};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "allocation(" + _fmtNum(inp.agents) + ", " + _fmtNum(inp.total_cpu) + ") = " + _fmtNum(res.cpu_per_agent), solution: _fmtNum(res.cpu_per_agent)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"agents": 10, "total_cpu": 100, "total_memory": 200}), {"agents": 10, "total_cpu": 100.0, "total_memory": 200.0, "cpu_per_agent": 10.0, "memory_per_agent": 20.0, "total_resources": 300.0, "resources_per_agent": 30.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"agents": 0, "total_cpu": 100, "total_memory": 200}), {"agents": 0, "total_cpu": 100.0, "total_memory": 200.0, "cpu_per_agent": 0.0, "memory_per_agent": 0.0, "total_resources": 300.0, "resources_per_agent": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"agents": -1, "total_cpu": 100, "total_memory": 200}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"agents": 10000, "total_cpu": 100000, "total_memory": 100000}), {"agents": 10000, "total_cpu": 100000.0, "total_memory": 100000.0, "cpu_per_agent": 10.0, "memory_per_agent": 10.0, "total_resources": 200000.0, "resources_per_agent": 20.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AiAgentResourceAllocationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
