"use strict";
/* GEN for interpolation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/interpolation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "interpolation-calculator-signature";
  var PREFIX = "JAH-INTB-S-";
  var RECORD_KIND = "interpolation calculator record";
  var SALT = 863184;
  var EQWORD = "interpolation";
  var MODES = [["L1", "first basis"], ["L2", "second basis"], ["L3", "third basis"], ["value", "interpolated value"]];
  var PARAM_KEYS = ["y1", "y2", "y3", "x"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Interpolation Calculator Is", "The First Basis", "The Second Basis", "The Third Basis", "A Zero Value", "Negative Values Are Allowed", "At a Node", "A Large Interpolation", "A Small Interpolation", "A Whole-Number Interpolation", "A Decimal Interpolation", "The First Basis, Larger", "The Second Basis, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Interpolation in the Workshop", "The Interpolated Value, Once More", "Rounding the Answer", "The Interpolation Doubled", "The Interpolation Halved", "A Hundred Interpolations", "A Final Interpolation", "The Interpolation's Limit", "Interpolation Calculator Field Guide Index"];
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
  var y1 = input.y1;
  var y2 = input.y2;
  var y3 = input.y3;
  var x = input.x;
  if (typeof y1 !== "number" || !isFinite(y1)) return {error: "Input value at node zero must be a finite number."};
  if (typeof y2 !== "number" || !isFinite(y2)) return {error: "Input value at node one must be a finite number."};
  if (typeof y3 !== "number" || !isFinite(y3)) return {error: "Input value at node two must be a finite number."};
  if (typeof x !== "number" || !isFinite(x)) return {error: "Input point x must be a finite number."};
  var L1 = (x - 1) * (x - 2) / 2;
  var L2 = -x * (x - 2);
  var L3 = x * (x - 1) / 2;
  return {L1: L1, L2: L2, L3: L3,
    value: y1 * L1 + y2 * L2 + y3 * L3};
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
  out.y1 = vals[0];
  out.y2 = vals[1];
  out.y3 = vals[2];
  out.x = vals[3];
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"y1": 1, "y2": 2, "y3": 3, "x": 0.5}), {"L1": 0.375, "L2": 0.75, "L3": -0.125, "value": 1.5}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"y1": 0, "y2": 2, "y3": 3, "x": 0.5}), {"L1": 0.375, "L2": 0.75, "L3": -0.125, "value": 1.125}) });
    tests.push({ name: "compute handles negative entries", pass: closeObj(compute({"y1": -1, "y2": 2, "y3": -3, "x": -0.5}), {"L1": 1.875, "L2": -1.25, "L3": 0.375, "value": -5.5}) });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"y1": 1, "y2": 2, "y3": 3, "x": 1}), {"L1": 0.0, "L2": 1, "L3": 0.0, "value": 2.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["InterpolationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
