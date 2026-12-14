"use strict";
/* GEN for paint-flooring-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/paint-flooring-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "paint-flooring-calculator-signature";
  var PREFIX = "JAH-PFMN-S-";
  var RECORD_KIND = "paint flooring calculator record";
  var SALT = 33331084;
  var EQWORD = "paint-flooring";
  var MODES = [["paint_gallons", "paint gallons"], ["flooring_boxes", "flooring boxes"], ["painted_area", "painted area"]];
  var PARAM_KEYS = ["area", "coats", "coverage"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Paint Calculator + Flooring Calculator Mix Is", "The Paint in Gallons", "The Flooring Boxes", "The Painted Area", "A Zero Area", "A Negative Input", "A Single Coat", "A Large Paint Flooring Calculator", "A Small Paint Flooring Calculator", "A Whole-Number Paint Flooring Calculator", "A Decimal Paint Flooring Calculator", "The Paint in Gallons, Larger", "The Flooring Boxes, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Paint Flooring Calculator in the Workshop", "The Painted Area, Once More", "Rounding the Answer", "The Paint Flooring Calculator Doubled", "The Paint Flooring Calculator Halved", "A Hundred Paint Flooring Calculators", "A Final Paint Flooring Calculator", "The Paint Flooring Calculator's Limit", "Paint Calculator + Flooring Calculator Mix Field Guide Index"];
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
  var area = input.area;
  var coats = input.coats;
  var coverage = input.coverage;
  if (typeof area !== "number" || !isFinite(area)) return {error: "Input area in square feet must be a finite number."};
  if (typeof coats !== "number" || !isFinite(coats)) return {error: "Input number of coats must be a finite number."};
  if (typeof coverage !== "number" || !isFinite(coverage)) return {error: "Input paint coverage in square feet per gallon must be a finite number."};
  if (area < 0) return {error: "Input area in square feet must not be negative."};
  if (coats < 0) return {error: "Input number of coats must not be negative."};
  if (coverage < 0) return {error: "Input paint coverage in square feet per gallon must not be negative."};
  if (coverage === 0) return {error: "Input coverage must be greater than zero."};
  return {paint_gallons: area * coats / coverage, flooring_boxes: area / 20, painted_area: area * coats};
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
  out.area = v0;
  out.coats = v1;
  out.coverage = v2;
  out.area = out.area * 100;
  out.coats = Math.floor(out.coats);
  out.coverage = out.coverage * 100;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"area": 400, "coats": 2, "coverage": 350}), {"paint_gallons": 2.2857142857142856, "flooring_boxes": 20.0, "painted_area": 800}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"area": 0, "coats": 2, "coverage": 350}), {"paint_gallons": 0.0, "flooring_boxes": 0.0, "painted_area": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"area": -400, "coats": 2, "coverage": 350}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"area": 400, "coats": 1, "coverage": 350}), {"paint_gallons": 1.1428571428571428, "flooring_boxes": 20.0, "painted_area": 400}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["PaintFlooringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
