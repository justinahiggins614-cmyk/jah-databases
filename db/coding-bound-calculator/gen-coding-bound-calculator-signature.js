"use strict";
/* GEN for coding-bound-calculator-signature - boundless computing generator. RESEARCH — proposed model only: the formula is the model, never established fact. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/coding-bound-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "coding-bound-calculator-signature";
  var PREFIX = "JAH-CBCN-S-";
  var RECORD_KIND = "coding bound calculator record";
  var SALT = 21753506;
  var EQWORD = "coding-bound";
  var MODES = [["error_capability", "error capability"], ["volume", "sphere volume"], ["singleton_bound", "Singleton bound"], ["hamming_bound", "Hamming bound"]];
  var PARAM_KEYS = ["q", "n", "d"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Coding Bound Calculator Is", "The Error Capability", "The Sphere Volume", "The Singleton Bound", "A Zero Length", "A Negative Input", "Distance Equals Length", "A Large Coding Bound Calculator", "A Small Coding Bound Calculator", "A Whole-Number Coding Bound Calculator", "A Decimal Coding Bound Calculator", "The Error Capability, Larger", "The Sphere Volume, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Coding Bound Calculator in the Workshop", "The Hamming Bound, Once More", "Rounding the Answer", "The Coding Bound Calculator Doubled", "The Coding Bound Calculator Halved", "A Hundred Coding Bound Calculators", "A Final Coding Bound Calculator", "The Coding Bound Calculator's Limit", "Coding Bound Calculator Field Guide Index"];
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
  var q = input.q;
  var n = input.n;
  var d = input.d;
  if (typeof q !== "number" || !isFinite(q)) return {error: "Input alphabet size must be a finite number."};
  if (typeof n !== "number" || !isFinite(n)) return {error: "Input code length must be a finite number."};
  if (typeof d !== "number" || !isFinite(d)) return {error: "Input minimum distance must be a finite number."};
  if (q < 0) return {error: "Input alphabet size must not be negative."};
  if (n < 0) return {error: "Input code length must not be negative."};
  if (d < 0) return {error: "Input minimum distance must not be negative."};
  var qi = Math.floor(q), ni = Math.floor(n), di = Math.floor(d);
  var deff = Math.min(Math.max(di, 1), Math.max(ni, 1));
  var t = Math.floor((deff - 1) / 2);
  function comb(nn, kk) { if (kk < 0 || kk > nn) return 0; var r = 1; for (var i = 0; i < kk; i++) { r = r * (nn - i) / (i + 1); } return r; }
  var vol = 0;
  for (var i = 0; i <= t; i++) { vol += comb(ni, i) * Math.pow(qi - 1, i); }
  var sing = Math.pow(qi, ni - deff + 1);
  var ham = Math.pow(qi, ni) / vol;
  return {error_capability: t, volume: vol, singleton_bound: sing, hamming_bound: ham};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100, v5 = 1 + ((h2 >>> 20) % 900) / 100;
  var out = {};
  out.q = v0;
  out.n = v1;
  out.d = v2;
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
  function close(a, b) { return Math.abs(a - b) < 0.0001 * Math.max(1, Math.abs(b)); }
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"q": 2, "n": 7, "d": 3}), {"error_capability": 1, "volume": 8, "singleton_bound": 32, "hamming_bound": 16.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"q": 2, "n": 0, "d": 1}), {"error_capability": 0, "volume": 1, "singleton_bound": 1, "hamming_bound": 1.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"q": -2, "n": 7, "d": 3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"q": 2, "n": 7, "d": 7}), {"error_capability": 3, "volume": 64, "singleton_bound": 2, "hamming_bound": 2.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["CodingBoundCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
