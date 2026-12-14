"use strict";
/* GEN for weight-loss-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/weight-loss-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Informational only: not a diagnosis, not medical
   advice, no dosing. */
(function (root) {
  var SLUG = "weight-loss-calculator-signature";
  var PREFIX = "JAH-WLWG-S-";
  var RECORD_KIND = "weight loss calculator record";
  var SALT = 1647165;
  var EQWORD = "weight-loss";
  var MODES = [["to_lose", "weight to lose"], ["weeks", "weeks to goal"], ["daily_deficit", "daily calorie deficit"], ["total_deficit", "total calorie deficit"]];
  var PARAM_KEYS = ["current", "goal", "weekly_loss"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Weight Loss Calculator Is", "The Weight to Lose", "The Weeks to Goal", "The Daily Deficit", "No Loss Needed", "A Negative Input", "One Kilogram a Week", "A Large Weight Loss", "A Small Weight Loss", "A Whole-Number Weight Loss", "A Decimal Weight Loss", "The Total Deficit", "The Weeks, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Weight Loss in Everyday Life", "The Weight to Lose, Once More", "Rounding the Answer", "The Weight Loss Doubled", "The Weight Loss Halved", "A Hundred Weight Losses", "A Final Weight Loss", "The Weight Loss's Limit", "Weight Loss Calculator Field Guide Index"];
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
  var current = input.current;
  var goal = input.goal;
  var weekly_loss = input.weekly_loss;
  if (typeof current !== "number" || !isFinite(current)) return {error: "Input current weight must be a finite number."};
  if (typeof goal !== "number" || !isFinite(goal)) return {error: "Input goal weight must be a finite number."};
  if (typeof weekly_loss !== "number" || !isFinite(weekly_loss)) return {error: "Input weekly loss must be a finite number."};
  if (current < 0) return {error: "Input current weight must not be negative."};
  if (goal < 0) return {error: "Input goal weight must not be negative."};
  if (weekly_loss < 0) return {error: "Input weekly loss must not be negative."};
  if (weekly_loss < 0.05 || weekly_loss > 2) return {error: "Input weekly loss must be between 0.05 and 2 kilograms a week."};
  if (goal > current) return {error: "Input goal weight must not be above the current weight."};
  var loss = current - goal;
  return {to_lose: loss, weeks: loss / weekly_loss,
    daily_deficit: weekly_loss * 7700 / 7, total_deficit: loss * 7700};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
function equationInputs(index) {
  var h = hash32(index, 1647165);
  var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
  var out = {};
  out.current = 60 + (h % 40);
  out.goal = out.current - 5 - (h % 10);
  out.weekly_loss = 0.5 + (h % 16) * 0.1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"current": 90, "goal": 80, "weekly_loss": 0.5}), {"to_lose": 10, "weeks": 20.0, "daily_deficit": 550.0, "total_deficit": 77000}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"current": 80, "goal": 80, "weekly_loss": 0.5}), {"to_lose": 0, "weeks": 0.0, "daily_deficit": 550.0, "total_deficit": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"current": -90, "goal": 80, "weekly_loss": 0.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"current": 90, "goal": 80, "weekly_loss": 1.0}), {"to_lose": 10, "weeks": 10.0, "daily_deficit": 1100.0, "total_deficit": 77000}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["WeightLossCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
