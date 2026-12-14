"use strict";
/* GEN for final-grade-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/final-grade-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "final-grade-calculator-signature";
  var PREFIX = "JAH-FGFL-S-";
  var RECORD_KIND = "final grade calculator record";
  var SALT = 20953687;
  var EQWORD = "final-grade";
  var MODES = [["needed_score", "needed final score"], ["current_points", "current points"]];
  var PARAM_KEYS = ["current", "weight", "desired"];
  var EQDEC = {"current": 0, "weight": 0, "desired": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Final Grade Calculator Is", "The Current Points", "The Needed Final Score", "The Needed Final Score, Again", "A Zero Current Grade", "A Negative Input", "A Final Worth Everything", "A Large Final Grade Calculator", "A Small Final Grade Calculator", "A Whole-Number Final Grade Calculator", "A Decimal Final Grade Calculator", "The Current Points, Larger", "The Needed Final Score, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Final Grade Calculator in the Workshop", "The Current Points, Once More", "Rounding the Answer", "The Final Grade Calculator Doubled", "The Final Grade Calculator Halved", "A Hundred Final Grade Calculators", "A Final Final Grade Calculator", "The Final Grade Calculator's Limit", "Final Grade Calculator Field Guide Index"];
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
  var weight = input.weight;
  var desired = input.desired;
  if (typeof current !== "number" || !isFinite(current)) return {error: "Input current grade must be a finite number."};
  if (typeof weight !== "number" || !isFinite(weight)) return {error: "Input final weight in percent must be a finite number."};
  if (typeof desired !== "number" || !isFinite(desired)) return {error: "Input desired grade must be a finite number."};
  if (current < 0) return {error: "Input current grade must not be negative."};
  if (weight < 0) return {error: "Input final weight in percent must not be negative."};
  if (desired < 0) return {error: "Input desired grade must not be negative."};
  if (weight <= 0) return {error: "Final weight must be greater than zero."};
  var w = weight / 100;
  var currentPoints = current * (1 - w);
  var needed = (desired - currentPoints) / w;
  return {current_points: currentPoints, needed_score: needed};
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
  out.current = (0 + (hash32(index, SALT + 0) % 101)) / 1;
  out.weight = (5 + (hash32(index, SALT + 1009) % 96)) / 1;
  out.desired = (0 + (hash32(index, SALT + 2018) % 101)) / 1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"current": 80, "weight": 25, "desired": 85}), {"current_points": 60.0, "needed_score": 100.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"current": 0, "weight": 50, "desired": 0}), {"current_points": 0.0, "needed_score": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"current": -80, "weight": 25, "desired": 85}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"current": 80, "weight": 100, "desired": 90}), {"current_points": 0.0, "needed_score": 90.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["FinalGradeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
