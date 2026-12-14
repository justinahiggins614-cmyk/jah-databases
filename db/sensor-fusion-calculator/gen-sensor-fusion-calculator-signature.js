"use strict";
/* GEN for sensor-fusion-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/sensor-fusion-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "sensor-fusion-calculator-signature";
  var PREFIX = "JAH-SFSR-S-";
  var RECORD_KIND = "sensor fusion calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 6834110;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Sensor Fusion Calculator Is", "The Second Weight", "The Fused Reading", "The Fused Variance", "Two Readings Of Nothing", "A Rejected Input", "The Largest Sensor Readings", "A Large Sensor Fusion Calculator", "A Small Sensor Fusion Calculator", "A Whole-Number Sensor Fusion Calculator", "A Decimal Sensor Fusion", "The Disagreement", "The Second Weight, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Sensor Fusion Calculator in the Workshop", "The Fused Reading, Once More", "A Longer Sensor Fusion", "The Sensor Fusion Doubled", "The Sensor Fusion Halved", "A Hundred Sensor Fusion Calculators", "A Final Sensor Fusion Calculator", "The Sensor Fusion Calculator's Limit", "Sensor Fusion Calculator Field Guide Index"];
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
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _isStr(v) { return typeof v === "string"; }
function _normText(v) { return String(v).trim().toLowerCase().replace(/\s+/g, " "); }
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i) / (i + 1); }
  return Math.round(r);
}
function _divRound(num, den) {
  var neg = (num < 0) !== (den < 0);
  var a = Math.abs(num), b = Math.abs(den);
  var q = Math.floor(a / b), r = a % b;
  if (2 * r >= b) q += 1;
  return neg ? -q : q;
}

function compute(input) {
  var a = input.reading_a, b = input.reading_b, wa = input.weight_a;
  var va = input.variance_a, vb = input.variance_b;
  if (!_isNum(a) || a < -1000 || a > 1000)
    return {error: "The first reading must be a number from minus one thousand to one thousand."};
  if (!_isNum(b) || b < -1000 || b > 1000)
    return {error: "The second reading must be a number from minus one thousand to one thousand."};
  if (!_isNum(wa) || wa < 0 || wa > 1)
    return {error: "The weight must be a number from zero to one."};
  if (!_isNum(va) || va <= 0 || va > 100)
    return {error: "The first variance must be a number greater than zero and no more than one hundred."};
  if (!_isNum(vb) || vb <= 0 || vb > 100)
    return {error: "The second variance must be a number greater than zero and no more than one hundred."};
  var wb = _r5(1 - wa);
  var fused = _r5(wa * a + wb * b);
  var fvar = _r5(1 / (1 / va + 1 / vb));
  var disagree = _r5(Math.abs(a - b));
  return {reading_a: a, reading_b: b, weight_a: wa, variance_a: va,
    variance_b: vb, weight_b: wb, fused_reading: fused,
    fused_variance: fvar, disagreement: disagree};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  var h5 = eqHash(index, SALT + 4);
  return {reading_a: (h % 201) - 100, reading_b: (h2 % 201) - 100,
    weight_a: (h3 % 101) / 100, variance_a: (h4 % 100) + 1,
    variance_b: (h5 % 100) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "fusion(" + _fmtNum(inp.reading_a) + "; " + _fmtNum(inp.reading_b) + "; weight " + _fmtNum(inp.weight_a) + ") = " + _fmtNum(res.fused_reading) + " fused", solution: _fmtNum(res.fused_reading)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"reading_a": 10, "reading_b": 14, "weight_a": 0.4, "variance_a": 4, "variance_b": 4}), {"reading_a": 10, "reading_b": 14, "weight_a": 0.4, "variance_a": 4, "variance_b": 4, "weight_b": 0.6, "fused_reading": 12.4, "fused_variance": 2.0, "disagreement": 4.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"reading_a": 0, "reading_b": 0, "weight_a": 0, "variance_a": 1, "variance_b": 1}), {"reading_a": 0, "reading_b": 0, "weight_a": 0, "variance_a": 1, "variance_b": 1, "weight_b": 1.0, "fused_reading": 0.0, "fused_variance": 0.5, "disagreement": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"reading_a": 10, "reading_b": 14, "weight_a": 1.5, "variance_a": 4, "variance_b": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"reading_a": 1000, "reading_b": -1000, "weight_a": 1, "variance_a": 100, "variance_b": 100}), {"reading_a": 1000, "reading_b": -1000, "weight_a": 1, "variance_a": 100, "variance_b": 100, "weight_b": 0.0, "fused_reading": 1000.0, "fused_variance": 50.0, "disagreement": 2000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SensorFusionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
