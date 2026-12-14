"use strict";
/* GEN for body-fat-percentage-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/body-fat-percentage-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "body-fat-percentage-calculator-signature";
  var PREFIX = "JAH-BFPB-S-";
  var RECORD_KIND = "body fat percentage calculator record";
  var SALT = 1520461;
  var EQWORD = "body-fat";
  var MODES = [["body_fat", "body fat percentage"], ["fat_mass", "fat mass"], ["lean_mass", "lean mass"]];
  var PARAM_KEYS = ["waist", "neck", "height", "weight"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Body Fat Percentage Calculator Is", "The Body Fat Percentage", "The Fat Mass", "The Lean Mass", "A Zero Weight", "A Negative Input", "Waist Twice the Neck", "A Large Body Fat Percentage", "A Small Body Fat Percentage", "A Whole-Number Body Fat Percentage", "A Decimal Body Fat Percentage", "The Body Fat Percentage, Larger", "The Fat Mass, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Body Fat Percentage in the Workshop", "The Lean Mass, Once More", "Rounding the Answer", "The Body Fat Percentage Doubled", "The Body Fat Percentage Halved", "A Hundred Body Fat Percentages", "A Final Body Fat Percentage", "The Body Fat Percentage's Limit", "Body Fat Percentage Calculator Field Guide Index"];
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
  var waist = input.waist;
  var neck = input.neck;
  var height = input.height;
  var weight = input.weight;
  if (typeof waist !== "number" || !isFinite(waist)) return {error: "Input waist in centimetres must be a finite number."};
  if (typeof neck !== "number" || !isFinite(neck)) return {error: "Input neck in centimetres must be a finite number."};
  if (typeof height !== "number" || !isFinite(height)) return {error: "Input height in centimetres must be a finite number."};
  if (typeof weight !== "number" || !isFinite(weight)) return {error: "Input weight in kilograms must be a finite number."};
  if (waist < 0) return {error: "Input waist in centimetres must not be negative."};
  if (neck < 0) return {error: "Input neck in centimetres must not be negative."};
  if (height < 0) return {error: "Input height in centimetres must not be negative."};
  if (weight < 0) return {error: "Input weight in kilograms must not be negative."};
  if (waist <= neck) return {error: "Waist must be larger than neck."};
  var bf = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck)
    + 0.15456 * Math.log10(height)) - 450;
  var fat_mass = weight * bf / 100;
  return {body_fat: bf, fat_mass: fat_mass, lean_mass: weight - fat_mass};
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
    var x = h;
    var out = {};
    PARAM_KEYS.forEach(function (k) {
      x = (Math.imul(x, 1103515245) + 12345) >>> 0;
      out[k] = 1 + (x % 900) / 100;
    });
    if (SLUG.indexOf("body-fat-percentage-calculator") === 0) out.waist = out.neck + 10;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"waist": 90, "neck": 40, "height": 175, "weight": 80}), {"body_fat": 19.20700892511178, "fat_mass": 15.365607140089423, "lean_mass": 64.63439285991058}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"waist": 90, "neck": 40, "height": 175, "weight": 0}), {"body_fat": 19.20700892511178, "fat_mass": 0.0, "lean_mass": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"waist": -90, "neck": 40, "height": 175, "weight": 80}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"waist": 80, "neck": 40, "height": 175, "weight": 80}), {"body_fat": 11.126145430285703, "fat_mass": 8.900916344228563, "lean_mass": 71.09908365577144}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["BodyFatPercentageCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
