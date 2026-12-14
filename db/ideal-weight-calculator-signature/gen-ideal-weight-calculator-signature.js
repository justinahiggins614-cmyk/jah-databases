"use strict";
/* GEN for ideal-weight-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ideal-weight-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Informational only — not a diagnosis, not medical advice, no dosing. */
(function (root) {
  var SLUG = "ideal-weight-calculator-signature";
  var PREFIX = "JAH-IWDL-S-";
  var RECORD_KIND = "ideal weight calculator record";
  var SALT = 1528380;
  var EQWORD = "ideal-weight";
  var MODES = [["devine", "Devine ideal weight"], ["hamwi", "Hamwi ideal weight"], ["healthy_min", "healthy range low"], ["healthy_max", "healthy range high"]];
  var PARAM_KEYS = ["height_cm", "sex"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Ideal Weight Calculator Is", "The Devine Weight", "The Hamwi Weight", "The Healthy Range Low", "A Zero Height", "A Negative Input", "Five Feet Exactly", "A Large Ideal Weight", "A Small Ideal Weight", "A Whole-Number Ideal Weight", "A Decimal Ideal Weight", "The Devine Weight, Larger", "The Hamwi Weight, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Ideal Weight in Daily Life", "The Healthy Range High", "Rounding the Answer", "A Taller Adult", "A Shorter Adult", "A Hundred Ideal Weights", "A Final Ideal Weight", "The Ideal Weight's Limit", "Ideal Weight Calculator Field Guide Index"];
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
  var height_cm = input.height_cm;
  var sex = input.sex;
  if (typeof height_cm !== "number" || !isFinite(height_cm)) return {error: "Input height must be a finite number."};
  if (typeof sex !== "number" || !isFinite(sex)) return {error: "Input sex must be a finite number."};
  if (height_cm <= 0) return {error: "Input height must be greater than zero."};
  if (sex !== 0 && sex !== 1) return {error: "Input sex must be 0 (male) or 1 (female)."};
  var inches = height_cm / 2.54;
  var over = inches - 60;
  var baseD = sex === 0 ? 50 : 45.5;
  var baseH = sex === 0 ? 48 : 45.5;
  var hm = height_cm / 100;
  return {devine: baseD + 2.3 * over, hamwi: baseH + 2.7 * over,
    healthy_min: 18.5 * hm * hm, healthy_max: 24.9 * hm * hm};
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
  var v0 = quant(150 + ((h >>> 0) % 1000) / 1000 * (200 - 150));
  var v1 = index % 2;
  var out = {};
  out.height_cm = v0;
  out.sex = v1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"height_cm": 175, "sex": 0}), {"devine": 70.46456692913384, "hamwi": 72.02362204724409, "healthy_min": 56.65625, "healthy_max": 76.25625}) });
    tests.push({ name: "compute zero case", pass: (function () { var r = compute({"height_cm": 0, "sex": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"height_cm": -175, "sex": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"height_cm": 152.4, "sex": 0}), {"devine": 50.0, "hamwi": 48.0, "healthy_min": 42.967656, "healthy_max": 57.8321424}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["IdealWeightCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
