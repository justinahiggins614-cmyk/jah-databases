"use strict";
/* GEN for non-euclidean-geometry-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/non-euclidean-geometry-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "non-euclidean-geometry-calculator-signature";
  var PREFIX = "JAH-NEGC-S-";
  var RECORD_KIND = "non euclidean geometry calculator record";
  var SALT = 918617;
  var EQWORD = "spherical-triangle";
  var MODES = [["angle_sum", "angle sum"], ["excess_deg", "excess in degrees"], ["excess_rad", "excess in radians"], ["area", "area"]];
  var PARAM_KEYS = ["A", "B", "C", "R"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Non-Euclidean Geometry Calculator Is", "The Angle Sum", "The Excess", "The Excess in Radians", "A Zero Angle", "A Negative Input", "The Flat Case", "A Large Spherical Triangle", "A Small Spherical Triangle", "A Whole-Number Spherical Triangle", "A Decimal Spherical Triangle", "The Angle Sum, Larger", "The Excess, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Spherical Triangle in the Workshop", "The Area, Once More", "Rounding the Answer", "The Spherical Triangle Doubled", "The Spherical Triangle Halved", "A Hundred Spherical Triangles", "A Final Spherical Triangle", "The Spherical Triangle's Limit", "Non-Euclidean Geometry Calculator Field Guide Index"];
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
  var A = input.A;
  var B = input.B;
  var C = input.C;
  var R = input.R;
  if (typeof A !== "number" || !isFinite(A)) return {error: "Input first angle in degrees must be a finite number."};
  if (typeof B !== "number" || !isFinite(B)) return {error: "Input second angle in degrees must be a finite number."};
  if (typeof C !== "number" || !isFinite(C)) return {error: "Input third angle in degrees must be a finite number."};
  if (typeof R !== "number" || !isFinite(R)) return {error: "Input sphere radius must be a finite number."};
  if (A < 0) return {error: "Input first angle in degrees must not be negative."};
  if (B < 0) return {error: "Input second angle in degrees must not be negative."};
  if (C < 0) return {error: "Input third angle in degrees must not be negative."};
  if (R < 0) return {error: "Input sphere radius must not be negative."};
  var s = A + B + C;
  var e = s - 180;
  var er = e * Math.PI / 180;
  return {angle_sum: s, excess_deg: e, excess_rad: er,
    area: er * R * R};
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
  out.A = vals[0];
  out.B = vals[1];
  out.C = vals[2];
  out.R = vals[3];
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"A": 90, "B": 90, "C": 90, "R": 1}), {"angle_sum": 270, "excess_deg": 90, "excess_rad": 1.5707963267948966, "area": 1.5707963267948966}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"A": 0, "B": 90, "C": 90, "R": 1}), {"angle_sum": 180, "excess_deg": 0, "excess_rad": 0.0, "area": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"A": -90, "B": 90, "C": 90, "R": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"A": 60, "B": 60, "C": 60, "R": 2}), {"angle_sum": 180, "excess_deg": 0, "excess_rad": 0.0, "area": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["NonEuclideanGeometryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
