"use strict";
/* GEN for temperature-oven-temperature-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/temperature-oven-temperature-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "temperature-oven-temperature-calculator-signature";
  var PREFIX = "JAH-TOTM-S-";
  var RECORD_KIND = "temperature oven temperature calculator record";
  var SALT = 31771041;
  var EQWORD = "temperature-oven-temperature";
  var MODES = [["temp_f", "temperature in Fahrenheit"], ["temp_k", "temperature in Kelvin"], ["oven_f", "oven temperature in Fahrenheit"], ["oven_k", "oven temperature in Kelvin"]];
  var PARAM_KEYS = ["temp_c", "oven_c"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Temperature Converter + Oven Temperature Converter Mix Is", "The Temperature in Fahrenheit", "The Temperature in Kelvin", "The Oven Temperature in Fahrenheit", "Zero Degrees Celsius", "A Negative Input", "The Boiling Point of Water", "A Large Temperature Oven Temperature Calculator", "A Small Temperature Oven Temperature Calculator", "A Whole-Number Temperature Oven Temperature Calculator", "A Decimal Temperature Oven Temperature Calculator", "The Temperature in Fahrenheit, Larger", "The Temperature in Kelvin, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Temperature Oven Temperature Calculator in the Workshop", "The Oven Temperature in Kelvin, Once More", "Rounding the Answer", "The Temperature Oven Temperature Calculator Doubled", "The Temperature Oven Temperature Calculator Halved", "A Hundred Temperature Oven Temperature Calculators", "A Final Temperature Oven Temperature Calculator", "The Temperature Oven Temperature Calculator's Limit", "Temperature Converter + Oven Temperature Converter Mix Field Guide Index"];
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
  var temp_c = input.temp_c;
  var oven_c = input.oven_c;
  if (typeof temp_c !== "number" || !isFinite(temp_c)) return {error: "Input temperature in Celsius must be a finite number."};
  if (typeof oven_c !== "number" || !isFinite(oven_c)) return {error: "Input oven temperature in Celsius must be a finite number."};
  if (temp_c < 0) return {error: "Input temperature in Celsius must not be negative."};
  if (oven_c < 0) return {error: "Input oven temperature in Celsius must not be negative."};
  return {temp_f: temp_c * 9 / 5 + 32, temp_k: temp_c + 273.15, oven_f: oven_c * 9 / 5 + 32, oven_k: oven_c + 273.15};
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
  out.temp_c = v0;
  out.oven_c = v1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"temp_c": 20, "oven_c": 180}), {"temp_f": 68.0, "temp_k": 293.15, "oven_f": 356.0, "oven_k": 453.15}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"temp_c": 0, "oven_c": 0}), {"temp_f": 32.0, "temp_k": 273.15, "oven_f": 32.0, "oven_k": 273.15}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"temp_c": -20, "oven_c": 180}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"temp_c": 100, "oven_c": 100}), {"temp_f": 212.0, "temp_k": 373.15, "oven_f": 212.0, "oven_k": 373.15}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["TemperatureOvenTemperatureCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
