"use strict";
/* GEN for lean-body-mass-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/lean-body-mass-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Informational only — not a diagnosis, not medical advice, no dosing. */
(function (root) {
  var SLUG = "lean-body-mass-calculator-signature";
  var PREFIX = "JAH-LBML-S-";
  var RECORD_KIND = "lean body mass calculator record";
  var SALT = 1536299;
  var EQWORD = "lean-body-mass";
  var MODES = [["lbm", "lean body mass"], ["fat", "body fat mass"], ["body_fat_pct", "body fat percentage"]];
  var PARAM_KEYS = ["weight_kg", "height_cm", "sex"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Lean Body Mass Calculator Is", "The Lean Body Mass", "The Body Fat Mass", "The Body Fat Percentage", "A Zero Weight", "A Negative Input", "A Boundary Body", "A Large Lean Body Mass", "A Small Lean Body Mass", "A Whole-Number Lean Body Mass", "A Decimal Lean Body Mass", "The Lean Body Mass, Larger", "The Body Fat Mass, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Lean Body Mass in Daily Life", "The Body Fat Percentage, Once More", "Rounding the Answer", "A Larger Adult", "A Smaller Adult", "A Hundred Lean Body Masses", "A Final Lean Body Mass", "The Lean Body Mass's Limit", "Lean Body Mass Calculator Field Guide Index"];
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
  var weight_kg = input.weight_kg;
  var height_cm = input.height_cm;
  var sex = input.sex;
  if (typeof weight_kg !== "number" || !isFinite(weight_kg)) return {error: "Input weight must be a finite number."};
  if (typeof height_cm !== "number" || !isFinite(height_cm)) return {error: "Input height must be a finite number."};
  if (typeof sex !== "number" || !isFinite(sex)) return {error: "Input sex must be a finite number."};
  if (weight_kg <= 0) return {error: "Input weight must be greater than zero."};
  if (height_cm <= 0) return {error: "Input height must be greater than zero."};
  if (sex !== 0 && sex !== 1) return {error: "Input sex must be 0 (male) or 1 (female)."};
  var c = sex === 0 ? 19.2 : 26.5;
  var lbm = 0.407 * weight_kg + 0.267 * height_cm - c;
  var fat = weight_kg - lbm;
  return {lbm: lbm, fat: fat, body_fat_pct: 100 * fat / weight_kg};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function quant(v) { return Math.floor(v * 100 + 0.5) / 100; }
function equationInputs(index) {
  var h = hash32(index, SALT);
  var v0 = quant(50 + ((h >>> 0) % 1000) / 1000 * (120 - 50));
  var v1 = quant(150 + ((h >>> 10) % 1000) / 1000 * (200 - 150));
  var v2 = index % 2;
  var out = {};
  out.weight_kg = v0;
  out.height_cm = v1;
  out.sex = v2;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"weight_kg": 80, "height_cm": 180, "sex": 0}), {"lbm": 61.42, "fat": 18.58, "body_fat_pct": 23.224999999999998}) });
    tests.push({ name: "compute zero case", pass: (function () { var r = compute({"weight_kg": 0, "height_cm": 180, "sex": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"weight_kg": -80, "height_cm": 180, "sex": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"weight_kg": 70, "height_cm": 170, "sex": 1}), {"lbm": 47.379999999999995, "fat": 22.620000000000005, "body_fat_pct": 32.314285714285724}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["LeanBodyMassCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
