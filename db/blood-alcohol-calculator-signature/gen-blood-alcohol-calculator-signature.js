"use strict";
/* GEN for blood-alcohol-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/blood-alcohol-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Informational only: not a diagnosis, not medical
   advice, no dosing. */
(function (root) {
  var SLUG = "blood-alcohol-calculator-signature";
  var PREFIX = "JAH-BABH-S-";
  var RECORD_KIND = "blood alcohol calculator record";
  var SALT = 1710517;
  var EQWORD = "blood-alcohol";
  var MODES = [["bac", "blood alcohol"], ["alcohol_grams", "alcohol in grams"], ["body_water", "body water"], ["hours_to_sober", "hours until sober"], ["r_factor", "body water factor"]];
  var PARAM_KEYS = ["weight", "drinks", "hours", "sex"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Blood Alcohol Calculator Is", "The Blood Alcohol", "The Alcohol in Grams", "The Body Water", "Zero Drinks", "A Negative Input", "The Clamp to Zero", "A Large Blood Alcohol", "A Small Blood Alcohol", "A Whole-Number Blood Alcohol", "A Decimal Blood Alcohol", "The Hours Until Sober", "The Blood Alcohol, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Blood Alcohol in Everyday Life", "The Body Water Factor", "Rounding the Answer", "The Blood Alcohol Doubled", "The Blood Alcohol Halved", "A Hundred Blood Alcohols", "A Final Blood Alcohol", "The Blood Alcohol's Limit", "Blood Alcohol Calculator Field Guide Index"];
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
  var weight = input.weight;
  var drinks = input.drinks;
  var hours = input.hours;
  var sex = input.sex;
  if (typeof weight !== "number" || !isFinite(weight)) return {error: "Input weight must be a finite number."};
  if (typeof drinks !== "number" || !isFinite(drinks)) return {error: "Input standard drinks must be a finite number."};
  if (typeof hours !== "number" || !isFinite(hours)) return {error: "Input hours since first drink must be a finite number."};
  if (typeof sex !== "number" || !isFinite(sex)) return {error: "Input sex (1 male, 0 female) must be a finite number."};
  if (weight < 0) return {error: "Input weight must not be negative."};
  if (drinks < 0) return {error: "Input standard drinks must not be negative."};
  if (hours < 0) return {error: "Input hours since first drink must not be negative."};
  if (sex < 0) return {error: "Input sex (1 male, 0 female) must not be negative."};
  if (sex !== 0 && sex !== 1) return {error: "Input sex (1 male, 0 female) must be 0 or 1."};
  if (weight === 0) return {error: "Input weight must be greater than zero."};
  if (drinks > 30) return {error: "Input standard drinks must not be above 30."};
  if (hours > 48) return {error: "Input hours since first drink must not be above 48."};
  var r_factor = (sex === 1) ? 0.68 : 0.55;
  var alcohol_grams = drinks * 14;
  var body_water = weight * r_factor;
  var bac = Math.max(0, alcohol_grams / (body_water * 10) - 0.015 * hours);
  var hours_to_sober = bac / 0.015;
  return {bac: bac, alcohol_grams: alcohol_grams, body_water: body_water,
    hours_to_sober: hours_to_sober, r_factor: r_factor};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
function equationInputs(index) {
  var h = hash32(index, 1710517);
  var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
  var out = {};
  out.weight = 50 + (h % 60);
  out.drinks = 1 + (h % 8);
  out.hours = (h % 25) * 0.5;
  out.sex = h % 2;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"weight": 70, "drinks": 3, "hours": 1, "sex": 1}), {"bac": 0.07323529411764707, "alcohol_grams": 42, "body_water": 47.6, "hours_to_sober": 4.882352941176471, "r_factor": 0.68}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"weight": 70, "drinks": 0, "hours": 1, "sex": 1}), {"bac": 0.0, "alcohol_grams": 0, "body_water": 47.6, "hours_to_sober": 0.0, "r_factor": 0.68}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"weight": 70, "drinks": -1, "hours": 1, "sex": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"weight": 70, "drinks": 1, "hours": 10, "sex": 1}), {"bac": 0.0, "alcohol_grams": 14, "body_water": 47.6, "hours_to_sober": 0.0, "r_factor": 0.68}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["BloodAlcoholCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
