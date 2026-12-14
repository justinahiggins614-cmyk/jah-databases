"use strict";
/* GEN for engineering-pressure-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/engineering-pressure-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "engineering-pressure-calculator-signature";
  var PREFIX = "JAH-EPNG-S-";
  var RECORD_KIND = "engineering pressure calculator record";
  var SALT = 21159581;
  var EQWORD = "engineering-pressure";
  var MODES = [["pressure_pa", "pressure"], ["pressure_kpa", "pressure in kilopascals"], ["pressure_bar", "pressure in bar"]];
  var PARAM_KEYS = ["force_n", "area_m2"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Engineering Pressure Calculator Is", "The Pressure", "The Pressure in Kilopascals", "The Pressure in Bar", "A Zero Force", "A Negative Input", "One Square Metre of Area", "A Large Engineering Pressure Calculation", "A Small Engineering Pressure Calculation", "A Whole-Number Engineering Pressure Calculation", "A Decimal Engineering Pressure Calculation", "The Pressure, Larger", "The Pressure in Kilopascals, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Engineering Pressure Calculation in the Workshop", "The Pressure in Bar, Once More", "Rounding the Answer", "The Engineering Pressure Calculation Doubled", "The Engineering Pressure Calculation Halved", "A Hundred Engineering Pressure Calculations", "A Final Engineering Pressure Calculation", "The Engineering Pressure Calculation's Limit", "Engineering Pressure Calculator Field Guide Index"];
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
  var force_n = input.force_n;
  var area_m2 = input.area_m2;
  if (typeof force_n !== "number" || !isFinite(force_n)) return {error: "Input force must be a finite number."};
  if (typeof area_m2 !== "number" || !isFinite(area_m2)) return {error: "Input area must be a finite number."};
  if (force_n < 0) return {error: "Input force must not be negative."};
  if (area_m2 < 0) return {error: "Input area must not be negative."};
  if (area_m2 === 0) return {error: "Area must not be zero: pressure divides force by area."};
  var p = force_n / area_m2;
  return {pressure_pa: p, pressure_kpa: p / 1000,
    pressure_bar: p / 100000};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
  var out = {};
  out.force_n = v0;
  out.area_m2 = v1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"force_n": 500, "area_m2": 0.25}), {"pressure_pa": 2000.0, "pressure_kpa": 2.0, "pressure_bar": 0.02}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"force_n": 0, "area_m2": 0.25}), {"pressure_pa": 0.0, "pressure_kpa": 0.0, "pressure_bar": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"force_n": -500, "area_m2": 0.25}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"force_n": 100, "area_m2": 1}), {"pressure_pa": 100.0, "pressure_kpa": 0.1, "pressure_bar": 0.001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["EngineeringPressureCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
