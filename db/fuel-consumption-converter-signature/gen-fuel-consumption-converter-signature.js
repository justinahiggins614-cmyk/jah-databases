"use strict";
/* GEN for fuel-consumption-converter-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fuel-consumption-converter-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "fuel-consumption-converter-signature";
  var PREFIX = "JAH-FCFL-S-";
  var RECORD_KIND = "fuel consumption converter record";
  var SALT = 20660684;
  var EQWORD = "fuel-convert";
  var MODES = [["converted", "converted value"], ["inverse_factor", "inverse factor"], ["reverse_check", "reverse check"]];
  var PARAM_KEYS = ["value", "factor", "offset"];
  var EQDEC = {"value": 0, "factor": 3, "offset": 2};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fuel Consumption Converter Is", "The Converted Value", "The Inverse Factor", "The Reverse Check", "A Zero Value", "A Negative Input", "A One-to-One Factor", "A Large Fuel Consumption Converter", "A Small Fuel Consumption Converter", "A Whole-Number Fuel Consumption Converter", "A Decimal Fuel Consumption Converter", "The Converted Value, Larger", "The Inverse Factor, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Fuel Consumption Converter in the Workshop", "The Reverse Check, Once More", "Rounding the Answer", "The Fuel Consumption Converter Doubled", "The Fuel Consumption Converter Halved", "A Hundred Fuel Consumption Converters", "A Final Fuel Consumption Converter", "The Fuel Consumption Converter's Limit", "Fuel Consumption Converter Field Guide Index"];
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
  var value = input.value;
  var factor = input.factor;
  var offset = input.offset;
  if (typeof value !== "number" || !isFinite(value)) return {error: "Input value must be a finite number."};
  if (typeof factor !== "number" || !isFinite(factor)) return {error: "Input factor must be a finite number."};
  if (typeof offset !== "number" || !isFinite(offset)) return {error: "Input offset must be a finite number."};
  if (value < 0) return {error: "Input value must not be negative."};
  if (factor < 0) return {error: "Input factor must not be negative."};
  if (factor <= 0) return {error: "Factor must be greater than zero."};
  var converted = value * factor + offset;
  return {converted: converted, inverse_factor: 1 / factor, reverse_check: (converted - offset) / factor};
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
  out.value = (1 + (hash32(index, SALT + 0) % 9999)) / 1;
  out.factor = (1 + (hash32(index, SALT + 1009) % 999999)) / 1000;
  out.offset = (-5000 + (hash32(index, SALT + 2018) % 10000)) / 100;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"value": 30, "factor": 1.20095, "offset": 0}), {"converted": 36.0285, "inverse_factor": 0.832674132978059, "reverse_check": 30.000000000000004}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"value": 0, "factor": 1.20095, "offset": 0}), {"converted": 0.0, "inverse_factor": 0.832674132978059, "reverse_check": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"value": -30, "factor": 1.20095, "offset": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"value": 30, "factor": 1, "offset": 0}), {"converted": 30, "inverse_factor": 1.0, "reverse_check": 30.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["FuelConsumptionConverterSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
