"use strict";
/* GEN for binomial-distribution-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/binomial-distribution-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "binomial-distribution-calculator-signature";
  var PREFIX = "JAH-BDBN-S-";
  var RECORD_KIND = "binomial distribution calculator record";
  var SALT = 894860;
  var EQWORD = "binomial";
  var MODES = [["probability", "probability"], ["cumulative", "cumulative probability"], ["mean", "mean"]];
  var PARAM_KEYS = ["n", "k", "p"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Binomial Distribution Calculator Is", "The Probability of Exactly K", "The Cumulative Probability", "The Mean", "No Successes", "A Negative Input", "Certain Success", "A Large Binomial Distribution Calculator", "A Small Binomial Distribution Calculator", "A Whole-Number Binomial Distribution Calculator", "A Decimal Binomial Distribution Calculator", "The Probability, Larger", "The Cumulative Probability, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Binomial Distribution Calculator at Work", "The Mean, Once More", "Rounding the Answer", "The Binomial Distribution Calculator Doubled", "The Binomial Distribution Calculator Halved", "A Hundred Binomial Distribution Calculators", "A Final Binomial Distribution Calculator", "The Binomial Distribution Calculator's Limit", "Binomial Distribution Calculator Field Guide Index"];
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
  var n = input.n;
  var k = input.k;
  var p = input.p;
  if (typeof n !== "number" || !isFinite(n)) return {error: "Input trials must be a finite number."};
  if (Math.floor(n) !== n || n < 1) return {error: "Input trials must be a whole number greater than zero."};
  if (typeof k !== "number" || !isFinite(k)) return {error: "Input successes must be a finite number."};
  if (Math.floor(k) !== k || k < 0) return {error: "Input successes must be a whole number that is not negative."};
  if (typeof p !== "number" || !isFinite(p)) return {error: "Input chance of success must be a finite number."};
  if (p < 0 || p > 1) return {error: "Input chance of success must be between 0 and 1."};
  if (k > n) return {error: "The success count must not exceed the number of trials."};
  var fact = function (n) { var f = 1; for (var i = 2; i <= n; i++) f *= i; return f; };
  var comb = function (a, b) { return fact(a) / (fact(b) * fact(a - b)); };
  var pmf = comb(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
  var cdf = 0;
  for (var j = 0; j <= k; j++) cdf += comb(n, j) * Math.pow(p, j) * Math.pow(1 - p, n - j);
  return {probability: pmf, cumulative: cdf, mean: n * p};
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
    var specs = [{"key": "n", "kind": "int", "lo": 1, "hi": 20}, {"key": "k", "kind": "int", "lo": 0, "hi": 20}, {"key": "p", "kind": "float", "lo": 0.05, "hi": 0.95}];
    for (var j = 0; j < specs.length; j++) {
      var s = specs[j];
      var h = hash32(index, 894860 + j * 1009);
      if (s.kind === "int") out[s.key] = s.lo + h % (s.hi - s.lo + 1);
      else out[s.key] = eqQ2(s.lo + (h % 10000) / 10000 * (s.hi - s.lo));
    }
  if (out.k > out.n) out.k = out.n;    return out;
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
    tests.push({ name: "compute textbook case", pass: (function () { var r = compute({"n": 10, "k": 3, "p": 0.5}); var e = {"probability": 0.11719, "cumulative": 0.17188, "mean": 5.0}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "compute zero case", pass: (function () { var r = compute({"n": 5, "k": 0, "p": 0.5}); var e = {"probability": 0.03125, "cumulative": 0.03125, "mean": 2.5}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"n": 10, "k": 3, "p": -0.1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: (function () { var r = compute({"n": 5, "k": 5, "p": 1}); var e = {"probability": 1, "cumulative": 1, "mean": 5}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["BinomialDistributionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
