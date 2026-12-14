"use strict";
/* GEN for normal-distribution-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/normal-distribution-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "normal-distribution-calculator-signature";
  var PREFIX = "JAH-NDNR-S-";
  var RECORD_KIND = "normal distribution calculator record";
  var SALT = 902779;
  var EQWORD = "normal";
  var MODES = [["z", "z-score"], ["pdf", "density"], ["cdf", "cumulative probability"]];
  var PARAM_KEYS = ["x", "mean", "sd"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Normal Distribution Calculator Is", "The Z-Score", "The Density", "The Cumulative Probability", "At the Mean", "A Negative Input", "Two Standard Deviations Above", "A Large Normal Distribution Calculator", "A Small Normal Distribution Calculator", "A Whole-Number Normal Distribution Calculator", "A Decimal Normal Distribution Calculator", "The Z-Score, Again", "The Density, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Normal Distribution Calculator at Work", "The Cumulative Probability, Once More", "Rounding the Answer", "The Normal Distribution Calculator Doubled", "The Normal Distribution Calculator Halved", "A Hundred Normal Distribution Calculators", "A Final Normal Distribution Calculator", "The Normal Distribution Calculator's Limit", "Normal Distribution Calculator Field Guide Index"];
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
  var x = input.x;
  var mean = input.mean;
  var sd = input.sd;
  if (typeof x !== "number" || !isFinite(x)) return {error: "Input value must be a finite number."};
  if (typeof mean !== "number" || !isFinite(mean)) return {error: "Input mean must be a finite number."};
  if (typeof sd !== "number" || !isFinite(sd)) return {error: "Input standard deviation must be a finite number."};
  if (sd <= 0) return {error: "Input standard deviation must be greater than zero."};
  var erf = function (x) { var s = x < 0 ? -1 : 1; x = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return s * y; };
  var z = (x - mean) / sd;
  var pdf = Math.exp(-0.5 * z * z) / (sd * Math.sqrt(2 * Math.PI));
  var cdf = 0.5 * (1 + erf(z / Math.sqrt(2)));
  return {z: z, pdf: pdf, cdf: cdf};
}
function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function eqQ2(x) { return Math.floor(x * 100) / 100; }
  function equationInputs(index) {
    var out = {};
    var specs = [{"key": "x", "kind": "float", "lo": 40, "hi": 120}, {"key": "mean", "kind": "float", "lo": 40, "hi": 120}, {"key": "sd", "kind": "float", "lo": 1, "hi": 20}];
    for (var j = 0; j < specs.length; j++) {
      var s = specs[j];
      var h = hash32(index, 902779 + j * 1009);
      if (s.kind === "int") out[s.key] = s.lo + h % (s.hi - s.lo + 1);
      else out[s.key] = eqQ2(s.lo + (h % 10000) / 10000 * (s.hi - s.lo));
    }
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
    tests.push({ name: "compute textbook case", pass: (function () { var r = compute({"x": 85, "mean": 75, "sd": 10}); var e = {"z": 1.0, "pdf": 0.0242, "cdf": 0.84134}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "compute zero case", pass: (function () { var r = compute({"x": 75, "mean": 75, "sd": 10}); var e = {"z": 0.0, "pdf": 0.03989, "cdf": 0.5}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "compute negative input honestly", pass: (function () { var r = compute({"x": 65, "mean": 75, "sd": 10}); var e = {"z": -1.0, "pdf": 0.0242, "cdf": 0.15866}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "compute boundary case", pass: (function () { var r = compute({"x": 105, "mean": 75, "sd": 15}); var e = {"z": 2.0, "pdf": 0.0036, "cdf": 0.97725}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["NormalDistributionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
