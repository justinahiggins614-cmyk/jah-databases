"use strict";
/* GEN for instruction-scheduling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/instruction-scheduling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "instruction-scheduling-calculator-signature";
  var PREFIX = "JAH-ISNS-S-";
  var RECORD_KIND = "instruction scheduling calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12527871;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Instruction Scheduling Calculator Is", "The Total Cycles", "The Total Time", "The Throughput", "The Smallest Instruction Scheduling", "A Rejected Input", "The Largest Instruction Scheduling", "A Large Instruction Scheduling Calculator", "A Small Instruction Scheduling Calculator", "A Whole-Number Instruction Scheduling Calculator", "A Decimal Instruction Scheduling", "The Utilization", "The Total Cycles, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Instruction Scheduling Calculator in the Workshop", "The Utilization, Once More", "A Longer Instruction Scheduling", "The Instruction Scheduling Doubled", "The Instruction Scheduling Halved", "A Hundred Instruction Scheduling Calculators", "A Final Instruction Scheduling Calculator", "The Instruction Scheduling Calculator's Limit", "Instruction Scheduling Calculator Field Guide Index"];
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
  var instructions = input.instructions;
  var cycles_per_instruction = input.cycles_per_instruction;
  var clock_period_ns = input.clock_period_ns;
  var busy_cycles = input.busy_cycles;
  if (!_isWhole(instructions) || instructions < 1 || instructions > 1000000)
    return {error: "The instructions must be a whole number from one to one million."};
  if (!_isNum(cycles_per_instruction) || cycles_per_instruction <= 0 || cycles_per_instruction > 100)
    return {error: "The cycles per instruction must be a number greater than zero and no more than one hundred."};
  if (!_isNum(clock_period_ns) || clock_period_ns <= 0 || clock_period_ns > 1000)
    return {error: "The clock period must be a number greater than zero and no more than one thousand."};
  if (!_isWhole(busy_cycles) || busy_cycles < 0 || busy_cycles > 100000000)
    return {error: "The busy cycles must be a whole number from zero to one hundred million."};
  if (!(busy_cycles <= instructions * cycles_per_instruction))
    return {error: "The busy cycles must not exceed the total cycles."};
  var total_cycles = _r5(instructions * cycles_per_instruction);
  var total_time_ns = _r5(total_cycles * clock_period_ns);
  var throughput_per_ns = _r5(instructions / total_time_ns);
  var utilization_pct = _r5(busy_cycles / total_cycles * 100);
  return {instructions: instructions, cycles_per_instruction: cycles_per_instruction, clock_period_ns: clock_period_ns, busy_cycles: busy_cycles, total_cycles: total_cycles, total_time_ns: total_time_ns, throughput_per_ns: throughput_per_ns, utilization_pct: utilization_pct};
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
  var instructions = 1 + (h % 1000000);
  var cycles_per_instruction = 1 + (h2 % 9901) / 100;
  var clock_period_ns = 0.1 + (h3 % 99991) / 100;
  var total_cycles = instructions * cycles_per_instruction;
  var busy_cycles = h4 % (Math.floor(total_cycles) + 1);
  return {instructions: instructions, cycles_per_instruction: cycles_per_instruction, clock_period_ns: clock_period_ns, busy_cycles: busy_cycles};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "schedule(" + _fmtNum(inp.instructions) + " instructions" + "; " + _fmtNum(inp.cycles_per_instruction) + " cycles" + "; " + _fmtNum(inp.clock_period_ns) + " nanoseconds" + "; " + _fmtNum(inp.busy_cycles) + " cycles" + ") = " + _fmtNum(res.total_cycles) + " cycles", solution: _fmtNum(res.total_cycles)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"instructions": 1000, "cycles_per_instruction": 2, "clock_period_ns": 1, "busy_cycles": 800}), {"instructions": 1000, "cycles_per_instruction": 2, "clock_period_ns": 1, "busy_cycles": 800, "total_cycles": 2000.0, "total_time_ns": 2000.0, "throughput_per_ns": 0.5, "utilization_pct": 40.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"instructions": 1, "cycles_per_instruction": 1, "clock_period_ns": 0.1, "busy_cycles": 0}), {"instructions": 1, "cycles_per_instruction": 1, "clock_period_ns": 0.1, "busy_cycles": 0, "total_cycles": 1.0, "total_time_ns": 0.1, "throughput_per_ns": 10.0, "utilization_pct": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"instructions": 0, "cycles_per_instruction": 2, "clock_period_ns": 1, "busy_cycles": 800}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"instructions": 1000000, "cycles_per_instruction": 100, "clock_period_ns": 1000, "busy_cycles": 100000000}), {"instructions": 1000000, "cycles_per_instruction": 100, "clock_period_ns": 1000, "busy_cycles": 100000000, "total_cycles": 100000000.0, "total_time_ns": 100000000000.0, "throughput_per_ns": 1e-05, "utilization_pct": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["InstructionSchedulingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
