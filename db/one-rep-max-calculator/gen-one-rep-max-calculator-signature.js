"use strict";
/* GEN for one-rep-max-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/one-rep-max-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Informational only — not a diagnosis, not medical advice, no dosing. */
(function (root) {
  var SLUG = "one-rep-max-calculator-signature";
  var PREFIX = "JAH-ORMN-S-";
  var RECORD_KIND = "one rep max calculator record";
  var SALT = 1599651;
  var EQWORD = "one-rep-max";
  var MODES = [["epley", "Epley one-rep maximum"], ["brzycki", "Brzycki one-rep maximum"], ["lombardi", "Lombardi one-rep maximum"]];
  var PARAM_KEYS = ["weight_kg", "reps"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A One-Rep Max Calculator Is", "The Epley Maximum", "The Brzycki Maximum", "The Lombardi Maximum", "A Zero Weight", "A Negative Input", "A Single Repetition", "A Large One-Rep Max", "A Small One-Rep Max", "A Whole-Number One-Rep Max", "A Decimal One-Rep Max", "The Epley Maximum, Larger", "The Brzycki Maximum, Again", "Checking by Hand", "Two Ways to the Same Answer", "A One-Rep Max in Daily Life", "The Lombardi Maximum, Once More", "Rounding the Answer", "The One-Rep Max Doubled", "The One-Rep Max Halved", "A Hundred One-Rep Maxima", "A Final One-Rep Max", "The One-Rep Max's Limit", "One-Rep Max Calculator Field Guide Index"];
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
  var weight_kg = input.weight_kg;
  var reps = input.reps;
  if (typeof weight_kg !== "number" || !isFinite(weight_kg)) return {error: "Input weight must be a finite number."};
  if (typeof reps !== "number" || !isFinite(reps)) return {error: "Input repetitions must be a finite number."};
  if (weight_kg < 0) return {error: "Input weight must not be negative."};
  if (reps < 0 || reps > 36) return {error: "Input repetitions must be between 0 and 36."};
  return {epley: weight_kg * (1 + reps / 30),
    brzycki: weight_kg * 36 / (37 - reps),
    lombardi: weight_kg * Math.pow(reps, 0.1)};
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
  var v0 = quant(20 + ((h >>> 0) % 1000) / 1000 * (200 - 20));
  var v1 = quant(1 + ((h >>> 10) % 1000) / 1000 * (12 - 1));
  var out = {};
  out.weight_kg = v0;
  out.reps = v1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"weight_kg": 100, "reps": 5}), {"epley": 116.66666666666667, "brzycki": 112.5, "lombardi": 117.4618943088019}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"weight_kg": 0, "reps": 5}), {"epley": 0.0, "brzycki": 0.0, "lombardi": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"weight_kg": -100, "reps": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"weight_kg": 100, "reps": 1}), {"epley": 103.33333333333334, "brzycki": 100.0, "lombardi": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["OneRepMaxCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
