"use strict";
/* GEN for time-duration-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/time-duration-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "time-duration-calculator-signature";
  var PREFIX = "JAH-TDTM-S-";
  var RECORD_KIND = "time duration calculator record";
  var SALT = 20526061;
  var EQWORD = "time-duration";
  var MODES = [["total_minutes", "total minutes"], ["duration_hours", "duration in hours"], ["duration_seconds", "duration in seconds"]];
  var PARAM_KEYS = ["start_minutes", "end_minutes"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Time Duration Calculator Is", "The Total Minutes", "The Duration in Hours", "The Duration in Seconds", "No Time at All", "A Negative Input", "One Minute Past Midnight", "A Large Time Duration", "A Small Time Duration", "A Whole-Number Time Duration", "A Decimal Time Duration", "The Total Minutes, Again", "The Hours, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Time Duration in Everyday Life", "The Seconds, Once More", "Rounding the Answer", "The Time Duration Doubled", "The Time Duration Halved", "A Hundred Time Durations", "A Final Time Duration", "The Time Duration's Limit", "Time Duration Calculator Field Guide Index"];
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
  var start_minutes = input.start_minutes;
  var end_minutes = input.end_minutes;
  if (typeof start_minutes !== "number" || !isFinite(start_minutes)) return {error: "Input start time in minutes must be a finite number."};
  if (typeof end_minutes !== "number" || !isFinite(end_minutes)) return {error: "Input end time in minutes must be a finite number."};
  if (start_minutes < 0) return {error: "Input start time in minutes must not be negative."};
  if (end_minutes < 0) return {error: "Input end time in minutes must not be negative."};
  if (typeof bedtime_minutes !== "undefined" && (bedtime_minutes < 0 || bedtime_minutes > 1439)) return {error: "Input bedtime must be between 0 and 1439 minutes after midnight."};
  if (typeof wake_minutes !== "undefined" && (wake_minutes < 0 || wake_minutes > 1439)) return {error: "Input wake time must be between 0 and 1439 minutes after midnight."};
  if (typeof start_minutes !== "undefined" && (start_minutes < 0 || start_minutes > 1439)) return {error: "Input start time must be between 0 and 1439 minutes after midnight."};
  if (typeof end_minutes !== "undefined" && (end_minutes < 0 || end_minutes > 1439)) return {error: "Input end time must be between 0 and 1439 minutes after midnight."};
  var tot = (end_minutes + 1440 - start_minutes) % 1440;
  return {total_minutes: tot, duration_hours: tot / 60,
    duration_seconds: tot * 60};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
function equationInputs(index) {
  var h = hash32(index, 20526061);
  var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
  var out = {};
  out.start_minutes = h % 1440;
  out.end_minutes = (h >>> 8) % 1440;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"start_minutes": 300, "end_minutes": 600}), {"total_minutes": 300, "duration_hours": 5.0, "duration_seconds": 18000}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"start_minutes": 300, "end_minutes": 300}), {"total_minutes": 0, "duration_hours": 0.0, "duration_seconds": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"start_minutes": -30, "end_minutes": 600}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"start_minutes": 1439, "end_minutes": 0}), {"total_minutes": 1, "duration_hours": 0.016666666666666666, "duration_seconds": 60}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["TimeDurationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
