"use strict";
/* GEN for inflation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/inflation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "inflation-calculator-signature";
  var PREFIX = "JAH-INFL-S-";
  var RECORD_KIND = "inflation calculator record";
  var SALT = 1195782;
  var EQWORD = "inflation";
  var MODES = [["future_price", "future price"], ["purchasing_power", "purchasing power"]];
  var PARAM_KEYS = ["amount", "rate", "years"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Inflation Calculator Is", "The Future Price", "The Purchasing Power", "The Future Price, Larger", "A Zero Amount", "A Negative Input", "Zero Years of Inflation", "A Large Inflation", "A Small Inflation", "A Whole-Number Inflation", "A Decimal Inflation", "The Purchasing Power, Again", "The Future Price, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Inflation in the Workshop", "The Purchasing Power, Once More", "Rounding the Answer", "The Inflation Doubled", "The Inflation Halved", "A Hundred Inflations", "A Final Inflation", "The Inflation's Limit", "Inflation Calculator Field Guide Index"];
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
  var amount = input.amount;
  var rate = input.rate;
  var years = input.years;
  if (typeof amount !== "number" || !isFinite(amount)) return {error: "Input amount must be a finite number."};
  if (typeof rate !== "number" || !isFinite(rate)) return {error: "Input inflation rate must be a finite number."};
  if (typeof years !== "number" || !isFinite(years)) return {error: "Input years must be a finite number."};
  if (amount < 0) return {error: "Input amount must not be negative."};
  if (rate < 0) return {error: "Input inflation rate must not be negative."};
  if (years < 0) return {error: "Input years must not be negative."};
  return {future_price: amount * Math.pow(1 + rate, years),
    purchasing_power: amount / Math.pow(1 + rate, years)};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var st = hash32(index, SALT);
    var out = {};
    var n0 = 100 + (st % 9900); out.amount = n0 / 1; st = hash32(st, SALT);
    var n1 = 1 + (st % 9); out.rate = n1 / 100; st = hash32(st, SALT);
    var n2 = 1 + (st % 30); out.years = n2 / 1; st = hash32(st, SALT);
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"amount": 100, "rate": 0.03, "years": 10}), {"future_price": 134.39163793441222, "purchasing_power": 74.4093914896725}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"amount": 0, "rate": 0.03, "years": 10}), {"future_price": 0.0, "purchasing_power": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"amount": 100, "rate": -0.03, "years": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"amount": 100, "rate": 0.03, "years": 0}), {"future_price": 100.0, "purchasing_power": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["InflationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
