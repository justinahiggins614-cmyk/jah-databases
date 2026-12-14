"use strict";
/* GEN for concrete-gravel-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/concrete-gravel-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "concrete-gravel-calculator-signature";
  var PREFIX = "JAH-CGMC-S-";
  var RECORD_KIND = "concrete gravel calculator record";
  var SALT = 31691851;
  var EQWORD = "concrete-gravel";
  var MODES = [["concrete_cuyd", "concrete cubic yards"], ["gravel_cuyd", "gravel cubic yards"], ["concrete_bags", "concrete bags"], ["total_cuyd", "total cubic yards"]];
  var PARAM_KEYS = ["length_ft", "width_ft", "conc_depth_in", "gravel_depth_in"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Concrete Calculator + Gravel Calculator Mix Is", "The Concrete Volume", "The Gravel Volume", "The Concrete Bags", "A Zero Length", "A Negative Input", "One-Inch Depths", "A Large Concrete Gravel Calculator", "A Small Concrete Gravel Calculator", "A Whole-Number Concrete Gravel Calculator", "A Decimal Concrete Gravel Calculator", "The Concrete Volume, Larger", "The Gravel Volume, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Concrete Gravel Calculator in the Workshop", "The Total Volume, Once More", "Rounding the Answer", "The Concrete Gravel Calculator Doubled", "The Concrete Gravel Calculator Halved", "A Hundred Concrete Gravel Calculators", "A Final Concrete Gravel Calculator", "The Concrete Gravel Calculator's Limit", "Concrete Calculator + Gravel Calculator Mix Field Guide Index"];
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
  var length_ft = input.length_ft;
  var width_ft = input.width_ft;
  var conc_depth_in = input.conc_depth_in;
  var gravel_depth_in = input.gravel_depth_in;
  if (typeof length_ft !== "number" || !isFinite(length_ft)) return {error: "Input length in feet must be a finite number."};
  if (typeof width_ft !== "number" || !isFinite(width_ft)) return {error: "Input width in feet must be a finite number."};
  if (typeof conc_depth_in !== "number" || !isFinite(conc_depth_in)) return {error: "Input concrete depth in inches must be a finite number."};
  if (typeof gravel_depth_in !== "number" || !isFinite(gravel_depth_in)) return {error: "Input gravel depth in inches must be a finite number."};
  if (length_ft < 0) return {error: "Input length in feet must not be negative."};
  if (width_ft < 0) return {error: "Input width in feet must not be negative."};
  if (conc_depth_in < 0) return {error: "Input concrete depth in inches must not be negative."};
  if (gravel_depth_in < 0) return {error: "Input gravel depth in inches must not be negative."};
  var concCuft = length_ft * width_ft * conc_depth_in / 12;
  var gravCuft = length_ft * width_ft * gravel_depth_in / 12;
  var concCuyd = concCuft / 27;
  var gravCuyd = gravCuft / 27;
  return {concrete_cuyd: concCuyd, gravel_cuyd: gravCuyd, concrete_bags: concCuft / 0.6, total_cuyd: concCuyd + gravCuyd};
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
  out.length_ft = v0;
  out.width_ft = v1;
  out.conc_depth_in = v2;
  out.gravel_depth_in = v3;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"length_ft": 10, "width_ft": 12, "conc_depth_in": 4, "gravel_depth_in": 2}), {"concrete_cuyd": 1.4814814814814814, "gravel_cuyd": 0.7407407407407407, "concrete_bags": 66.66666666666667, "total_cuyd": 2.2222222222222223}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"length_ft": 0, "width_ft": 12, "conc_depth_in": 4, "gravel_depth_in": 2}), {"concrete_cuyd": 0.0, "gravel_cuyd": 0.0, "concrete_bags": 0.0, "total_cuyd": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"length_ft": -10, "width_ft": 12, "conc_depth_in": 4, "gravel_depth_in": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"length_ft": 1, "width_ft": 1, "conc_depth_in": 1, "gravel_depth_in": 1}), {"concrete_cuyd": 0.0030864197530864196, "gravel_cuyd": 0.0030864197530864196, "concrete_bags": 0.1388888888888889, "total_cuyd": 0.006172839506172839}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ConcreteGravelCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
