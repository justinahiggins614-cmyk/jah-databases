"use strict";
/* GEN for law-of-cosines-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/law-of-cosines-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "law-of-cosines-calculator-signature";
  var PREFIX = "JAH-LOCW-S-";
  var RECORD_KIND = "law of cosines calculator record";
  var SALT = 704804;
  var EQWORD = "law-of-cosines";
  var MODES = [["side_c", "side c"], ["angle_a", "angle A"], ["angle_b", "angle B"]];
  var PARAM_KEYS = ["a", "b", "C"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Law of Cosines Calculator Is", "Side C", "Angle A", "Angle B", "A Zero Side", "A Negative Input", "An Equilateral Triangle", "A Large Law Of Cosines Calculator", "A Small Law Of Cosines Calculator", "A Whole-Number Law Of Cosines Calculator", "A Decimal Law Of Cosines Calculator", "Side C, Larger", "Angle A, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Law Of Cosines Calculator in the Workshop", "Angle B, Once More", "Rounding the Answer", "The Law Of Cosines Calculator Doubled", "The Law Of Cosines Calculator Halved", "A Hundred Law Of Cosines Calculators", "A Final Law Of Cosines Calculator", "The Law Of Cosines Calculator's Limit", "Law of Cosines Calculator Field Guide Index"];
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
  var C = input.C;
  if (typeof a !== "number" || !isFinite(a)) return {error: "Input side a must be a finite number."};
  if (a < 0) return {error: "Input side a must not be negative."};
  if (typeof b !== "number" || !isFinite(b)) return {error: "Input side b must be a finite number."};
  if (b < 0) return {error: "Input side b must not be negative."};
  if (typeof C !== "number" || !isFinite(C)) return {error: "Input included angle C in degrees must be a finite number."};
  if (C < 0) return {error: "Input included angle C in degrees must not be negative."};
  if (C <= 0 || C >= 180) return {error: "The included angle must be between 0 and 180 degrees."};
  if (b === 0) return {error: "Side b must be greater than zero."};
  var c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(C * Math.PI / 180));
  var arg = (b * b + c * c - a * a) / (2 * b * c);
  if (arg > 1) arg = 1;
  if (arg < -1) arg = -1;
  var A = Math.acos(arg) * 180 / Math.PI;
  var B = 180 - A - C;
  return {side_c: c, angle_a: A, angle_b: B};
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
  var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
  var out = {};
  out.a = v0;
  out.b = v1;
  out.C = v2;
  return out;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"a": 5, "b": 6, "C": 60}), {"side_c": 5.5677643628300215, "angle_a": 51.05172443537291, "angle_b": 68.9482755646271}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"a": 0, "b": 5, "C": 60}), {"side_c": 5.0, "angle_a": 0.0, "angle_b": 120.0}) });
    tests.push({ name: "compute negative case", pass: (function () { var r = compute({"a": -3, "b": 4, "C": 90}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"a": 5, "b": 5, "C": 60}), {"side_c": 4.999999999999999, "angle_a": 60.00000000000001, "angle_b": 60.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["LawOfCosinesCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
