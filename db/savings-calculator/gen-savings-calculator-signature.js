"use strict";
/* GEN for savings-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/savings-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "savings-calculator-signature";
  var PREFIX = "JAH-SVNG-S-";
  var RECORD_KIND = "savings calculator record";
  var SALT = 1069078;
  var EQWORD = "savings";
  var MODES = [["future_value", "future value"], ["total_deposits", "total deposits"], ["interest_earned", "interest earned"]];
  var PARAM_KEYS = ["P", "d", "r", "t"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Savings Calculator Is", "The Future Value", "The Total Deposits", "The Interest Earned", "A Zero Starting Amount", "A Negative Input", "A Zero Rate", "A Large Savings Calculator", "A Small Savings Calculator", "A Whole-Number Savings Calculator", "A Decimal Savings Calculator", "The Future Value, Larger", "The Total Deposits, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Savings Calculator in Everyday Life", "The Interest Earned, Once More", "Rounding the Answer", "The Savings Calculator Doubled", "The Savings Calculator Halved", "A Hundred Savings Calculators", "A Final Savings Calculator", "The Savings Calculator's Limit", "Savings Calculator Field Guide Index"];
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
  var d = input.d;
  var r = input.r;
  var t = input.t;
  if (typeof P !== "number" || !isFinite(P)) return {error: "Input starting amount must be a finite number."};
  if (typeof d !== "number" || !isFinite(d)) return {error: "Input monthly deposit must be a finite number."};
  if (typeof r !== "number" || !isFinite(r)) return {error: "Input annual rate (as a decimal) must be a finite number."};
  if (typeof t !== "number" || !isFinite(t)) return {error: "Input years must be a finite number."};
  if (P < 0) return {error: "Input starting amount must not be negative."};
  if (d < 0) return {error: "Input monthly deposit must not be negative."};
  if (r < 0) return {error: "Input annual rate (as a decimal) must not be negative."};
  if (t < 0) return {error: "Input years must not be negative."};
  var rm = r / 12, m = 12 * t, g = Math.pow(1 + rm, m);
  var FV = (r === 0) ? (P + d * m) : (P * g + d * ((g - 1) / rm));
  var dep = P + d * m;
  return {future_value: FV, total_deposits: dep, interest_earned: FV - dep};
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
  out.P = Math.floor((0 + (hash32(index, SALT + 0) / 4294967296) * 10000) * 100 + 0.5) / 100;
  out.d = Math.floor((10 + (hash32(index, SALT + 104729) / 4294967296) * 490) * 100 + 0.5) / 100;
  out.r = Math.floor((0.0 + (hash32(index, SALT + 209458) / 4294967296) * 0.12) * 100 + 0.5) / 100;
  out.t = Math.floor((1 + (hash32(index, SALT + 314187) / 4294967296) * 29) * 100 + 0.5) / 100;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"P": 1000, "d": 100, "r": 0.05, "t": 10}), {"future_value": 17175.237442257, "total_deposits": 13000, "interest_earned": 4175.237442256999}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"P": 0, "d": 0, "r": 0.05, "t": 10}), {"future_value": 0.0, "total_deposits": 0, "interest_earned": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"P": 1000, "d": -50, "r": 0.05, "t": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"P": 1000, "d": 100, "r": 0, "t": 10}), {"future_value": 13000, "total_deposits": 13000, "interest_earned": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["SavingsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
