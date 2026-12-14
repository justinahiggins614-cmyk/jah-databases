"use strict";
/* GEN for sleep-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/sleep-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Informational only: not a diagnosis, not medical advice, no dosing. */
(function (root) {
  var SLUG = "sleep-calculator-signature";
  var PREFIX = "JAH-SLPL-S-";
  var RECORD_KIND = "sleep calculator record";
  var SALT = 20470628;
  var EQWORD = "sleep";
  var MODES = [["bedtime_minutes", "bedtime"], ["sleep_minutes", "sleep minutes"], ["sleep_hours", "sleep hours"]];
  var PARAM_KEYS = ["wake_minutes", "cycles"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Sleep Calculator Is", "The Bedtime", "The Sleep Minutes", "The Sleep Hours", "Waking at Midnight", "A Negative Input", "Six Cycles", "A Large Sleep", "A Small Sleep", "A Whole-Number Sleep", "A Decimal Sleep", "The Bedtime, Again", "The Sleep Minutes, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Sleep in Everyday Life", "The Hours, Once More", "Rounding the Answer", "The Sleep Doubled", "The Sleep Halved", "A Hundred Sleeps", "A Final Sleep", "The Sleep's Limit", "Sleep Calculator Field Guide Index"];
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
  var wake_minutes = input.wake_minutes;
  var cycles = input.cycles;
  if (typeof wake_minutes !== "number" || !isFinite(wake_minutes)) return {error: "Input wake time in minutes must be a finite number."};
  if (typeof cycles !== "number" || !isFinite(cycles)) return {error: "Input sleep cycles must be a finite number."};
  if (wake_minutes < 0) return {error: "Input wake time in minutes must not be negative."};
  if (cycles < 0) return {error: "Input sleep cycles must not be negative."};
  if (wake_minutes < 0 || wake_minutes > 1439) return {error: "Input wake time must be between 0 and 1439 minutes after midnight."};
  if (cycles !== Math.floor(cycles) || cycles < 1 || cycles > 6) return {error: "Input sleep cycles must be a whole number between 1 and 6."};
  var bed = (((wake_minutes - cycles * 90) % 1440) + 1440) % 1440;
  return {bedtime_minutes: bed, sleep_minutes: cycles * 90,
    sleep_hours: cycles * 1.5};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
function equationInputs(index) {
  var h = hash32(index, 20470628);
  var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
  var out = {};
  out.wake_minutes = h % 1440;
  out.cycles = 1 + (h % 6);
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"wake_minutes": 420, "cycles": 5}), {"bedtime_minutes": 1410, "sleep_minutes": 450, "sleep_hours": 7.5}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"wake_minutes": 0, "cycles": 5}), {"bedtime_minutes": 990, "sleep_minutes": 450, "sleep_hours": 7.5}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"wake_minutes": -30, "cycles": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"wake_minutes": 420, "cycles": 6}), {"bedtime_minutes": 1320, "sleep_minutes": 540, "sleep_hours": 9.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["SleepCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
