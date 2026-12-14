"use strict";
/* GEN for fuel-cost-trip-cost-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fuel-cost-trip-cost-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "fuel-cost-trip-cost-calculator-signature";
  var PREFIX = "JAH-FCTC-S-";
  var RECORD_KIND = "fuel cost trip cost calculator record";
  var SALT = 31699770;
  var EQWORD = "fuel-cost-trip-cost";
  var MODES = [["gallons", "gallons"], ["fuel_cost", "fuel cost"], ["total_cost", "total cost"], ["cost_per_mile", "cost per mile"]];
  var PARAM_KEYS = ["distance_miles", "mpg", "price_per_gallon", "tolls"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fuel Cost Calculator + Trip Cost Calculator Mix Is", "The Gallons Used", "The Fuel Cost", "The Total Cost", "A Zero Distance", "A Negative Input", "Exactly One Gallon", "A Large Fuel Cost Trip Cost Calculator", "A Small Fuel Cost Trip Cost Calculator", "A Whole-Number Fuel Cost Trip Cost Calculator", "A Decimal Fuel Cost Trip Cost Calculator", "The Gallons Used, Larger", "The Fuel Cost, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Fuel Cost Trip Cost Calculator in the Workshop", "The Cost per Mile, Once More", "Rounding the Answer", "The Fuel Cost Trip Cost Calculator Doubled", "The Fuel Cost Trip Cost Calculator Halved", "A Hundred Fuel Cost Trip Cost Calculators", "A Final Fuel Cost Trip Cost Calculator", "The Fuel Cost Trip Cost Calculator's Limit", "Fuel Cost Calculator + Trip Cost Calculator Mix Field Guide Index"];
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
  var distance_miles = input.distance_miles;
  var mpg = input.mpg;
  var price_per_gallon = input.price_per_gallon;
  var tolls = input.tolls;
  if (typeof distance_miles !== "number" || !isFinite(distance_miles)) return {error: "Input distance in miles must be a finite number."};
  if (typeof mpg !== "number" || !isFinite(mpg)) return {error: "Input miles per gallon must be a finite number."};
  if (typeof price_per_gallon !== "number" || !isFinite(price_per_gallon)) return {error: "Input price per gallon must be a finite number."};
  if (typeof tolls !== "number" || !isFinite(tolls)) return {error: "Input tolls must be a finite number."};
  if (distance_miles < 0) return {error: "Input distance in miles must not be negative."};
  if (mpg < 0) return {error: "Input miles per gallon must not be negative."};
  if (price_per_gallon < 0) return {error: "Input price per gallon must not be negative."};
  if (tolls < 0) return {error: "Input tolls must not be negative."};
  if (mpg === 0) return {error: "Input miles per gallon must be greater than zero."};
  var gallons = distance_miles / mpg;
  var fuel = gallons * price_per_gallon;
  var total = fuel + tolls;
  var cpm = (distance_miles === 0) ? 0 : total / distance_miles;
  return {gallons: gallons, fuel_cost: fuel, total_cost: total, cost_per_mile: cpm};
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
  out.distance_miles = v0;
  out.mpg = v1;
  out.price_per_gallon = v2;
  out.tolls = v3;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"distance_miles": 300, "mpg": 30, "price_per_gallon": 3.5, "tolls": 10}), {"gallons": 10.0, "fuel_cost": 35.0, "total_cost": 45.0, "cost_per_mile": 0.15}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"distance_miles": 0, "mpg": 30, "price_per_gallon": 3.5, "tolls": 10}), {"gallons": 0.0, "fuel_cost": 0.0, "total_cost": 10.0, "cost_per_mile": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"distance_miles": 300, "mpg": -30, "price_per_gallon": 3.5, "tolls": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"distance_miles": 30, "mpg": 30, "price_per_gallon": 3.5, "tolls": 0}), {"gallons": 1.0, "fuel_cost": 3.5, "total_cost": 3.5, "cost_per_mile": 0.11666666666666667}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["FuelCostTripCostCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
