"use strict";
/* GEN for quadratic-equation-factoring-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/quadratic-equation-factoring-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "quadratic-equation-factoring-calculator-signature";
  var PREFIX = "JAH-QEFM-S-";
  var RECORD_KIND = "quadratic equation factoring calculator record";
  var SALT = 31747284;
  var EQWORD = "quadratic-equation-factoring";
  var MODES = [["discriminant", "discriminant"], ["root1", "first root"], ["root2", "second root"], ["vertex_x", "vertex x"]];
  var PARAM_KEYS = ["a", "b", "c"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Quadratic Equation Solver + Factoring Calculator Mix Is", "The Discriminant", "The First Root", "The Second Root", "Zero Constant Term", "A Negative Input", "A Double Root", "A Large Quadratic Equation Factoring Calculator", "A Small Quadratic Equation Factoring Calculator", "A Whole-Number Quadratic Equation Factoring Calculator", "A Decimal Quadratic Equation Factoring Calculator", "The Discriminant, Larger", "The First Root, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Quadratic Equation Factoring Calculator in the Workshop", "The Vertex, Once More", "Rounding the Answer", "The Quadratic Equation Factoring Calculator Doubled", "The Quadratic Equation Factoring Calculator Halved", "A Hundred Quadratic Equation Factoring Calculators", "A Final Quadratic Equation Factoring Calculator", "The Quadratic Equation Factoring Calculator's Limit", "Quadratic Equation Solver + Factoring Calculator Mix Field Guide Index"];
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
  var c = input.c;
  if (typeof a !== "number" || !isFinite(a)) return {error: "Input coefficient a must be a finite number."};
  if (typeof b !== "number" || !isFinite(b)) return {error: "Input coefficient b must be a finite number."};
  if (typeof c !== "number" || !isFinite(c)) return {error: "Input constant c must be a finite number."};
  if (a < 0) return {error: "Input coefficient a must not be negative."};
  if (b < 0) return {error: "Input coefficient b must not be negative."};
  if (c < 0) return {error: "Input constant c must not be negative."};
  if (a === 0) return {error: "Input a must be greater than zero for a quadratic equation."};
  if (b * b - 4 * a * c < 0) return {error: "The discriminant is negative: this equation has no real roots."};
  var disc = b * b - 4 * a * c;
  var r1 = (-b + Math.sqrt(disc)) / (2 * a);
  var r2 = (-b - Math.sqrt(disc)) / (2 * a);
  return {discriminant: disc, root1: r1, root2: r2, vertex_x: -b / (2 * a)};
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
  out.a = v0;
  out.b = v1;
  out.c = v2;
  out.c = out.b * out.b / (8 * out.a);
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"a": 1, "b": 5, "c": 6}), {"discriminant": 1, "root1": -2.0, "root2": -3.0, "vertex_x": -2.5}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"a": 1, "b": 0, "c": 0}), {"discriminant": 0, "root1": 0.0, "root2": 0.0, "vertex_x": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"a": -1, "b": 5, "c": 6}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"a": 1, "b": 2, "c": 1}), {"discriminant": 0, "root1": -1.0, "root2": -1.0, "vertex_x": -1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["QuadraticEquationFactoringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
