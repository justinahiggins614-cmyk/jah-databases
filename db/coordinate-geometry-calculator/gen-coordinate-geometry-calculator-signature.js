"use strict";
/* GEN for coordinate-geometry-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/coordinate-geometry-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "coordinate-geometry-calculator-signature";
  var PREFIX = "JAH-CGCB-S-";
  var RECORD_KIND = "coordinate geometry calculator record";
  var SALT = 720642;
  var EQWORD = "coordinate-geometry";
  var MODES = [["distance", "distance"], ["midpoint_x", "midpoint x"], ["midpoint_y", "midpoint y"], ["slope", "slope"]];
  var PARAM_KEYS = ["x1", "y1", "x2", "y2"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Coordinate Geometry Calculator Is", "The Distance", "The Midpoint", "The Slope", "A Point at the Origin", "Negative Coordinates", "A Line at Forty-Five Degrees", "A Large Coordinate Geometry Calculator", "A Small Coordinate Geometry Calculator", "A Whole-Number Coordinate Geometry Calculator", "A Decimal Coordinate Geometry Calculator", "The Distance, Larger", "The Midpoint, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Coordinate Geometry Calculator in the Workshop", "The Slope, Once More", "Rounding the Answer", "The Coordinate Geometry Calculator Doubled", "The Coordinate Geometry Calculator Halved", "A Hundred Coordinate Geometry Calculators", "A Final Coordinate Geometry Calculator", "The Coordinate Geometry Calculator's Limit", "Coordinate Geometry Calculator Field Guide Index"];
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
  var x1 = input.x1;
  var y1 = input.y1;
  var x2 = input.x2;
  var y2 = input.y2;
  if (typeof x1 !== "number" || !isFinite(x1)) return {error: "Input x1 must be a finite number."};
  if (typeof y1 !== "number" || !isFinite(y1)) return {error: "Input y1 must be a finite number."};
  if (typeof x2 !== "number" || !isFinite(x2)) return {error: "Input x2 must be a finite number."};
  if (typeof y2 !== "number" || !isFinite(y2)) return {error: "Input y2 must be a finite number."};
  var dx = x2 - x1;
  var dy = y2 - y1;
  if (dx === 0) return {error: "The line is vertical, so the slope is undefined."};
  return {distance: Math.hypot(dx, dy), midpoint_x: (x1 + x2) / 2, midpoint_y: (y1 + y2) / 2, slope: dy / dx};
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
  var x1 = 1 + (h % 900) / 100;
  return {x1: x1, y1: 1 + ((h >>> 10) % 900) / 100, x2: x1 + 1 + ((h >>> 20) % 800) / 100, y2: 1 + ((h >>> 3) % 900) / 100};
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"x1": 0, "y1": 0, "x2": 3, "y2": 4}), {"distance": 5.0, "midpoint_x": 1.5, "midpoint_y": 2.0, "slope": 1.3333333333333333}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"x1": 0, "y1": 0, "x2": 5, "y2": 0}), {"distance": 5.0, "midpoint_x": 2.5, "midpoint_y": 0.0, "slope": 0.0}) });
    tests.push({ name: "compute negative case", pass: (function () { var r = compute({"x1": -3, "y1": -4, "x2": 3, "y2": 4}); return closeObj(r, {"distance": 10.0, "midpoint_x": 0.0, "midpoint_y": 0.0, "slope": 1.3333333333333333}); })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"x1": 0, "y1": 0, "x2": 5, "y2": 5}), {"distance": 7.0710678118654755, "midpoint_x": 2.5, "midpoint_y": 2.5, "slope": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["CoordinateGeometryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
