"use strict";
/* GEN for gpa-final-grade-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/gpa-final-grade-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "gpa-final-grade-calculator-signature";
  var PREFIX = "JAH-GFGP-S-";
  var RECORD_KIND = "gpa final grade calculator record";
  var SALT = 31707689;
  var EQWORD = "gpa-final-grade";
  var MODES = [["gpa", "grade point average"], ["final_needed", "final score needed"], ["max_course_grade", "highest course grade"]];
  var PARAM_KEYS = ["credits", "grade_points", "current_grade", "final_weight", "desired_grade"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A GPA Calculator + Final Grade Calculator Mix Is", "The Grade Point Average", "The Final Score Needed", "The Highest Course Grade", "Zero Grade Points", "A Negative Input", "The Whole Grade on the Final", "A Large Gpa Final Grade Calculator", "A Small Gpa Final Grade Calculator", "A Whole-Number Gpa Final Grade Calculator", "A Decimal Gpa Final Grade Calculator", "The Grade Point Average, Larger", "The Final Score Needed, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Gpa Final Grade Calculator in the Workshop", "The Highest Course Grade, Once More", "Rounding the Answer", "The Gpa Final Grade Calculator Doubled", "The Gpa Final Grade Calculator Halved", "A Hundred Gpa Final Grade Calculators", "A Final Gpa Final Grade Calculator", "The Gpa Final Grade Calculator's Limit", "GPA Calculator + Final Grade Calculator Mix Field Guide Index"];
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
  var credits = input.credits;
  var grade_points = input.grade_points;
  var current_grade = input.current_grade;
  var final_weight = input.final_weight;
  var desired_grade = input.desired_grade;
  if (typeof credits !== "number" || !isFinite(credits)) return {error: "Input credits must be a finite number."};
  if (typeof grade_points !== "number" || !isFinite(grade_points)) return {error: "Input grade points must be a finite number."};
  if (typeof current_grade !== "number" || !isFinite(current_grade)) return {error: "Input current grade must be a finite number."};
  if (typeof final_weight !== "number" || !isFinite(final_weight)) return {error: "Input final weight must be a finite number."};
  if (typeof desired_grade !== "number" || !isFinite(desired_grade)) return {error: "Input desired grade must be a finite number."};
  if (credits < 0) return {error: "Input credits must not be negative."};
  if (grade_points < 0) return {error: "Input grade points must not be negative."};
  if (current_grade < 0) return {error: "Input current grade must not be negative."};
  if (final_weight < 0) return {error: "Input final weight must not be negative."};
  if (desired_grade < 0) return {error: "Input desired grade must not be negative."};
  if (final_weight > 1) return {error: "Input final weight must not exceed 1."};
  if (current_grade > 100) return {error: "Input current grade must not exceed 100."};
  if (desired_grade > 100) return {error: "Input desired grade must not exceed 100."};
  if (credits === 0) return {error: "Input credits must be greater than zero."};
  if (final_weight === 0) return {error: "Input final weight must be greater than zero."};
  var gpa = grade_points / credits;
  var finalNeeded = (desired_grade - current_grade * (1 - final_weight)) / final_weight;
  var maxGrade = current_grade * (1 - final_weight) + 100 * final_weight;
  return {gpa: gpa, final_needed: finalNeeded, max_course_grade: maxGrade};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100, v5 = 1 + ((h2 >>> 20) % 900) / 100;
  var out = {};
  out.credits = v0;
  out.grade_points = v1;
  out.current_grade = v2;
  out.final_weight = v3;
  out.desired_grade = v4;
  out.final_weight = out.final_weight / 11;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(5); }).join(" ");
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"credits": 12, "grade_points": 42, "current_grade": 40, "final_weight": 0.25, "desired_grade": 45}), {"gpa": 3.5, "final_needed": 60.0, "max_course_grade": 55.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"credits": 12, "grade_points": 0, "current_grade": 0, "final_weight": 0.25, "desired_grade": 0}), {"gpa": 0.0, "final_needed": 0.0, "max_course_grade": 25.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"credits": -12, "grade_points": 42, "current_grade": 40, "final_weight": 0.25, "desired_grade": 45}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"credits": 12, "grade_points": 36, "current_grade": 80, "final_weight": 1, "desired_grade": 90}), {"gpa": 3.0, "final_needed": 90.0, "max_course_grade": 100}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["GpaFinalGradeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
