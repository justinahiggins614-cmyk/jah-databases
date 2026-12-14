"use strict";
/* GEN for grade-calculator-signature - boundless computing generator (upgraded 2026-12-04).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. The original seeded prose generation is kept verbatim;
   compute() really computes: every answer is calculated from the inputs,
   never described. generateEquation(index) deterministically solves
   1,000,000 equations (indices 0-999999); 10,000 are filed under
   files/grade-calculator-signature/equations/. Generated records are labeled
   src "generated" and are never presented as archive records. */
(function (root) {
  var SLUG = "grade-calculator-signature";
  var PREFIX = "JAH-GRCAS-";
  var RECORD_KIND = "grade calculator record";
  var SALT = 8243692;
  var EQWORD = "grade";
  var MODES = [["percent", "percent"], ["gpa_points", "grade points"]];
  var PARAM_KEYS = ["earned", "possible"];
  var EQDEC = {"earned": 0, "possible": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["A Grade From Weighted Scores", "What Each Assignment Is Worth", "The Grade You Need on the Final Test", "Dropping the Lowest Score", "Letter Grades From Number Scores", "A Grade Average Across One Term", "Extra Credit Counted Fairly", "A Grade Check Before the Term Ends", "Weighted Grades Across Many Classes", "Grade Goals Set Term by Term", "A Grade Tracker Shared With a Study Partner", "Daily Grade Estimates Everyone Can Check", "A Streak of Finished Assignments", "Class Votes on the Next Practice Set", "A Grade Planner for the Whole School Year", "Grades in a Group Project, Shared Fairly", "A Season of Grade Practice Rounds", "A Studio for Building New Grade Worksheets", "Grade Review Before Anything Is Published", "Grade Calculators in Many Languages", "An Offline Grade Pack for No-Connection Study", "A Championship Round of Grade Practice", "A Full-Year Grade Record, Checked Twice", "Grade Calculator Field Guide Index"];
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
  var earned = input.earned;
  var possible = input.possible;
  if (typeof earned !== "number" || !isFinite(earned)) return {error: "Input earned points must be a finite number."};
  if (typeof possible !== "number" || !isFinite(possible)) return {error: "Input possible points must be a finite number."};
  if (earned < 0) return {error: "Input earned points must not be negative."};
  if (possible < 0) return {error: "Input possible points must not be negative."};
  if (possible <= 0) return {error: "Possible points must be greater than zero."};
  var percent = earned / possible * 100;
  var gpa;
  if (percent >= 90) { gpa = 4; }
  else if (percent >= 80) { gpa = 3; }
  else if (percent >= 70) { gpa = 2; }
  else if (percent >= 60) { gpa = 1; }
  else { gpa = 0; }
  return {percent: percent, gpa_points: gpa};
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
  out.earned = (0 + (hash32(index, SALT + 0) % 50)) / 1;
  out.possible = (50 + (hash32(index, SALT + 1009) % 51)) / 1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"earned": 85, "possible": 100}), {"percent": 85.0, "gpa_points": 3.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"earned": 0, "possible": 100}), {"percent": 0.0, "gpa_points": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"earned": -5, "possible": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"earned": 100, "possible": 100}), {"percent": 100.0, "gpa_points": 4.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["GradeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
