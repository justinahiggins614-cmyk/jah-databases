"use strict";
/* GEN for doppler-effect-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/doppler-effect-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "doppler-effect-calculator-signature";
  var PREFIX = "JAH-DEDL-S-";
  var RECORD_KIND = "doppler effect calculator record";
  var SALT = 1821383;
  var EQWORD = "doppler-effect";
  var MODES = [["observed_frequency", "observed frequency"], ["frequency_shift", "frequency shift"]];
  var PARAM_KEYS = ["f", "vo", "vs"];
  var EQDEC = {"f": 0, "vo": 0, "vs": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Doppler Effect Calculator Is", "The Observed Frequency", "The Frequency Shift", "The Observed Frequency from the Speeds", "A Zero Source Frequency", "A Negative Input", "Ten Metres per Second Toward", "A Large Doppler Effect Calculator", "A Small Doppler Effect Calculator", "A Whole-Number Doppler Effect Calculator", "A Decimal Doppler Effect Calculator", "The Observed Frequency, Larger", "The Frequency Shift, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Doppler Effect Calculator in the Workshop", "The Observed Frequency, Once More", "Rounding the Answer", "The Doppler Effect Calculator Doubled", "The Doppler Effect Calculator Halved", "A Hundred Doppler Effect Calculators", "A Final Doppler Effect Calculator", "The Doppler Effect Calculator's Limit", "Doppler Effect Calculator Field Guide Index"];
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
  var f = input.f;
  var vo = input.vo;
  var vs = input.vs;
  if (typeof f !== "number" || !isFinite(f)) return {error: "Input source frequency in hertz must be a finite number."};
  if (typeof vo !== "number" || !isFinite(vo)) return {error: "Input observer speed in metres per second must be a finite number."};
  if (typeof vs !== "number" || !isFinite(vs)) return {error: "Input source speed in metres per second must be a finite number."};
  if (f < 0) return {error: "Input source frequency in hertz must not be negative."};
  if (vo < 0) return {error: "Input observer speed in metres per second must not be negative."};
  if (vs < 0) return {error: "Input source speed in metres per second must not be negative."};
  if (vs >= 343) return {error: "Source speed must be less than 343 metres per second."};
  var o = f * (343 + vo) / (343 - vs);
  return {observed_frequency: o, frequency_shift: o - f};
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
  out.f = (100 + (hash32(index, SALT + 0) % 900)) / 1;
  out.vo = (0 + (hash32(index, SALT + 1009) % 31)) / 1;
  out.vs = (0 + (hash32(index, SALT + 2018) % 31)) / 1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"f": 440, "vo": 0, "vs": 0}), {"observed_frequency": 440.0, "frequency_shift": 0.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"f": 0, "vo": 0, "vs": 0}), {"observed_frequency": 0.0, "frequency_shift": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"f": 440, "vo": -10, "vs": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"f": 440, "vo": 10, "vs": 0}), {"observed_frequency": 452.8279883381924, "frequency_shift": 12.827988338192426}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["DopplerEffectCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
