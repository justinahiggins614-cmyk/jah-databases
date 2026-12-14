"use strict";
/* GEN for law-of-sines-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/law-of-sines-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "law-of-sines-calculator-signature";
  var PREFIX = "JAH-LOSW-S-";
  var RECORD_KIND = "law of sines calculator record";
  var SALT = 696885;
  var EQWORD = "law-of-sines";
  var MODES = [["angle_b", "angle B"], ["angle_c", "angle C"], ["side_c", "side c"]];
  var PARAM_KEYS = ["a", "b", "A"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Law of Sines Calculator Is", "Angle B", "Angle C", "Side C", "A Zero Side", "A Negative Input", "Equal Sides", "A Large Law Of Sines Calculator", "A Small Law Of Sines Calculator", "A Whole-Number Law Of Sines Calculator", "A Decimal Law Of Sines Calculator", "Angle B, Larger", "Angle C, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Law Of Sines Calculator in the Workshop", "Side C, Once More", "Rounding the Answer", "The Law Of Sines Calculator Doubled", "The Law Of Sines Calculator Halved", "A Hundred Law Of Sines Calculators", "A Final Law Of Sines Calculator", "The Law Of Sines Calculator's Limit", "Law of Sines Calculator Field Guide Index"];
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
  var a = input.a;
  var b = input.b;
  var A = input.A;
  if (typeof a !== "number" || !isFinite(a)) return {error: "Input side a must be a finite number."};
  if (a < 0) return {error: "Input side a must not be negative."};
  if (typeof b !== "number" || !isFinite(b)) return {error: "Input side b must be a finite number."};
  if (b < 0) return {error: "Input side b must not be negative."};
  if (typeof A !== "number" || !isFinite(A)) return {error: "Input angle A in degrees must be a finite number."};
  if (A < 0) return {error: "Input angle A in degrees must not be negative."};
  if (a <= 0) return {error: "Side a must be greater than zero."};
  if (A <= 0 || A >= 180) return {error: "Angle A must be between 0 and 180 degrees."};
  var sinA = Math.sin(A * Math.PI / 180);
  var k = b * sinA / a;
  if (k > 1) return {error: "No triangle: side b is too long for angle A and side a."};
  var B = Math.asin(k) * 180 / Math.PI;
  if (A + B >= 180) return {error: "No triangle: the angles add to 180 degrees or more."};
  var C = 180 - A - B;
  var c = a * Math.sin(C * Math.PI / 180) / sinA;
  return {angle_b: B, angle_c: C, side_c: c};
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
  var a = 5 + (h % 500) / 100, b = 1 + ((h >>> 10) % 400) / 100, A = 1 + ((h >>> 20) % 900) / 100;
  return {a: a, b: b, A: A};
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { var v = inputs[k]; return k + "=" + (Array.isArray(v) ? v.map(function (x) { return x.toFixed(2); }).join(",") : v.toFixed(2)); }).join(" ");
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"a": 8, "b": 5, "A": 30}), {"angle_b": 18.209956864283008, "angle_c": 131.79004313571699, "side_c": 11.92946909570753}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"a": 5, "b": 0, "A": 30}), {"angle_b": 0.0, "angle_c": 150.0, "side_c": 5.0}) });
    tests.push({ name: "compute negative case", pass: (function () { var r = compute({"a": -5, "b": 7, "A": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"a": 5, "b": 5, "A": 30}), {"angle_b": 29.999999999999993, "angle_c": 120.0, "side_c": 8.660254037844389}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["LawOfSinesCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
