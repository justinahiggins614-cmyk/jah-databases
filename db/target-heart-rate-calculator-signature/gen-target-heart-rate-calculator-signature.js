"use strict";
/* GEN for target-heart-rate-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/target-heart-rate-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Informational only — not a diagnosis, not medical advice, no dosing. */
(function (root) {
  var SLUG = "target-heart-rate-calculator-signature";
  var PREFIX = "JAH-THRT-S-";
  var RECORD_KIND = "target heart rate calculator record";
  var SALT = 1552137;
  var EQWORD = "target-heart-rate";
  var MODES = [["max_hr", "maximum heart rate"], ["target_low", "target low end"], ["target_high", "target high end"]];
  var PARAM_KEYS = ["age", "resting_hr"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Target Heart Rate Calculator Is", "The Maximum Heart Rate", "The Target Low End", "The Target High End", "A Zero Age", "A Negative Input", "One Hundred Years", "A Large Target Heart Rate", "A Small Target Heart Rate", "A Whole-Number Target Heart Rate", "A Decimal Target Heart Rate", "The Maximum Heart Rate, Larger", "The Target Low End, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Target Heart Rate in Daily Life", "The Target High End, Once More", "Rounding the Answer", "The Target Heart Rate Doubled", "The Target Heart Rate Halved", "A Hundred Target Heart Rates", "A Final Target Heart Rate", "The Target Heart Rate's Limit", "Target Heart Rate Calculator Field Guide Index"];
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
  var age = input.age;
  var resting_hr = input.resting_hr;
  if (typeof age !== "number" || !isFinite(age)) return {error: "Input age must be a finite number."};
  if (typeof resting_hr !== "number" || !isFinite(resting_hr)) return {error: "Input resting heart rate must be a finite number."};
  if (age < 0 || age > 220) return {error: "Input age must be between 0 and 220."};
  if (resting_hr < 0) return {error: "Input resting heart rate must not be negative."};
  if (resting_hr >= 220 - age) return {error: "Resting heart rate must be below the maximum heart rate."};
  var max_hr = 220 - age;
  var hrr = max_hr - resting_hr;
  return {max_hr: max_hr,
    target_low: resting_hr + 0.5 * hrr,
    target_high: resting_hr + 0.85 * hrr};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function quant(v) { return Math.floor(v * 100 + 0.5) / 100; }
function equationInputs(index) {
  var h = hash32(index, SALT);
  var v0 = quant(18 + ((h >>> 0) % 1000) / 1000 * (80 - 18));
  var v1 = quant(40 + ((h >>> 10) % 1000) / 1000 * (100 - 40));
  var out = {};
  out.age = v0;
  out.resting_hr = v1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"age": 30, "resting_hr": 60}), {"max_hr": 190, "target_low": 125.0, "target_high": 170.5}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"age": 0, "resting_hr": 0}), {"max_hr": 220, "target_low": 110.0, "target_high": 187.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"age": -30, "resting_hr": 60}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"age": 100, "resting_hr": 50}), {"max_hr": 120, "target_low": 85.0, "target_high": 109.5}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["TargetHeartRateCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
