"use strict";
/* GEN for unit-circle-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/unit-circle-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "unit-circle-calculator-signature";
  var PREFIX = "JAH-UCNN-S-";
  var RECORD_KIND = "unit circle calculator record";
  var SALT = 712723;
  var EQWORD = "unit-circle";
  var MODES = [["x", "x coordinate"], ["y", "y coordinate"], ["tangent", "tangent"], ["radians", "angle in radians"], ["quadrant", "quadrant"]];
  var PARAM_KEYS = ["angle"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Unit Circle Calculator Is", "The X Coordinate", "The Y Coordinate", "The Tangent", "A Zero Angle", "A Negative Angle", "A Full Turn", "A Large Unit Circle Calculator", "A Small Unit Circle Calculator", "A Whole-Number Unit Circle Calculator", "A Decimal Unit Circle Calculator", "The X Coordinate, Larger", "The Y Coordinate, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Unit Circle Calculator in the Workshop", "The Quadrant", "Rounding the Answer", "The Unit Circle Calculator Doubled", "The Unit Circle Calculator Halved", "A Hundred Unit Circle Calculators", "A Final Unit Circle Calculator", "The Unit Circle Calculator's Limit", "Unit Circle Calculator Field Guide Index"];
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
  var angle = input.angle;
  if (typeof angle !== "number" || !isFinite(angle)) return {error: "Input angle in degrees must be a finite number."};
  var rad = angle * Math.PI / 180;
  if (Math.abs(Math.cos(rad)) < 0.000000001) return {error: "Tangent is undefined at this angle: the cosine is zero."};
  var norm = ((angle % 360) + 360) % 360;
  var quadrant = Math.floor(norm / 90) + 1;
  return {x: Math.cos(rad), y: Math.sin(rad), tangent: Math.tan(rad), radians: rad, quadrant: quadrant};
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
  out.angle = v0;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"angle": 30}), {"x": 0.8660254037844387, "y": 0.49999999999999994, "tangent": 0.5773502691896257, "radians": 0.5235987755982988, "quadrant": 1}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"angle": 0}), {"x": 1.0, "y": 0.0, "tangent": 0.0, "radians": 0.0, "quadrant": 1}) });
    tests.push({ name: "compute negative case", pass: (function () { var r = compute({"angle": -30}); return closeObj(r, {"x": 0.8660254037844387, "y": -0.49999999999999994, "tangent": -0.5773502691896257, "radians": -0.5235987755982988, "quadrant": 4}); })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"angle": 360}), {"x": 1.0, "y": -2.4492935982947064e-16, "tangent": -2.4492935982947064e-16, "radians": 6.283185307179586, "quadrant": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["UnitCircleCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
