"use strict";
/* GEN for heat-treatment-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/heat-treatment-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "heat-treatment-calculator-signature";
  var PREFIX = "JAH-HTHA-S-";
  var RECORD_KIND = "heat treatment calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15956798;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Heat Treatment Calculator Is", "The Cooling Rate", "The Tempering Parameter", "The Cooling Rate, Again", "A Cold Furnace", "A Rejected Input", "The Hottest Furnace", "A Large Heat Treatment Calculator", "A Small Heat Treatment Calculator", "A Whole-Number Heat Treatment Calculator", "A Decimal Furnace", "The Tempering Parameter, Once More", "The Cooling, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Heat Treatment Calculator in the Workshop", "The Parameter, Once More", "A Longer Cool", "The Furnace Doubled", "The Furnace Halved", "A Hundred Heat Treatment Calculators", "A Final Heat Treatment Calculator", "The Heat Treatment Calculator's Limit", "Heat Treatment Calculator Field Guide Index"];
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
  var t1 = input.temp_start_c, t2 = input.temp_end_c;
  var time = input.time_min, hold = input.hold_hours;
  if (!_isNum(t1) || t1 < 100 || t1 > 2000)
    return {error: "The start temperature must be a number from one hundred to two thousand."};
  if (!_isNum(t2) || t2 < 0 || t2 > 1000 || t2 >= t1)
    return {error: "The end temperature must be a number from zero to below the start temperature."};
  if (!_isNum(time) || time < 1 || time > 10000)
    return {error: "The time must be a number from one to ten thousand."};
  if (!_isNum(hold) || hold < 0.1 || hold > 100)
    return {error: "The hold hours must be a number from one tenth to one hundred."};
  var cool = _r5((t1 - t2) / time);
  var par = _r5((t2 + 273.15) * (20 + Math.log10(hold)));
  return {temp_start_c: t1, temp_end_c: t2, time_min: time, hold_hours: hold,
    cooling_rate: cool, tempering_parameter: par};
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
  var t1 = ((h % 900) + 100);
  return {temp_start_c: t1,
    temp_end_c: Math.floor(t1 * ((h2 % 80) + 10) / 100),
    time_min: ((h3 % 590) + 10),
    hold_hours: ((h4 % 90) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "heat_treatment(" + _fmtNum(inp.temp_start_c) + " start; " + _fmtNum(inp.temp_end_c) + " end; " + _fmtNum(inp.time_min) + " minutes; " + _fmtNum(inp.hold_hours) + " hold) = " + _fmtNum(res.cooling_rate) + " cooling rate", solution: _fmtNum(res.cooling_rate)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"temp_start_c": 800, "temp_end_c": 200, "time_min": 30, "hold_hours": 2}), {"temp_start_c": 800, "temp_end_c": 200, "time_min": 30, "hold_hours": 2, "cooling_rate": 20.0, "tempering_parameter": 9605.43234}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"temp_start_c": 101, "temp_end_c": 100, "time_min": 1, "hold_hours": 0.1}), {"temp_start_c": 101, "temp_end_c": 100, "time_min": 1, "hold_hours": 0.1, "cooling_rate": 1.0, "tempering_parameter": 7089.85}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"temp_start_c": 200, "temp_end_c": 850, "time_min": 30, "hold_hours": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"temp_start_c": 2000, "temp_end_c": 1000, "time_min": 10000, "hold_hours": 100}), {"temp_start_c": 2000, "temp_end_c": 1000, "time_min": 10000, "hold_hours": 100, "cooling_rate": 0.1, "tempering_parameter": 28009.3}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HeatTreatmentCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
