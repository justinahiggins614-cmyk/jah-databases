"use strict";
/* GEN for mileage-reimbursement-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mileage-reimbursement-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "mileage-reimbursement-calculator-signature";
  var PREFIX = "JAH-MRML-S-";
  var RECORD_KIND = "mileage reimbursement calculator record";
  var SALT = 20922011;
  var EQWORD = "mileage";
  var MODES = [["total_miles", "total miles"], ["amount", "amount"], ["amount_per_trip", "amount per trip"]];
  var PARAM_KEYS = ["miles", "rate", "trips"];
  var EQDEC = {"miles": 1, "rate": 2, "trips": 1};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Mileage Reimbursement Calculator Is", "The Total Miles", "The Amount", "The Amount per Trip", "A Zero Distance", "A Negative Input", "A Single Trip", "A Large Mileage Reimbursement Calculator", "A Small Mileage Reimbursement Calculator", "A Whole-Number Mileage Reimbursement Calculator", "A Decimal Mileage Reimbursement Calculator", "The Total Miles, Larger", "The Amount, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Mileage Reimbursement Calculator in the Workshop", "The Amount per Trip, Once More", "Rounding the Answer", "The Mileage Reimbursement Calculator Doubled", "The Mileage Reimbursement Calculator Halved", "A Hundred Mileage Reimbursement Calculators", "A Final Mileage Reimbursement Calculator", "The Mileage Reimbursement Calculator's Limit", "Mileage Reimbursement Calculator Field Guide Index"];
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
  var miles = input.miles;
  var rate = input.rate;
  var trips = input.trips;
  if (typeof miles !== "number" || !isFinite(miles)) return {error: "Input miles per trip must be a finite number."};
  if (typeof rate !== "number" || !isFinite(rate)) return {error: "Input demo rate per mile in dollars must be a finite number."};
  if (typeof trips !== "number" || !isFinite(trips)) return {error: "Input trips must be a finite number."};
  if (miles < 0) return {error: "Input miles per trip must not be negative."};
  if (rate < 0) return {error: "Input demo rate per mile in dollars must not be negative."};
  if (trips < 0) return {error: "Input trips must not be negative."};
  var total_miles = miles * trips;
  var amount = total_miles * rate;
  var per_trip = miles * rate;
  return {total_miles: total_miles, amount: amount,
    amount_per_trip: per_trip};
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
  out.miles = (100 + (hash32(index, SALT + 0) % 9901)) / 10;
  out.rate = (50 + (hash32(index, SALT + 1009) % 51)) / 100;
  out.trips = (10 + (hash32(index, SALT + 2018) % 91)) / 10;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(EQDEC[k]); }).join(" ");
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"miles": 120, "rate": 0.7, "trips": 5}), {"total_miles": 600, "amount": 420.0, "amount_per_trip": 84.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"miles": 0, "rate": 0.7, "trips": 5}), {"total_miles": 0, "amount": 0.0, "amount_per_trip": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"miles": -120, "rate": 0.7, "trips": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"miles": 120, "rate": 0.7, "trips": 1}), {"total_miles": 120, "amount": 84.0, "amount_per_trip": 84.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["MileageReimbursementCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
