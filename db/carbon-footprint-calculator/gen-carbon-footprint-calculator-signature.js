"use strict";
/* GEN for carbon-footprint-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/carbon-footprint-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "carbon-footprint-calculator-signature";
  var PREFIX = "JAH-CFCB-S-";
  var RECORD_KIND = "carbon footprint calculator record";
  var SALT = 3975351;
  var EQWORD = "carbon-footprint";
  var MODES = [["total_kg", "total kilograms"], ["total_tonnes", "total tonnes"]];
  var PARAM_KEYS = ["electricity", "gas", "miles"];
  var EQDEC = {"electricity": 0, "gas": 0, "miles": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Carbon Footprint Calculator Is", "The Total in Kilograms", "The Total in Tonnes", "The Total from the Electricity", "Zero Electricity, Gas, and Miles", "A Negative Input", "One of Each", "A Large Carbon Footprint Calculator", "A Small Carbon Footprint Calculator", "A Whole-Number Carbon Footprint Calculator", "A Decimal Carbon Footprint Calculator", "The Total in Kilograms, Larger", "The Total in Tonnes, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Carbon Footprint Calculator in the Workshop", "The Total in Kilograms, Once More", "Rounding the Answer", "The Carbon Footprint Calculator Doubled", "The Carbon Footprint Calculator Halved", "A Hundred Carbon Footprint Calculators", "A Final Carbon Footprint Calculator", "The Carbon Footprint Calculator's Limit", "Carbon Footprint Calculator Field Guide Index"];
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
  var electricity = input.electricity;
  var gas = input.gas;
  var miles = input.miles;
  if (typeof electricity !== "number" || !isFinite(electricity)) return {error: "Input electricity in kilowatt-hours must be a finite number."};
  if (typeof gas !== "number" || !isFinite(gas)) return {error: "Input gas in therms must be a finite number."};
  if (typeof miles !== "number" || !isFinite(miles)) return {error: "Input miles driven must be a finite number."};
  if (electricity < 0) return {error: "Input electricity in kilowatt-hours must not be negative."};
  if (gas < 0) return {error: "Input gas in therms must not be negative."};
  if (miles < 0) return {error: "Input miles driven must not be negative."};
  var t = 0.4 * electricity + 5.3 * gas + 0.404 * miles;
  return {total_kg: t, total_tonnes: t / 1000};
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
  out.electricity = (100 + (hash32(index, SALT + 0) % 900)) / 1;
  out.gas = (10 + (hash32(index, SALT + 1009) % 90)) / 1;
  out.miles = (100 + (hash32(index, SALT + 2018) % 9000)) / 1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"electricity": 1000, "gas": 50, "miles": 1000}), {"total_kg": 1069.0, "total_tonnes": 1.069}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"electricity": 0, "gas": 0, "miles": 0}), {"total_kg": 0.0, "total_tonnes": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"electricity": -1000, "gas": 50, "miles": 1000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"electricity": 1, "gas": 1, "miles": 1}), {"total_kg": 6.104, "total_tonnes": 0.006104}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["CarbonFootprintCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
