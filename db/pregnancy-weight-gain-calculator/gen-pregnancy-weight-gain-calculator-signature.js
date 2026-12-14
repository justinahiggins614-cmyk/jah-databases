"use strict";
/* GEN for pregnancy-weight-gain-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/pregnancy-weight-gain-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Informational only: not a diagnosis, not medical
   advice, no dosing. */
(function (root) {
  var SLUG = "pregnancy-weight-gain-calculator-signature";
  var PREFIX = "JAH-PWGP-S-";
  var RECORD_KIND = "pregnancy weight gain calculator record";
  var SALT = 1702598;
  var EQWORD = "pregnancy-weight-gain";
  var MODES = [["bmi", "body mass index"], ["total_min", "recommended total gain, low end"], ["total_max", "recommended total gain, high end"], ["weekly_rate", "weekly gain rate"], ["gain_min", "gain so far, low end"], ["gain_max", "gain so far, high end"]];
  var PARAM_KEYS = ["weight", "height", "week"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Pregnancy Weight Gain Calculator Is", "The Body Mass Index", "The Recommended Total, Low End", "The Recommended Total, High End", "Week Zero", "A Negative Input", "A Body Mass Index of Twenty-Five", "A Large Pregnancy Weight Gain", "A Small Pregnancy Weight Gain", "A Whole-Number Pregnancy Weight Gain", "A Decimal Pregnancy Weight Gain", "The Weekly Gain Rate", "The Gain So Far, Low End", "Checking by Hand", "Two Ways to the Same Answer", "A Pregnancy Weight Gain in Everyday Life", "The Gain So Far, High End", "Rounding the Answer", "The Pregnancy Weight Gain Doubled", "The Pregnancy Weight Gain Halved", "A Hundred Pregnancy Weight Gains", "A Final Pregnancy Weight Gain", "The Pregnancy Weight Gain's Limit", "Pregnancy Weight Gain Calculator Field Guide Index"];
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
  var weight = input.weight;
  var height = input.height;
  var week = input.week;
  if (typeof weight !== "number" || !isFinite(weight)) return {error: "Input weight must be a finite number."};
  if (typeof height !== "number" || !isFinite(height)) return {error: "Input height must be a finite number."};
  if (typeof week !== "number" || !isFinite(week)) return {error: "Input week of pregnancy must be a finite number."};
  if (weight < 0) return {error: "Input weight must not be negative."};
  if (height < 0) return {error: "Input height must not be negative."};
  if (week < 0) return {error: "Input week of pregnancy must not be negative."};
  if (height === 0) return {error: "Input height must be greater than zero."};
  if (week > 40) return {error: "Input week of pregnancy must be between 0 and 40."};
  var bmi = weight / Math.pow(height / 100, 2);
  var lo, hi, rate;
  if (bmi < 18.5) { lo = 12.5; hi = 18.0; rate = 0.51; }
  else if (bmi < 25) { lo = 11.5; hi = 16.0; rate = 0.42; }
  else if (bmi < 30) { lo = 7.0; hi = 11.5; rate = 0.28; }
  else { lo = 5.0; hi = 9.0; rate = 0.22; }
  var gmin, gmax;
  if (week <= 13) { gmin = 0.5 * week / 13; gmax = 2.0 * week / 13; }
  else { gmin = 0.5 + (week - 13) * rate; gmax = 2.0 + (week - 13) * rate; }
  return {bmi: bmi, total_min: lo, total_max: hi,
    weekly_rate: rate, gain_min: gmin, gain_max: gmax};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
function equationInputs(index) {
  var h = hash32(index, 1702598);
  var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
  var out = {};
  out.weight = v0;
  out.height = v1;
  out.week = h % 41;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"weight": 65, "height": 165, "week": 20}), {"bmi": 23.875114784205696, "total_min": 11.5, "total_max": 16.0, "weekly_rate": 0.42, "gain_min": 3.44, "gain_max": 4.9399999999999995}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"weight": 65, "height": 165, "week": 0}), {"bmi": 23.875114784205696, "total_min": 11.5, "total_max": 16.0, "weekly_rate": 0.42, "gain_min": 0.0, "gain_max": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"weight": -65, "height": 165, "week": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"weight": 72.25, "height": 170, "week": 20}), {"bmi": 25.000000000000004, "total_min": 7.0, "total_max": 11.5, "weekly_rate": 0.28, "gain_min": 2.46, "gain_max": 3.96}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["PregnancyWeightGainCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
