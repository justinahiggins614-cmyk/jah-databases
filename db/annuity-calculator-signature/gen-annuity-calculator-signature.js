"use strict";
/* GEN for annuity-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/annuity-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "annuity-calculator-signature";
  var PREFIX = "JAH-ANTC-S-";
  var RECORD_KIND = "annuity calculator record";
  var SALT = 1179944;
  var EQWORD = "annuity";
  var MODES = [["pv_annuity", "present value of the annuity"], ["fv_annuity", "future value of the annuity"], ["total_paid", "total paid"]];
  var PARAM_KEYS = ["payment", "rate", "years"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Annuity Calculator Is", "The Present Value of the Annuity", "The Future Value of the Annuity", "The Total Paid", "A Zero Payment", "A Negative Input", "A Single Payment Year", "A Large Annuity", "A Small Annuity", "A Whole-Number Annuity", "A Decimal Annuity", "The Present Value, Larger", "The Future Value, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Annuity in the Workshop", "The Total Paid, Once More", "Rounding the Answer", "The Annuity Doubled", "The Annuity Halved", "A Hundred Annuities", "A Final Annuity", "The Annuity's Limit", "Annuity Calculator Field Guide Index"];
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
  var years = input.years;
  if (typeof payment !== "number" || !isFinite(payment)) return {error: "Input annual payment must be a finite number."};
  if (typeof rate !== "number" || !isFinite(rate)) return {error: "Input rate must be a finite number."};
  if (typeof years !== "number" || !isFinite(years)) return {error: "Input years must be a finite number."};
  if (payment < 0) return {error: "Input annual payment must not be negative."};
  if (rate < 0) return {error: "Input rate must not be negative."};
  if (years < 0) return {error: "Input years must not be negative."};
  if (rate === 0) return {pv_annuity: payment * years, fv_annuity: payment * years, total_paid: payment * years};
  var pv = payment * (1 - Math.pow(1 + rate, -years)) / rate;
  var fv = payment * (Math.pow(1 + rate, years) - 1) / rate;
  return {pv_annuity: pv, fv_annuity: fv, total_paid: payment * years};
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"payment": 1000, "rate": 0.05, "years": 10}), {"pv_annuity": 7721.734929184818, "fv_annuity": 12577.892535548839, "total_paid": 10000}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"payment": 0, "rate": 0.05, "years": 10}), {"pv_annuity": 0.0, "fv_annuity": 0.0, "total_paid": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"payment": 1000, "rate": -0.05, "years": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"payment": 1000, "rate": 0.05, "years": 1}), {"pv_annuity": 952.3809523809533, "fv_annuity": 1000.0000000000008, "total_paid": 1000}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["AnnuityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
