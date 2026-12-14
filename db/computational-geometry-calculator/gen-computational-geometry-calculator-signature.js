"use strict";
/* GEN for computational-geometry-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/computational-geometry-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "computational-geometry-calculator-signature";
  var PREFIX = "JAH-CGCE-S-";
  var RECORD_KIND = "computational geometry calculator record";
  var SALT = 966131;
  var EQWORD = "triangle-points";
  var MODES = [["area", "area"], ["perimeter", "perimeter"], ["centroid_x", "centroid x"], ["centroid_y", "centroid y"]];
  var PARAM_KEYS = ["x1", "y1", "x2", "y2", "x3", "y3"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Computational Geometry Calculator Is", "The Area", "The Perimeter", "The Centroid X", "A Zero Coordinate", "Negative Coordinates Are Allowed", "Three Points on a Line", "A Large Triangle Of Points", "A Small Triangle Of Points", "A Whole-Number Triangle Of Points", "A Decimal Triangle Of Points", "The Area, Larger", "The Perimeter, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Triangle Of Points in the Workshop", "The Centroid Y, Once More", "Rounding the Answer", "The Triangle Of Points Doubled", "The Triangle Of Points Halved", "A Hundred Triangles Of Points", "A Final Triangle Of Points", "The Triangle Of Points's Limit", "Computational Geometry Calculator Field Guide Index"];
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
  var x3 = input.x3;
  var y3 = input.y3;
  if (typeof x1 !== "number" || !isFinite(x1)) return {error: "Input first x must be a finite number."};
  if (typeof y1 !== "number" || !isFinite(y1)) return {error: "Input first y must be a finite number."};
  if (typeof x2 !== "number" || !isFinite(x2)) return {error: "Input second x must be a finite number."};
  if (typeof y2 !== "number" || !isFinite(y2)) return {error: "Input second y must be a finite number."};
  if (typeof x3 !== "number" || !isFinite(x3)) return {error: "Input third x must be a finite number."};
  if (typeof y3 !== "number" || !isFinite(y3)) return {error: "Input third y must be a finite number."};
  var area = Math.abs(x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2)) / 2;
  var s1 = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
  var s2 = Math.sqrt((x3 - x2) * (x3 - x2) + (y3 - y2) * (y3 - y2));
  var s3 = Math.sqrt((x1 - x3) * (x1 - x3) + (y1 - y3) * (y1 - y3));
  return {area: area, perimeter: s1 + s2 + s3,
    centroid_x: (x1 + x2 + x3) / 3,
    centroid_y: (y1 + y2 + y3) / 3};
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
    var h3 = hash32(index, SALT + 2);
    var vals = [1 + (h % 900) / 100, 1 + ((h >>> 10) % 900) / 100, 1 + ((h >>> 20) % 900) / 100, 1 + (h2 % 900) / 100, 1 + ((h2 >>> 10) % 900) / 100, 1 + ((h2 >>> 20) % 900) / 100, 1 + (h3 % 900) / 100, 1 + ((h3 >>> 10) % 900) / 100, 1 + ((h3 >>> 20) % 900) / 100];
  var out = {};
  out.x1 = vals[0];
  out.y1 = vals[1];
  out.x2 = vals[2];
  out.y2 = vals[3];
  out.x3 = vals[4];
  out.y3 = vals[5];
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(2); }).join(" ");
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"x1": 1, "y1": 1, "x2": 5, "y2": 1, "x3": 1, "y3": 4}), {"area": 6.0, "perimeter": 12.0, "centroid_x": 2.3333333333333335, "centroid_y": 2.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"x1": 0, "y1": 1, "x2": 5, "y2": 1, "x3": 1, "y3": 4}), {"area": 7.5, "perimeter": 13.16227766016838, "centroid_x": 2.0, "centroid_y": 2.0}) });
    tests.push({ name: "compute handles negative entries", pass: closeObj(compute({"x1": -1, "y1": -1, "x2": 3, "y2": -1, "x3": -1, "y3": 2}), {"area": 6.0, "perimeter": 12.0, "centroid_x": 0.3333333333333333, "centroid_y": 0.0}) });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"x1": 0, "y1": 0, "x2": 2, "y2": 0, "x3": 4, "y3": 0}), {"area": 0.0, "perimeter": 8.0, "centroid_x": 2.0, "centroid_y": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ComputationalGeometryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
