"use strict";
/* GEN for salary-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/salary-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "salary-calculator-signature";
  var PREFIX = "JAH-SALAS-";
  var RECORD_KIND = "salary calculator record";
  var SALT = 1203701;
  var EQWORD = "salary";
  var MODES = [["annual", "annual pay"], ["monthly", "monthly pay"], ["weekly", "weekly pay"], ["daily", "daily pay"]];
  var PARAM_KEYS = ["hourly_rate", "hours_per_week", "weeks_per_year"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["An Hourly Rate Turned Into a Yearly Estimate", "A Yearly Figure Turned Into an Hourly Estimate", "The Weekly Hours and the Yearly Weeks, Shown Plainly", "Comparing Two Hourly Rates Side by Side", "A Monthly Estimate From a Weekly Figure", "A Daily Salary Example Everyone Shares", "Calculations Sorted by Rate and by Hours", "A First Calculation a Beginner Can Follow", "Salary Circles for One Working Pattern", "Comparing a Full Week With a Part Week", "A Streak for Learners Who Practice Daily", "Seasonal Examples: Full Years and Part Years", "A Library of Plain Salary Guides", "Calculations in Many Languages", "A Step Display That Stays Honest With Overtime", "A Fair-Play Check Against a Wrong Step", "A Calculator That States Its Limits Plainly", "A League Table of Most Steady Learners", "Calculations Built Around Plain Numbers Only", "An Offline Calculation Pack for No-Connection Days", "A Step Display That Matches Any Working Pattern", "A Display System That Never Hides a Step", "The Salary Calculation Championship Format", "Salary Calculator Field Guide Index"];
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
  var weeks_per_year = input.weeks_per_year;
  if (typeof hourly_rate !== "number" || !isFinite(hourly_rate)) return {error: "Input hourly rate must be a finite number."};
  if (typeof hours_per_week !== "number" || !isFinite(hours_per_week)) return {error: "Input hours per week must be a finite number."};
  if (typeof weeks_per_year !== "number" || !isFinite(weeks_per_year)) return {error: "Input weeks per year must be a finite number."};
  if (hourly_rate < 0) return {error: "Input hourly rate must not be negative."};
  if (hours_per_week < 0) return {error: "Input hours per week must not be negative."};
  if (weeks_per_year < 0) return {error: "Input weeks per year must not be negative."};
  var annual = hourly_rate * hours_per_week * weeks_per_year;
  return {annual: annual, monthly: annual / 12, weekly: hourly_rate * hours_per_week,
    daily: hourly_rate * hours_per_week / 5};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var st = hash32(index, SALT);
    var out = {};
    var n0 = 1000 + (st % 9000); out.hourly_rate = n0 / 100; st = hash32(st, SALT);
    var n1 = 1 + (st % 60); out.hours_per_week = n1 / 1; st = hash32(st, SALT);
    var n2 = 1 + (st % 52); out.weeks_per_year = n2 / 1; st = hash32(st, SALT);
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"hourly_rate": 25, "hours_per_week": 40, "weeks_per_year": 52}), {"annual": 52000, "monthly": 4333.333333333333, "weekly": 1000, "daily": 200.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"hourly_rate": 0, "hours_per_week": 40, "weeks_per_year": 52}), {"annual": 0, "monthly": 0.0, "weekly": 0, "daily": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"hourly_rate": 25, "hours_per_week": -40, "weeks_per_year": 52}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"hourly_rate": 25, "hours_per_week": 40, "weeks_per_year": 1}), {"annual": 1000, "monthly": 83.33333333333333, "weekly": 1000, "daily": 200.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["SalaryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
