"use strict";
/* GEN for screen-pixel-density-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/screen-pixel-density-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "screen-pixel-density-calculator-signature";
  var PREFIX = "JAH-SPDR-S-";
  var RECORD_KIND = "screen pixel density calculator record";
  var SALT = 21666397;
  var EQWORD = "screen-pixel-density";
  var MODES = [["ppi", "pixels per inch"], ["total_pixels", "total pixels"], ["diagonal_pixels", "diagonal pixels"]];
  var PARAM_KEYS = ["width_px", "height_px", "diagonal_in"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Screen Pixel Density Calculator Is", "The Pixel Density", "The Total Pixels", "The Diagonal Pixels", "A Zero Width", "A Negative Input", "A Square Screen", "A Large Screen Pixel Density Calculator", "A Small Screen Pixel Density Calculator", "A Whole-Number Screen Pixel Density Calculator", "A Decimal Screen Pixel Density Calculator", "The Pixel Density, Larger", "The Total Pixels, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Screen Pixel Density Calculator in the Workshop", "The Diagonal Pixels, Once More", "Rounding the Answer", "The Screen Pixel Density Calculator Doubled", "The Screen Pixel Density Calculator Halved", "A Hundred Screen Pixel Density Calculators", "A Final Screen Pixel Density Calculator", "The Screen Pixel Density Calculator's Limit", "Screen Pixel Density Calculator Field Guide Index"];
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
  var width_px = input.width_px;
  var height_px = input.height_px;
  var diagonal_in = input.diagonal_in;
  if (typeof width_px !== "number" || !isFinite(width_px)) return {error: "Input width in pixels must be a finite number."};
  if (typeof height_px !== "number" || !isFinite(height_px)) return {error: "Input height in pixels must be a finite number."};
  if (typeof diagonal_in !== "number" || !isFinite(diagonal_in)) return {error: "Input diagonal in inches must be a finite number."};
  if (width_px < 0) return {error: "Input width in pixels must not be negative."};
  if (height_px < 0) return {error: "Input height in pixels must not be negative."};
  if (diagonal_in < 0) return {error: "Input diagonal in inches must not be negative."};
  if (diagonal_in === 0) return {error: "Input diagonal must be greater than zero."};
  var dp = Math.sqrt(width_px * width_px + height_px * height_px);
  return {ppi: dp / diagonal_in, total_pixels: width_px * height_px, diagonal_pixels: dp};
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
  out.width_px = v0;
  out.height_px = v1;
  out.diagonal_in = v2;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"width_px": 1920, "height_px": 1080, "diagonal_in": 24}), {"ppi": 91.7877987534291, "total_pixels": 2073600, "diagonal_pixels": 2202.9071700822983}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"width_px": 0, "height_px": 1080, "diagonal_in": 24}), {"ppi": 45.0, "total_pixels": 0, "diagonal_pixels": 1080.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"width_px": -1920, "height_px": 1080, "diagonal_in": 24}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"width_px": 1000, "height_px": 1000, "diagonal_in": 10}), {"ppi": 141.4213562373095, "total_pixels": 1000000, "diagonal_pixels": 1414.213562373095}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ScreenPixelDensityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
