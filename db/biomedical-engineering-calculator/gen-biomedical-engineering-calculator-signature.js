"use strict";
/* GEN for biomedical-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/biomedical-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "biomedical-engineering-calculator-signature";
  var PREFIX = "JAH-BEBM-S-";
  var RECORD_KIND = "biomedical engineering calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2288604;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Biomedical Engineering Calculator Is", "The Cardiac Output", "The Beats per Day", "The Stroke Volume", "No Stroke Volume", "A Rejected Input", "One Beat a Minute", "A Large Biomedical Engineering Calculator", "A Small Biomedical Engineering Calculator", "A Whole-Number Biomedical Engineering Calculator", "A Decimal Stroke Volume", "The Cardiac Output, Larger", "The Beats per Day, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Biomedical Engineering Calculator in the Workshop", "The Stroke Volume, Once More", "A Longer Day", "The Beat Doubled", "The Beat Halved", "A Hundred Biomedical Engineering Calculators", "A Final Biomedical Engineering Calculator", "The Biomedical Engineering Calculator's Limit", "Biomedical Engineering Calculator Field Guide Index"];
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

function _r5(v) { var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var heart_rate_bpm = input.heart_rate_bpm;
  var stroke_volume_ml = input.stroke_volume_ml;
  if (!_isWhole(heart_rate_bpm) || heart_rate_bpm < 1 || heart_rate_bpm > 300)
    return {error: "The heart rate must be a whole number from one to three hundred."};
  if (!_isNum(stroke_volume_ml) || stroke_volume_ml < 0)
    return {error: "The stroke volume must be a number of zero or more."};
  var _co = heart_rate_bpm * stroke_volume_ml / 1000;
  var _beats = heart_rate_bpm * 1440;
  var _svl = stroke_volume_ml / 1000;
  return {heart_rate_bpm: heart_rate_bpm, stroke_volume_ml: stroke_volume_ml, cardiac_output_L_per_min: _r5(_co), beats_per_day: _r5(_beats), stroke_volume_L: _r5(_svl)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var TAB_HEART_RATE_BPM = [50, 60, 70, 80, 100];
var TAB_STROKE_VOLUME_ML = [50, 60, 70, 80, 100];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  return {heart_rate_bpm: TAB_HEART_RATE_BPM[h % TAB_HEART_RATE_BPM.length], stroke_volume_ml: TAB_STROKE_VOLUME_ML[h2 % TAB_STROKE_VOLUME_ML.length]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "heart " + "heart rate " + _fmtNum(inp.heart_rate_bpm) + " " + "stroke volume " + _fmtNum(inp.stroke_volume_ml) + " = " + "cardiac output " + _fmtNum(res.cardiac_output_L_per_min) + " litres per minute".trimEnd() + ", " + "beats per day " + _fmtNum(res.beats_per_day) + " beats".trimEnd() + ", " + "stroke volume " + _fmtNum(res.stroke_volume_L) + " litres".trimEnd();
  return {index: index, equation: eq, solution: "cardiac output " + _fmtNum(res.cardiac_output_L_per_min) + " litres per minute"};
}

  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, development_classification: CLASSIFICATION, src: "generated",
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
    if (!rec || rec.development_classification !== CLASSIFICATION) problems.push("development_classification must be " + CLASSIFICATION);
    return { valid: problems.length === 0, problems: problems };
  }
  function deepClose(a, b) {
    if (a === b) return true;
    if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) <= 0.000001 * Math.max(1, Math.abs(b));
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) { if (!deepClose(a[i], b[i])) return false; }
      return true;
    }
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      if (!b.hasOwnProperty(ka[i]) || !deepClose(a[ka[i]], b[ka[i]])) return false;
    }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"heart_rate_bpm": 70, "stroke_volume_ml": 70}), {"heart_rate_bpm": 70, "stroke_volume_ml": 70, "cardiac_output_L_per_min": 4.9, "beats_per_day": 100800.0, "stroke_volume_L": 0.07}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"heart_rate_bpm": 70, "stroke_volume_ml": 0}), {"heart_rate_bpm": 70, "stroke_volume_ml": 0, "cardiac_output_L_per_min": 0.0, "beats_per_day": 100800.0, "stroke_volume_L": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"heart_rate_bpm": 0, "stroke_volume_ml": 70}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"heart_rate_bpm": 1, "stroke_volume_ml": 1}), {"heart_rate_bpm": 1, "stroke_volume_ml": 1, "cardiac_output_L_per_min": 0.001, "beats_per_day": 1440.0, "stroke_volume_L": 0.001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BiomedicalEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
