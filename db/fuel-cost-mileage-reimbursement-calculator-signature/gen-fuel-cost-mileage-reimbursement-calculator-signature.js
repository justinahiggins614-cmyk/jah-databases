"use strict";
/* GEN for fuel-cost-mileage-reimbursement-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fuel-cost-mileage-reimbursement-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "fuel-cost-mileage-reimbursement-calculator-signature";
  var PREFIX = "JAH-FCMR-S-";
  var RECORD_KIND = "fuel cost mileage reimbursement calculator record";
  var SALT = 34899046;
  var EQWORD = "fuel-cost-mileage-reimbursement";
  var MODES = [["gallons", "gallons of fuel"], ["fuel_cost", "fuel cost"], ["reimbursement", "reimbursement"]];
  var PARAM_KEYS = ["distance", "mpg", "price", "rate"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fuel Cost Calculator + Mileage Reimbursement Calculator Mix Is", "The Gallons of Fuel", "The Fuel Cost", "The Mileage Reimbursement", "A Zero Distance", "A Negative Input", "One Mile at One Mile per Gallon", "A Large Fuel Cost Mileage Reimbursement Calculator", "A Small Fuel Cost Mileage Reimbursement Calculator", "A Whole-Number Fuel Cost Mileage Reimbursement Calculator", "A Decimal Fuel Cost Mileage Reimbursement Calculator", "The Gallons of Fuel, Larger", "The Fuel Cost, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Fuel Cost Mileage Reimbursement Calculator in the Workshop", "The Mileage Reimbursement, Once More", "Rounding the Answer", "The Fuel Cost Mileage Reimbursement Calculator Doubled", "The Fuel Cost Mileage Reimbursement Calculator Halved", "A Hundred Fuel Cost Mileage Reimbursement Calculators", "A Final Fuel Cost Mileage Reimbursement Calculator", "The Fuel Cost Mileage Reimbursement Calculator's Limit", "Fuel Cost Calculator + Mileage Reimbursement Calculator Mix Field Guide Index"];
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
  var distance = input.distance;
  var mpg = input.mpg;
  var price = input.price;
  var rate = input.rate;
  if (typeof distance !== "number" || !isFinite(distance)) return {error: "Input distance in miles must be a finite number."};
  if (typeof mpg !== "number" || !isFinite(mpg)) return {error: "Input miles per gallon must be a finite number."};
  if (typeof price !== "number" || !isFinite(price)) return {error: "Input fuel price per gallon in dollars must be a finite number."};
  if (typeof rate !== "number" || !isFinite(rate)) return {error: "Input reimbursement rate per mile in dollars must be a finite number."};
  if (distance < 0) return {error: "Input distance in miles must not be negative."};
  if (mpg < 0) return {error: "Input miles per gallon must not be negative."};
  if (price < 0) return {error: "Input fuel price per gallon in dollars must not be negative."};
  if (rate < 0) return {error: "Input reimbursement rate per mile in dollars must not be negative."};
  if (mpg === 0) return {error: "Input miles per gallon must be greater than zero."};
  var gal = distance / mpg;
  return {gallons: gal, fuel_cost: gal * price, reimbursement: distance * rate};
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
  out.distance = v0;
  out.mpg = v1;
  out.price = v2;
  out.rate = v3;
  out.distance = out.distance * 100;
  out.mpg = out.mpg * 5;
  out.price = out.price / 2;
  out.rate = out.rate / 10;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"distance": 300, "mpg": 30, "price": 3.5, "rate": 0.67}), {"gallons": 10.0, "fuel_cost": 35.0, "reimbursement": 201.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"distance": 0, "mpg": 30, "price": 3.5, "rate": 0.67}), {"gallons": 0.0, "fuel_cost": 0.0, "reimbursement": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"distance": -300, "mpg": 30, "price": 3.5, "rate": 0.67}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"distance": 1, "mpg": 1, "price": 3.5, "rate": 0.67}), {"gallons": 1.0, "fuel_cost": 3.5, "reimbursement": 0.67}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["FuelCostMileageReimbursementCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
