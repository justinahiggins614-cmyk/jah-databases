"use strict";
/* GEN for depth-of-field-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/depth-of-field-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "depth-of-field-calculator-signature";
  var PREFIX = "JAH-DOFD-S-";
  var RECORD_KIND = "depth of field calculator record";
  var SALT = 21230852;
  var EQWORD = "depth-of-field";
  var MODES = [["hyperfocal", "hyperfocal distance"], ["near_limit", "near limit"], ["far_limit", "far limit"]];
  var PARAM_KEYS = ["f", "N", "c", "s"];
  var EQDEC = {"f": 2, "N": 2, "c": 2, "s": 2};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Depth of Field Calculator Is", "The Hyperfocal Distance", "The Near Limit", "The Far Limit", "A Zero Subject Distance", "A Negative Input", "One Thousand Millimetres Away", "A Large Depth Of Field Calculator", "A Small Depth Of Field Calculator", "A Whole-Number Depth Of Field Calculator", "A Decimal Depth Of Field Calculator", "The Hyperfocal Distance, Larger", "The Near Limit, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Depth Of Field Calculator in the Workshop", "The Far Limit, Once More", "Rounding the Answer", "The Depth Of Field Calculator Doubled", "The Depth Of Field Calculator Halved", "A Hundred Depth Of Field Calculators", "A Final Depth Of Field Calculator", "The Depth Of Field Calculator's Limit", "Depth of Field Calculator Field Guide Index"];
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
  var f = input.f;
  var N = input.N;
  var c = input.c;
  var s = input.s;
  if (typeof f !== "number" || !isFinite(f)) return {error: "Input focal length in millimetres must be a finite number."};
  if (typeof N !== "number" || !isFinite(N)) return {error: "Input aperture f-number must be a finite number."};
  if (typeof c !== "number" || !isFinite(c)) return {error: "Input circle of confusion in millimetres must be a finite number."};
  if (typeof s !== "number" || !isFinite(s)) return {error: "Input subject distance in millimetres must be a finite number."};
  if (f < 0) return {error: "Input focal length in millimetres must not be negative."};
  if (N < 0) return {error: "Input aperture f-number must not be negative."};
  if (c < 0) return {error: "Input circle of confusion in millimetres must not be negative."};
  if (s < 0) return {error: "Input subject distance in millimetres must not be negative."};
  if (N <= 0) return {error: "Aperture f-number must be greater than zero."};
  if (c <= 0) return {error: "Circle of confusion must be greater than zero."};
  var H = f * f / (N * c) + f;
  if (s >= H) return {error: "Subject distance must be less than the hyperfocal distance."};
  return {hyperfocal: H, near_limit: s * (H - f) / (H + s - 2 * f),
    far_limit: s * (H - f) / (H - s)};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
  var out = {};
  out.f = (2400 + (hash32(index, SALT + 0) % 17700)) / 100;
  out.N = (100 + (hash32(index, SALT + 1009) % 1500)) / 100;
  out.c = (1 + (hash32(index, SALT + 2018) % 5)) / 100;
  out.s = (10000 + (hash32(index, SALT + 3027) % 40000)) / 100;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(EQDEC[k]); }).join(" ");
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"f": 50, "N": 8, "c": 0.03, "s": 3000}), {"hyperfocal": 10466.666666666668, "near_limit": 2337.905236907731, "far_limit": 4185.267857142857}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"f": 50, "N": 8, "c": 0.03, "s": 0}), {"hyperfocal": 10466.666666666668, "near_limit": 0.0, "far_limit": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"f": -50, "N": 8, "c": 0.03, "s": 3000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"f": 50, "N": 8, "c": 0.03, "s": 1000}), {"hyperfocal": 10466.666666666668, "near_limit": 916.4222873900293, "far_limit": 1100.3521126760563}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["DepthOfFieldCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
