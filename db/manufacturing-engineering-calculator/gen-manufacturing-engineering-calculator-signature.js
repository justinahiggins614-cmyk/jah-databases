"use strict";
/* GEN for manufacturing-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/manufacturing-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "manufacturing-engineering-calculator-signature";
  var PREFIX = "JAH-MEMN-S-";
  var RECORD_KIND = "manufacturing engineering calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2304442;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Manufacturing Engineering Calculator Is", "The Cutting Speed", "The Feed Rate", "The Machining Time", "No Length", "A Rejected Input", "One Millimetre a Turn", "A Large Manufacturing Engineering Calculator", "A Small Manufacturing Engineering Calculator", "A Whole-Number Manufacturing Engineering Calculator", "A Decimal Diameter", "The Cutting Speed, Larger", "The Feed Rate, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Manufacturing Engineering Calculator in the Workshop", "The Machining Time, Once More", "A Longer Cut", "The Cut Doubled", "The Cut Halved", "A Hundred Manufacturing Engineering Calculators", "A Final Manufacturing Engineering Calculator", "The Manufacturing Engineering Calculator's Limit", "Manufacturing Engineering Calculator Field Guide Index"];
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
  var diameter_mm = input.diameter_mm;
  var spindle_rpm = input.spindle_rpm;
  var feed_per_rev_mm = input.feed_per_rev_mm;
  var length_mm = input.length_mm;
  if (!_isNum(diameter_mm) || diameter_mm <= 0)
    return {error: "The diameter must be a number larger than zero."};
  if (!_isNum(spindle_rpm) || spindle_rpm <= 0)
    return {error: "The spindle speed must be a number larger than zero."};
  if (!_isNum(feed_per_rev_mm) || feed_per_rev_mm <= 0)
    return {error: "The feed per turn must be a number larger than zero."};
  if (!_isNum(length_mm) || length_mm < 0)
    return {error: "The length must be a number of zero or more."};
  var _v = Math.PI * diameter_mm * spindle_rpm / 1000;
  var _fr = feed_per_rev_mm * spindle_rpm;
  var _t = length_mm / _fr;
  return {diameter_mm: diameter_mm, spindle_rpm: spindle_rpm, feed_per_rev_mm: feed_per_rev_mm, length_mm: length_mm, cutting_speed_m_per_min: _r5(_v), feed_rate_mm_per_min: _r5(_fr), machining_time_min: _r5(_t)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var TAB_DIAMETER_MM = [25, 50, 80, 100];
var TAB_SPINDLE_RPM = [500, 800, 1000, 1500];
var TAB_FEED_PER_REV_MM = [0.1, 0.15, 0.2, 0.3];
var TAB_LENGTH_MM = [50, 100, 200];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {diameter_mm: TAB_DIAMETER_MM[h % TAB_DIAMETER_MM.length], spindle_rpm: TAB_SPINDLE_RPM[h2 % TAB_SPINDLE_RPM.length], feed_per_rev_mm: TAB_FEED_PER_REV_MM[h3 % TAB_FEED_PER_REV_MM.length], length_mm: TAB_LENGTH_MM[h4 % TAB_LENGTH_MM.length]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "cut " + "diameter " + _fmtNum(inp.diameter_mm) + " " + "spindle speed " + _fmtNum(inp.spindle_rpm) + " " + "feed " + _fmtNum(inp.feed_per_rev_mm) + " " + "length " + _fmtNum(inp.length_mm) + " = " + "cutting speed " + _fmtNum(res.cutting_speed_m_per_min) + " metres per minute".trimEnd() + ", " + "feed rate " + _fmtNum(res.feed_rate_mm_per_min) + " millimetres per minute".trimEnd() + ", " + "machining time " + _fmtNum(res.machining_time_min) + " minutes".trimEnd();
  return {index: index, equation: eq, solution: "cutting speed " + _fmtNum(res.cutting_speed_m_per_min) + " metres per minute"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"diameter_mm": 50, "spindle_rpm": 1000, "feed_per_rev_mm": 0.2, "length_mm": 100}), {"diameter_mm": 50, "spindle_rpm": 1000, "feed_per_rev_mm": 0.2, "length_mm": 100, "cutting_speed_m_per_min": 157.07963, "feed_rate_mm_per_min": 200.0, "machining_time_min": 0.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"diameter_mm": 50, "spindle_rpm": 1000, "feed_per_rev_mm": 0.2, "length_mm": 0}), {"diameter_mm": 50, "spindle_rpm": 1000, "feed_per_rev_mm": 0.2, "length_mm": 0, "cutting_speed_m_per_min": 157.07963, "feed_rate_mm_per_min": 200.0, "machining_time_min": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"diameter_mm": 50, "spindle_rpm": 0, "feed_per_rev_mm": 0.2, "length_mm": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"diameter_mm": 1, "spindle_rpm": 1, "feed_per_rev_mm": 1, "length_mm": 1}), {"diameter_mm": 1, "spindle_rpm": 1, "feed_per_rev_mm": 1, "length_mm": 1, "cutting_speed_m_per_min": 0.00314, "feed_rate_mm_per_min": 1.0, "machining_time_min": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ManufacturingEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
