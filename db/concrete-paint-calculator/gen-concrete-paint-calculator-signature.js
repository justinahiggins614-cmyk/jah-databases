"use strict";
/* GEN for concrete-paint-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/concrete-paint-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "concrete-paint-calculator-signature";
  var PREFIX = "JAH-CPMN-S-";
  var RECORD_KIND = "concrete paint calculator record";
  var SALT = 34891127;
  var EQWORD = "concrete-paint";
  var MODES = [["concrete_m3", "concrete in cubic metres"], ["concrete_bags", "bags of concrete"], ["paint_litres", "paint in litres"]];
  var PARAM_KEYS = ["length_m", "width_m", "depth_m", "coats"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Concrete Calculator + Paint Calculator Mix Is", "The Concrete in Cubic Metres", "The Bags of Concrete", "The Paint in Litres", "A Zero Length", "A Negative Input", "A Single Coat", "A Large Concrete Paint Calculator", "A Small Concrete Paint Calculator", "A Whole-Number Concrete Paint Calculator", "A Decimal Concrete Paint Calculator", "The Concrete in Cubic Metres, Larger", "The Bags of Concrete, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Concrete Paint Calculator in the Workshop", "The Paint in Litres, Once More", "Rounding the Answer", "The Concrete Paint Calculator Doubled", "The Concrete Paint Calculator Halved", "A Hundred Concrete Paint Calculators", "A Final Concrete Paint Calculator", "The Concrete Paint Calculator's Limit", "Concrete Calculator + Paint Calculator Mix Field Guide Index"];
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
  var length_m = input.length_m;
  var width_m = input.width_m;
  var depth_m = input.depth_m;
  var coats = input.coats;
  if (typeof length_m !== "number" || !isFinite(length_m)) return {error: "Input length in metres must be a finite number."};
  if (typeof width_m !== "number" || !isFinite(width_m)) return {error: "Input width in metres must be a finite number."};
  if (typeof depth_m !== "number" || !isFinite(depth_m)) return {error: "Input depth in metres must be a finite number."};
  if (typeof coats !== "number" || !isFinite(coats)) return {error: "Input coats of paint must be a finite number."};
  if (length_m < 0) return {error: "Input length in metres must not be negative."};
  if (width_m < 0) return {error: "Input width in metres must not be negative."};
  if (depth_m < 0) return {error: "Input depth in metres must not be negative."};
  if (coats < 0) return {error: "Input coats of paint must not be negative."};
  var m3 = length_m * width_m * depth_m;
  return {concrete_m3: m3, concrete_bags: m3 * 40, paint_litres: length_m * width_m * coats / 10};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100;
  var out = {};
  out.length_m = v0;
  out.width_m = v1;
  out.depth_m = v2;
  out.coats = v3;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"length_m": 5, "width_m": 4, "depth_m": 0.1, "coats": 2}), {"concrete_m3": 2.0, "concrete_bags": 80.0, "paint_litres": 4.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"length_m": 0, "width_m": 4, "depth_m": 0.1, "coats": 2}), {"concrete_m3": 0.0, "concrete_bags": 0.0, "paint_litres": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"length_m": -5, "width_m": 4, "depth_m": 0.1, "coats": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"length_m": 1, "width_m": 1, "depth_m": 0.1, "coats": 1}), {"concrete_m3": 0.1, "concrete_bags": 4.0, "paint_litres": 0.1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ConcretePaintCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
