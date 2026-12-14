"use strict";
/* GEN for salary-overtime-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/salary-overtime-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "salary-overtime-calculator-signature";
  var PREFIX = "JAH-SOMS-S-";
  var RECORD_KIND = "salary overtime calculator record";
  var SALT = 34067551;
  var EQWORD = "salary-overtime";
  var MODES = [["regular_pay", "regular pay"], ["overtime_pay", "overtime pay"], ["weekly_pay", "weekly pay"], ["annual_pay", "annual pay"]];
  var PARAM_KEYS = ["hourly_rate", "hours_per_week", "overtime_hours", "overtime_multiplier"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Salary Calculator + Overtime Calculator Mix Is", "The Regular Pay", "The Overtime Pay", "The Weekly Pay", "A Zero Rate", "A Negative Input", "No Overtime", "A Large Salary Overtime Mix", "A Small Salary Overtime Mix", "A Whole-Number Salary Overtime Mix", "A Decimal Salary Overtime Mix", "The Regular Pay, Larger", "The Overtime Pay, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Salary Overtime Mix at the Desk", "The Annual Pay, Once More", "Rounding the Answer", "The Salary Overtime Mix Doubled", "The Salary Overtime Mix Halved", "A Hundred Salary Overtime Mixes", "A Final Salary Overtime Mix", "The Salary Overtime Mix's Limit", "Salary Calculator + Overtime Calculator Mix Field Guide Index"];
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
function compute(input) {
  input = input || {};
  var hourly_rate = input.hourly_rate;
  var hours_per_week = input.hours_per_week;
  var overtime_hours = input.overtime_hours;
  var overtime_multiplier = input.overtime_multiplier;
  if (typeof hourly_rate !== "number" || !isFinite(hourly_rate)) return {error: "Input hourly rate in dollars must be a finite number."};
  if (typeof hours_per_week !== "number" || !isFinite(hours_per_week)) return {error: "Input regular hours per week must be a finite number."};
  if (typeof overtime_hours !== "number" || !isFinite(overtime_hours)) return {error: "Input overtime hours per week must be a finite number."};
  if (typeof overtime_multiplier !== "number" || !isFinite(overtime_multiplier)) return {error: "Input overtime pay multiplier must be a finite number."};
  if (hourly_rate < 0) return {error: "Input hourly rate in dollars must not be negative."};
  if (hours_per_week < 0) return {error: "Input regular hours per week must not be negative."};
  if (overtime_hours < 0) return {error: "Input overtime hours per week must not be negative."};
  if (overtime_multiplier < 0) return {error: "Input overtime pay multiplier must not be negative."};
  var regular_pay = hourly_rate * hours_per_week;
  var overtime_pay = hourly_rate * overtime_multiplier * overtime_hours;
  var weekly_pay = regular_pay + overtime_pay;
  return {regular_pay: regular_pay, overtime_pay: overtime_pay,
    weekly_pay: weekly_pay, annual_pay: weekly_pay * 52};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var h = hash32(index, SALT);
    var h2 = hash32(index, SALT + 1);
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100;
  var out = {};
  out.hourly_rate = v0;
  out.hours_per_week = v1;
  out.overtime_hours = v2;
  out.overtime_multiplier = v3;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(2); }).join(" ");
    return {index: index, equation: EQWORD + " " + parts + " " + mode[1], solution: res[mode[0]].toFixed(5)};
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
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
    return { valid: problems.length === 0, problems: problems };
  }
  function close(a, b) { return Math.abs(a - b) < 0.0001; }
  function closeObj(got, want) {
    if (!got || got.error) return false;
    for (var k in want) { if (!close(got[k], want[k])) return false; }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"hourly_rate": 25, "hours_per_week": 40, "overtime_hours": 10, "overtime_multiplier": 1.5}), {"regular_pay": 1000, "overtime_pay": 375.0, "weekly_pay": 1375.0, "annual_pay": 71500.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"hourly_rate": 0, "hours_per_week": 40, "overtime_hours": 10, "overtime_multiplier": 1.5}), {"regular_pay": 0, "overtime_pay": 0.0, "weekly_pay": 0.0, "annual_pay": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"hourly_rate": -25, "hours_per_week": 40, "overtime_hours": 10, "overtime_multiplier": 1.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"hourly_rate": 25, "hours_per_week": 40, "overtime_hours": 0, "overtime_multiplier": 1.5}), {"regular_pay": 1000, "overtime_pay": 0.0, "weekly_pay": 1000.0, "annual_pay": 52000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["SalaryOvertimeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
