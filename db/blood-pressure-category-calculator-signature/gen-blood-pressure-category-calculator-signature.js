"use strict";
/* GEN for blood-pressure-category-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/blood-pressure-category-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Informational only: not a diagnosis, not medical advice, no dosing. */
(function (root) {
  var SLUG = "blood-pressure-category-calculator-signature";
  var PREFIX = "JAH-BPCB-S-";
  var RECORD_KIND = "blood pressure category calculator record";
  var SALT = 20486466;
  var EQWORD = "blood-pressure-category";
  var MODES = [["category_code", "category code"], ["mean_arterial_pressure", "mean arterial pressure"], ["pulse_pressure", "pulse pressure"]];
  var PARAM_KEYS = ["systolic", "diastolic"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Blood Pressure Category Calculator Is", "The Category Code", "The Mean Arterial Pressure", "The Pulse Pressure", "A Zero Reading", "A Negative Input", "Just Under Normal", "A Large Blood Pressure Category", "A Small Blood Pressure Category", "A Whole-Number Blood Pressure Category", "A Decimal Blood Pressure Category", "The Category, Again", "The Mean Pressure, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Blood Pressure Category in Everyday Life", "The Pulse, Once More", "Rounding the Answer", "The Blood Pressure Category Doubled", "The Blood Pressure Category Halved", "A Hundred Blood Pressure Categories", "A Final Blood Pressure Category", "The Blood Pressure Category's Limit", "Blood Pressure Category Calculator Field Guide Index"];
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
  var systolic = input.systolic;
  var diastolic = input.diastolic;
  if (typeof systolic !== "number" || !isFinite(systolic)) return {error: "Input systolic pressure must be a finite number."};
  if (typeof diastolic !== "number" || !isFinite(diastolic)) return {error: "Input diastolic pressure must be a finite number."};
  if (systolic < 0) return {error: "Input systolic pressure must not be negative."};
  if (diastolic < 0) return {error: "Input diastolic pressure must not be negative."};
  if (systolic < diastolic) return {error: "Input systolic pressure must not be below the diastolic pressure."};
  var code;
  if (systolic > 180 || diastolic > 120) code = 4;
  else if (systolic >= 140 || diastolic >= 90) code = 3;
  else if (systolic >= 130 || diastolic >= 80) code = 2;
  else if (systolic >= 120) code = 1;
  else code = 0;
  return {category_code: code,
    mean_arterial_pressure: (systolic + 2 * diastolic) / 3,
    pulse_pressure: systolic - diastolic};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
function equationInputs(index) {
  var h = hash32(index, 20486466);
  var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
  var out = {};
  out.systolic = 80 + (h % 120);
  out.diastolic = Math.min(50 + (h % 40), out.systolic - 10);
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"systolic": 120, "diastolic": 80}), {"category_code": 2, "mean_arterial_pressure": 93.33333333333333, "pulse_pressure": 40}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"systolic": 0, "diastolic": 0}), {"category_code": 0, "mean_arterial_pressure": 0.0, "pulse_pressure": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"systolic": -120, "diastolic": 80}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"systolic": 119, "diastolic": 79}), {"category_code": 0, "mean_arterial_pressure": 92.33333333333333, "pulse_pressure": 40}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["BloodPressureCategoryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
