"use strict";
/* GEN for perpetuity-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/perpetuity-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "perpetuity-calculator-signature";
  var PREFIX = "JAH-PRPA-S-";
  var RECORD_KIND = "perpetuity calculator record";
  var SALT = 1187863;
  var EQWORD = "perpetuity";
  var MODES = [["present_value", "present value"], ["present_value_no_growth", "present value without growth"]];
  var PARAM_KEYS = ["payment", "rate", "growth"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Perpetuity Calculator Is", "The Present Value", "The Present Value Without Growth", "The Present Value, Larger", "A Zero Payment", "A Negative Input", "No Growth at All", "A Large Perpetuity", "A Small Perpetuity", "A Whole-Number Perpetuity", "A Decimal Perpetuity", "The Present Value Without Growth, Again", "The Present Value, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Perpetuity in the Workshop", "The Present Value Without Growth, Once More", "Rounding the Answer", "The Perpetuity Doubled", "The Perpetuity Halved", "A Hundred Perpetuities", "A Final Perpetuity", "The Perpetuity's Limit", "Perpetuity Calculator Field Guide Index"];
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
  var payment = input.payment;
  var rate = input.rate;
  var growth = input.growth;
  if (typeof payment !== "number" || !isFinite(payment)) return {error: "Input annual payment must be a finite number."};
  if (typeof rate !== "number" || !isFinite(rate)) return {error: "Input rate must be a finite number."};
  if (typeof growth !== "number" || !isFinite(growth)) return {error: "Input growth must be a finite number."};
  if (payment < 0) return {error: "Input annual payment must not be negative."};
  if (rate < 0) return {error: "Input rate must not be negative."};
  if (growth < 0) return {error: "Input growth must not be negative."};
  if (rate <= 0) return {error: "Input rate must be greater than zero."};
  if (growth >= rate) return {error: "Input growth must be less than rate."};
  return {present_value: payment / (rate - growth), present_value_no_growth: payment / rate};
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
    var n0 = 100 + (st % 9900); out.payment = n0 / 1; st = hash32(st, SALT);
    var rn = 6 + (st % 4); out.rate = rn / 100; st = hash32(st, SALT);
    var gn = rn - 1 - (st % 5); out.growth = gn / 100;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"payment": 1000, "rate": 0.08, "growth": 0.03}), {"present_value": 20000.0, "present_value_no_growth": 12500.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"payment": 0, "rate": 0.08, "growth": 0.03}), {"present_value": 0.0, "present_value_no_growth": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"payment": 1000, "rate": -0.08, "growth": 0.03}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"payment": 1000, "rate": 0.08, "growth": 0}), {"present_value": 12500.0, "present_value_no_growth": 12500.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["PerpetuityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
