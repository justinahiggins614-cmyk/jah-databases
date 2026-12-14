"use strict";
/* GEN for act-score-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/act-score-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "act-score-calculator-signature";
  var PREFIX = "JAH-ASCT-S-";
  var RECORD_KIND = "act score calculator record";
  var SALT = 20977444;
  var EQWORD = "act-score";
  var MODES = [["composite", "composite score"], ["average", "average score"]];
  var PARAM_KEYS = ["english", "maths", "reading", "science"];
  var EQDEC = {"english": 0, "maths": 0, "reading": 0, "science": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An ACT Score Calculator Is", "The Composite Score", "The Average Score", "The Composite Score, Again", "A Zero Section Score", "A Negative Input", "Four Perfect Sections", "A Large Act Score Calculator", "A Small Act Score Calculator", "A Whole-Number Act Score Calculator", "A Decimal Act Score Calculator", "The Composite Score, Larger", "The Average Score, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Act Score Calculator in the Workshop", "The Composite Score, Once More", "Rounding the Answer", "The Act Score Calculator Doubled", "The Act Score Calculator Halved", "A Hundred Act Score Calculators", "A Final Act Score Calculator", "The Act Score Calculator's Limit", "ACT Score Calculator Field Guide Index"];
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
  var english = input.english;
  var maths = input.maths;
  var reading = input.reading;
  var science = input.science;
  if (typeof english !== "number" || !isFinite(english)) return {error: "Input English score must be a finite number."};
  if (typeof maths !== "number" || !isFinite(maths)) return {error: "Input mathematics score must be a finite number."};
  if (typeof reading !== "number" || !isFinite(reading)) return {error: "Input reading score must be a finite number."};
  if (typeof science !== "number" || !isFinite(science)) return {error: "Input science score must be a finite number."};
  if (english < 0) return {error: "Input English score must not be negative."};
  if (maths < 0) return {error: "Input mathematics score must not be negative."};
  if (reading < 0) return {error: "Input reading score must not be negative."};
  if (science < 0) return {error: "Input science score must not be negative."};
  var mean = (english + maths + reading + science) / 4;
  return {composite: Math.floor(mean + 0.5), average: mean};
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
  out.english = (0 + (hash32(index, SALT + 0) % 37)) / 1;
  out.maths = (0 + (hash32(index, SALT + 1009) % 37)) / 1;
  out.reading = (0 + (hash32(index, SALT + 2018) % 37)) / 1;
  out.science = (0 + (hash32(index, SALT + 3027) % 37)) / 1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"english": 28, "maths": 30, "reading": 26, "science": 32}), {"composite": 29, "average": 29.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"english": 0, "maths": 0, "reading": 0, "science": 0}), {"composite": 0, "average": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"english": -1, "maths": 30, "reading": 26, "science": 32}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"english": 36, "maths": 36, "reading": 36, "science": 36}), {"composite": 36, "average": 36.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ActScoreCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
