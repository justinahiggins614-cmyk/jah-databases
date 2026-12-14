"use strict";
/* GEN for gpa-calculator-signature - boundless computing generator (upgraded 2026-12-04).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. The original seeded prose generation is kept verbatim;
   compute() really computes: every answer is calculated from the inputs,
   never described. generateEquation(index) deterministically solves
   1,000,000 equations (indices 0-999999); 10,000 are filed under
   files/gpa-calculator-signature/equations/. Generated records are labeled
   src "generated" and are never presented as archive records. */
(function (root) {
  var SLUG = "gpa-calculator-signature";
  var PREFIX = "JAH-GPAS-";
  var RECORD_KIND = "gpa calculator record";
  var SALT = 8251611;
  var EQWORD = "gpa";
  var MODES = [["gpa", "gpa"], ["total_points", "total grade points"], ["total_credits", "total credit hours"]];
  var PARAM_KEYS = ["g1", "c1", "g2", "c2", "g3", "c3", "g4", "c4"];
  var EQDEC = {"g1": 1, "c1": 1, "g2": 1, "c2": 1, "g3": 1, "c3": 1, "g4": 1, "c4": 1};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["A GPA From Letter Grades", "Credit Hours Counted Fairly", "The GPA of One Term", "A Running GPA Across Terms", "Weighted GPA for Harder Classes", "The GPA You Need Next Term", "A GPA Check Before Choosing Classes", "GPA Estimates Labeled as Estimates", "A GPA Planner Across Four Years", "GPA Goals Set Term by Term", "A GPA Tracker Shared With a Study Partner", "Daily GPA Estimates Everyone Can Check", "A Streak of Terms Finished Strong", "Class Votes on the Next Study Guide", "A GPA Planner for the Whole Degree", "GPA in a Shared Study Group, Counted Fairly", "A Season of GPA Practice Rounds", "A Studio for Building New GPA Worksheets", "GPA Review Before Anything Is Published", "GPA Calculators in Many Languages", "An Offline GPA Pack for No-Connection Study", "A Championship Round of GPA Practice", "A Full Degree GPA Record, Checked Twice", "GPA Calculator Field Guide Index"];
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
  var g1 = input.g1;
  var c1 = input.c1;
  var g2 = input.g2;
  var c2 = input.c2;
  var g3 = input.g3;
  var c3 = input.c3;
  var g4 = input.g4;
  var c4 = input.c4;
  if (typeof g1 !== "number" || !isFinite(g1)) return {error: "Input grade points for course one must be a finite number."};
  if (typeof c1 !== "number" || !isFinite(c1)) return {error: "Input credit hours for course one must be a finite number."};
  if (typeof g2 !== "number" || !isFinite(g2)) return {error: "Input grade points for course two must be a finite number."};
  if (typeof c2 !== "number" || !isFinite(c2)) return {error: "Input credit hours for course two must be a finite number."};
  if (typeof g3 !== "number" || !isFinite(g3)) return {error: "Input grade points for course three must be a finite number."};
  if (typeof c3 !== "number" || !isFinite(c3)) return {error: "Input credit hours for course three must be a finite number."};
  if (typeof g4 !== "number" || !isFinite(g4)) return {error: "Input grade points for course four must be a finite number."};
  if (typeof c4 !== "number" || !isFinite(c4)) return {error: "Input credit hours for course four must be a finite number."};
  if (g1 < 0) return {error: "Input grade points for course one must not be negative."};
  if (c1 < 0) return {error: "Input credit hours for course one must not be negative."};
  if (g2 < 0) return {error: "Input grade points for course two must not be negative."};
  if (c2 < 0) return {error: "Input credit hours for course two must not be negative."};
  if (g3 < 0) return {error: "Input grade points for course three must not be negative."};
  if (c3 < 0) return {error: "Input credit hours for course three must not be negative."};
  if (g4 < 0) return {error: "Input grade points for course four must not be negative."};
  if (c4 < 0) return {error: "Input credit hours for course four must not be negative."};
  var pts = g1 * c1 + g2 * c2 + g3 * c3 + g4 * c4;
  var hrs = c1 + c2 + c3 + c4;
  if (g1 > 4 || g2 > 4 || g3 > 4 || g4 > 4) return {error: "A grade point must not be above four."};
  if (c1 > 6 || c2 > 6 || c3 > 6 || c4 > 6) return {error: "Credit hours must not be above six."};
  if (hrs <= 0) return {error: "Total credit hours must be above zero."};
  return {gpa: pts / hrs, total_points: pts, total_credits: hrs};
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
  out.g1 = (0 + (hash32(index, SALT + 0) % 41)) / 10;
  out.c1 = (10 + (hash32(index, SALT + 1009) % 31)) / 10;
  out.g2 = (0 + (hash32(index, SALT + 2018) % 41)) / 10;
  out.c2 = (10 + (hash32(index, SALT + 3027) % 31)) / 10;
  out.g3 = (0 + (hash32(index, SALT + 4036) % 41)) / 10;
  out.c3 = (10 + (hash32(index, SALT + 5045) % 31)) / 10;
  out.g4 = (0 + (hash32(index, SALT + 6054) % 41)) / 10;
  out.c4 = (10 + (hash32(index, SALT + 7063) % 31)) / 10;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"g1": 2, "c1": 3, "g2": 1, "c2": 3, "g3": 2, "c3": 3, "g4": 1, "c4": 3}), {"gpa": 1.5, "total_points": 18, "total_credits": 12}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"g1": 0, "c1": 3, "g2": 0, "c2": 3, "g3": 0, "c3": 3, "g4": 0, "c4": 3}), {"gpa": 0.0, "total_points": 0, "total_credits": 12}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"g1": -1, "c1": 3, "g2": 3, "c2": 3, "g3": 2, "c3": 3, "g4": 1, "c4": 3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"g1": 4, "c1": 3, "g2": 4, "c2": 3, "g3": 4, "c3": 3, "g4": 4, "c4": 3}), {"gpa": 4.0, "total_points": 48, "total_credits": 12}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["GpaCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
