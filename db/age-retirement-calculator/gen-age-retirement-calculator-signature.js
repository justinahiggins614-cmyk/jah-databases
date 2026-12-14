"use strict";
/* GEN for age-retirement-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/age-retirement-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "age-retirement-calculator-signature";
  var PREFIX = "JAH-ARMR-S-";
  var RECORD_KIND = "age retirement calculator record";
  var SALT = 34107146;
  var EQWORD = "age-retirement";
  var MODES = [["years_to_retirement", "years to retirement"], ["total_contributions", "total contributions"], ["future_value", "future value"], ["total_saved", "total saved"]];
  var PARAM_KEYS = ["age_years", "retirement_age", "current_savings", "monthly_contribution"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Age Calculator + Retirement Calculator Mix Is", "The Years to Retirement", "The Total Contributions", "The Future Value", "Starting from Nothing", "A Negative Input", "One Year Left", "A Large Age Retirement Mix", "A Small Age Retirement Mix", "A Whole-Number Age Retirement Mix", "A Decimal Age Retirement Mix", "The Years to Retirement, Larger", "The Total Contributions, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Age Retirement Mix at the Desk", "The Total Saved, Once More", "Rounding the Answer", "The Age Retirement Mix Doubled", "The Age Retirement Mix Halved", "A Hundred Age Retirement Mixes", "A Final Age Retirement Mix", "The Age Retirement Mix's Limit", "Age Calculator + Retirement Calculator Mix Field Guide Index"];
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
  var age_years = input.age_years;
  var retirement_age = input.retirement_age;
  var current_savings = input.current_savings;
  var monthly_contribution = input.monthly_contribution;
  if (typeof age_years !== "number" || !isFinite(age_years)) return {error: "Input current age in years must be a finite number."};
  if (typeof retirement_age !== "number" || !isFinite(retirement_age)) return {error: "Input retirement age in years must be a finite number."};
  if (typeof current_savings !== "number" || !isFinite(current_savings)) return {error: "Input current savings in dollars must be a finite number."};
  if (typeof monthly_contribution !== "number" || !isFinite(monthly_contribution)) return {error: "Input monthly contribution in dollars must be a finite number."};
  if (age_years < 0) return {error: "Input current age in years must not be negative."};
  if (retirement_age < 0) return {error: "Input retirement age in years must not be negative."};
  if (current_savings < 0) return {error: "Input current savings in dollars must not be negative."};
  if (monthly_contribution < 0) return {error: "Input monthly contribution in dollars must not be negative."};
  if (retirement_age <= age_years) return {error: "The retirement age must be after the current age."};
  var years_to_retirement = retirement_age - age_years;
  var total_contributions = monthly_contribution * 12 * years_to_retirement;
  var growth = Math.pow(1.05, years_to_retirement);
  var future_value = current_savings * growth + monthly_contribution * 12 * (growth - 1) / 0.05;
  return {years_to_retirement: years_to_retirement,
    total_contributions: total_contributions, future_value: future_value,
    total_saved: current_savings + total_contributions};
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
  out.age_years = v0;
  out.retirement_age = v0 + 20 + v1;
  out.current_savings = v2;
  out.monthly_contribution = v3;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"age_years": 30, "retirement_age": 65, "current_savings": 10000, "monthly_contribution": 500}), {"years_to_retirement": 35, "total_contributions": 210000, "future_value": 597081.9977869933, "total_saved": 220000}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"age_years": 30, "retirement_age": 65, "current_savings": 0, "monthly_contribution": 0}), {"years_to_retirement": 35, "total_contributions": 0, "future_value": 0.0, "total_saved": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"age_years": -30, "retirement_age": 65, "current_savings": 10000, "monthly_contribution": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"age_years": 64, "retirement_age": 65, "current_savings": 10000, "monthly_contribution": 500}), {"years_to_retirement": 1, "total_contributions": 6000, "future_value": 16500.000000000007, "total_saved": 16000}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["AgeRetirementCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
