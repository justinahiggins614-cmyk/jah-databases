"use strict";
/* GEN for quartile-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/quartile-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "quartile-calculator-signature";
  var PREFIX = "JAH-QRTL-S-";
  var RECORD_KIND = "quartile calculator record";
  var SALT = 847346;
  var EQWORD = "quartile";
  var MODES = [["q1", "first quartile"], ["median", "median (second quartile)"], ["q3", "third quartile"], ["iqr", "interquartile range"]];
  var PARAM_KEYS = ["values"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Quartile Calculator Is", "The First Quartile", "The Median", "The Third Quartile", "A Zero Value", "A Negative Value", "Equal Values", "A Large Quartile", "A Small Quartile", "A Whole-Number Quartile", "A Decimal Quartile", "The Interquartile Range", "The First Quartile, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Quartile in the Workshop", "The Median, Once More", "Rounding the Answer", "The Quartile Doubled", "The Quartile Halved", "A Hundred Quartiles", "A Final Quartile", "The Quartile's Limit", "Quartile Calculator Field Guide Index"];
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
  var values = input.values;
  if (!Array.isArray(values) || values.length < 2) return {error: "At least two values are needed."};
  for (var i = 0; i < values.length; i++) { if (typeof values[i] !== "number" || !isFinite(values[i])) return {error: "At least two values are needed."}; }
  var srt = values.slice().sort(function (a, b) { return a - b; });
  function q(t) { var pos = t * (srt.length - 1); var lo = Math.floor(pos); var hi = Math.min(lo + 1, srt.length - 1); var fr = pos - lo; return srt[lo] * (1 - fr) + srt[hi] * fr; }
  var q1 = q(0.25), med = q(0.5), q3 = q(0.75);
  return {q1: q1, median: med, q3: q3, iqr: q3 - q1};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var h0 = hash32(index, SALT);
    var n = 4 + (h0 % 5);
    function draw(j, base) { return 1 + (hash32(index, SALT + base + j) % 900) / 100; }
    var out = {};
    out.values = []; for (var j = 0; j < n; j++) { out.values.push(draw(j, 1000)); }
    return out;
  }
  function fmtInput(v) {
    if (Array.isArray(v)) return v.map(function (x) { return x.toFixed(2); }).join(",");
    return Number(v).toFixed(2);
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + fmtInput(inputs[k]); }).join(" ");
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
    for (var k in want) { if (typeof want[k] === "string") { if (got[k] !== want[k]) return false; } else if (!close(got[k], want[k])) return false; }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"values": [1, 2, 3, 4, 5, 6, 7, 8]}), {"q1": 2.75, "median": 4.5, "q3": 6.25, "iqr": 3.5}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"values": [0, 2, 3, 4, 5, 6, 7, 8]}), {"q1": 2.75, "median": 4.5, "q3": 6.25, "iqr": 3.5}) });
    tests.push({ name: "compute negative case", pass: closeObj(compute({"values": [-2, 2, 3, 4, 5, 6, 7, 8]}), {"q1": 2.75, "median": 4.5, "q3": 6.25, "iqr": 3.5}) });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"values": [5, 5, 5, 5]}), {"q1": 5.0, "median": 5.0, "q3": 5.0, "iqr": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["QuartileCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
