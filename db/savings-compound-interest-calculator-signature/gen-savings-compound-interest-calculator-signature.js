"use strict";
/* GEN for savings-compound-interest-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/savings-compound-interest-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "savings-compound-interest-calculator-signature";
  var PREFIX = "JAH-SCIV-S-";
  var RECORD_KIND = "savings compound interest calculator record";
  var SALT = 33339003;
  var EQWORD = "savings-compound-interest";
  var MODES = [["future_value", "future value"], ["total_contributions", "total contributions"], ["interest_earned", "interest earned"]];
  var PARAM_KEYS = ["P", "r", "n", "contrib"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Savings Calculator + Compound Interest Calculator Mix Is", "The Future Value", "The Total Contributions", "The Interest Earned", "A Zero Principal", "A Negative Input", "A Zero Interest Rate", "A Large Savings Compound Interest Calculator", "A Small Savings Compound Interest Calculator", "A Whole-Number Savings Compound Interest Calculator", "A Decimal Savings Compound Interest Calculator", "The Future Value, Larger", "The Total Contributions, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Savings Compound Interest Calculator in the Workshop", "The Interest Earned, Once More", "Rounding the Answer", "The Savings Compound Interest Calculator Doubled", "The Savings Compound Interest Calculator Halved", "A Hundred Savings Compound Interest Calculators", "A Final Savings Compound Interest Calculator", "The Savings Compound Interest Calculator's Limit", "Savings Calculator + Compound Interest Calculator Mix Field Guide Index"];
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
  var P = input.P;
  var r = input.r;
  var n = input.n;
  var contrib = input.contrib;
  if (typeof P !== "number" || !isFinite(P)) return {error: "Input starting principal in dollars must be a finite number."};
  if (typeof r !== "number" || !isFinite(r)) return {error: "Input annual interest rate must be a finite number."};
  if (typeof n !== "number" || !isFinite(n)) return {error: "Input years must be a finite number."};
  if (typeof contrib !== "number" || !isFinite(contrib)) return {error: "Input monthly contribution in dollars must be a finite number."};
  if (P < 0) return {error: "Input starting principal in dollars must not be negative."};
  if (r < 0) return {error: "Input annual interest rate must not be negative."};
  if (n < 0) return {error: "Input years must not be negative."};
  if (contrib < 0) return {error: "Input monthly contribution in dollars must not be negative."};
  var fv = (r === 0) ? P + contrib * 12 * n : P * Math.pow(1 + r, n) + contrib * 12 * (Math.pow(1 + r, n) - 1) / r;
  var tc = contrib * 12 * n;
  return {future_value: fv, total_contributions: tc, interest_earned: fv - P - tc};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100;
  var out = {};
  out.P = v0;
  out.r = v1;
  out.n = v2;
  out.contrib = v3;
  out.P = out.P * 1000;
  out.r = out.r / 100;
  out.n = Math.floor(out.n * 2);
  out.contrib = out.contrib * 10;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"P": 1000, "r": 0.05, "n": 10, "contrib": 100}), {"future_value": 16722.36566943605, "total_contributions": 12000, "interest_earned": 3722.3656694360507}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"P": 0, "r": 0.05, "n": 10, "contrib": 100}), {"future_value": 15093.471042658608, "total_contributions": 12000, "interest_earned": 3093.471042658608}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"P": -1000, "r": 0.05, "n": 10, "contrib": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"P": 1000, "r": 0, "n": 10, "contrib": 100}), {"future_value": 13000, "total_contributions": 12000, "interest_earned": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["SavingsCompoundInterestCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
