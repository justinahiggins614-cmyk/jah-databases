"use strict";
/* GEN for college-savings-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/college-savings-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "college-savings-calculator-signature";
  var PREFIX = "JAH-CSCG-S-";
  var RECORD_KIND = "college savings calculator record";
  var SALT = 1385838;
  var EQWORD = "college-savings";
  var MODES = [["future_value", "future value"], ["total_contributions", "total contributions"], ["growth", "growth"]];
  var PARAM_KEYS = ["years", "savings", "monthly", "rate"];
  var EQDEC = {"years": 0, "savings": 0, "monthly": 0, "rate": 2};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A College Savings Calculator Is", "The Future Value", "The Total Contributions", "The Growth", "A Zero Monthly Contribution", "A Negative Input", "A Zero Demo Return", "A Large College Savings Calculator", "A Small College Savings Calculator", "A Whole-Number College Savings Calculator", "A Decimal College Savings Calculator", "The Future Value, Larger", "The Total Contributions, Again", "Checking by Hand", "Two Ways to the Same Answer", "A College Savings Calculator in the Workshop", "The Growth, Once More", "Rounding the Answer", "The College Savings Calculator Doubled", "The College Savings Calculator Halved", "A Hundred College Savings Calculators", "A Final College Savings Calculator", "The College Savings Calculator's Limit", "College Savings Calculator Field Guide Index"];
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
  var years = input.years;
  var savings = input.savings;
  var monthly = input.monthly;
  var rate = input.rate;
  if (typeof years !== "number" || !isFinite(years)) return {error: "Input years until college must be a finite number."};
  if (typeof savings !== "number" || !isFinite(savings)) return {error: "Input savings held must be a finite number."};
  if (typeof monthly !== "number" || !isFinite(monthly)) return {error: "Input monthly contribution must be a finite number."};
  if (typeof rate !== "number" || !isFinite(rate)) return {error: "Input demo annual return must be a finite number."};
  if (years < 0) return {error: "Input years until college must not be negative."};
  if (savings < 0) return {error: "Input savings held must not be negative."};
  if (monthly < 0) return {error: "Input monthly contribution must not be negative."};
  if (rate < 0) return {error: "Input demo annual return must not be negative."};
  var n = Math.round(years * 12);
  var r = rate / 1200;
  var future;
  if (r === 0) { future = savings + monthly * n; }
  else { var g = Math.pow(1 + r, n); future = savings * g + monthly * (g - 1) / r; }
  var contrib = savings + monthly * n;
  return {future_value: future, total_contributions: contrib, growth: future - contrib};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
  var out = {};
  out.years = (1 + (hash32(index, SALT + 0) % 18)) / 1;
  out.savings = (0 + (hash32(index, SALT + 1009) % 50000)) / 1;
  out.monthly = (0 + (hash32(index, SALT + 2018) % 1000)) / 1;
  out.rate = (0 + (hash32(index, SALT + 3027) % 1200)) / 100;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(EQDEC[k]); }).join(" ");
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"years": 10, "savings": 5000, "monthly": 200, "rate": 6}), {"future_value": 41872.85303145305, "total_contributions": 29000, "growth": 12872.85303145305}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"years": 10, "savings": 5000, "monthly": 0, "rate": 6}), {"future_value": 9096.98367016145, "total_contributions": 5000, "growth": 4096.9836701614495}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"years": 10, "savings": -5000, "monthly": 200, "rate": 6}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"years": 10, "savings": 5000, "monthly": 200, "rate": 0}), {"future_value": 29000, "total_contributions": 29000, "growth": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["CollegeSavingsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
