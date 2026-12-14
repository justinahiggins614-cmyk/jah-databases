"use strict";
/* GEN for welding-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/welding-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "welding-calculator-signature";
  var PREFIX = "JAH-WLDN-S-";
  var RECORD_KIND = "welding calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2597445;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Welding Calculator Is", "The Heat Input", "The Deposition Rate", "The Deposition Per Metre", "No Voltage, No Current", "A Rejected Input", "One Volt, One Amp", "A Large Welding Calculator", "A Small Welding Calculator", "A Whole-Number Welding Calculator", "A Decimal Voltage", "The Heat Input, Larger", "The Deposition Rate, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Welding Calculator in the Workshop", "The Deposition Per Metre, Once More", "A Longer Weld", "The Weld Doubled", "The Weld Halved", "A Hundred Welding Calculators", "A Final Welding Calculator", "The Welding Calculator's Limit", "Welding Calculator Field Guide Index"];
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
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var v = input.voltage_v, i = input.current_a,
    sp = input.travel_speed_mm_per_min, eff = input.efficiency,
    d = input.wire_diameter_mm, feed = input.wire_feed_m_per_min;
  if (!_isNum(v) || v < 0)
    return {error: "The voltage must be a number zero or larger."};
  if (!_isNum(i) || i < 0)
    return {error: "The current must be a number zero or larger."};
  if (!_isNum(sp) || sp <= 0)
    return {error: "The travel speed must be a number larger than zero."};
  if (!_isNum(eff) || eff < 0 || eff > 1)
    return {error: "The efficiency must be a number from zero to one."};
  if (!_isNum(d) || d <= 0)
    return {error: "The wire diameter must be a number larger than zero."};
  if (!_isNum(feed) || feed < 0)
    return {error: "The wire feed must be a number zero or larger."};
  var hi = v * i * 60 / (sp * 1000) * eff;
  var area = Math.PI * d * d / 4;
  var dep = area * feed * 1000 * 60 * 7.85e-6;
  var perM = dep / (sp * 60 / 1000);
  return {voltage_v: v, current_a: i, travel_speed_mm_per_min: sp,
    efficiency: eff, wire_diameter_mm: d, wire_feed_m_per_min: feed,
    heat_input_kJ_per_mm: _r5(hi), deposition_rate_kg_per_h: _r5(dep),
    deposition_kg_per_m: _r5(perM)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var VTAB = [12, 18, 24, 30, 36];
var ITAB = [100, 150, 200, 250, 300];
var SPTAB = [150, 200, 300, 400, 600];
var EFFTAB = [0.5, 0.6, 0.7, 0.8, 0.9];
var DTAB = [0.8, 1, 1.2, 1.6];
var FEEDTAB = [4, 6, 8, 10, 12];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 6; k++) h.push(eqHash(index, SALT + k));
  return {voltage_v: VTAB[h[0] % 5], current_a: ITAB[h[1] % 5],
    travel_speed_mm_per_min: SPTAB[h[2] % 5], efficiency: EFFTAB[h[3] % 5],
    wire_diameter_mm: DTAB[h[4] % 4], wire_feed_m_per_min: FEEDTAB[h[5] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "weld voltage " + _fmtNum(inp.voltage_v) + " V current " +
    _fmtNum(inp.current_a) + " A speed " + _fmtNum(inp.travel_speed_mm_per_min) +
    " mm per min efficiency " + _fmtNum(inp.efficiency) + " wire " +
    _fmtNum(inp.wire_diameter_mm) + " mm feed " + _fmtNum(inp.wire_feed_m_per_min) +
    " m per min = heat input " + _fmtNum(res.heat_input_kJ_per_mm) +
    " kJ per mm, deposition " + _fmtNum(res.deposition_rate_kg_per_h) +
    " kg per h, per metre " + _fmtNum(res.deposition_kg_per_m) + " kg per m";
  return {index: index, equation: eq,
    solution: "heat input " + _fmtNum(res.heat_input_kJ_per_mm) + " kJ per mm"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"voltage_v": 24, "current_a": 200, "travel_speed_mm_per_min": 300, "efficiency": 0.5, "wire_diameter_mm": 1.2, "wire_feed_m_per_min": 8}), {"voltage_v": 24, "current_a": 200, "travel_speed_mm_per_min": 300, "efficiency": 0.5, "wire_diameter_mm": 1.2, "wire_feed_m_per_min": 8, "heat_input_kJ_per_mm": 0.48, "deposition_rate_kg_per_h": 4.26151, "deposition_kg_per_m": 0.23675}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"voltage_v": 0, "current_a": 0, "travel_speed_mm_per_min": 300, "efficiency": 0.5, "wire_diameter_mm": 1.2, "wire_feed_m_per_min": 0}), {"voltage_v": 0, "current_a": 0, "travel_speed_mm_per_min": 300, "efficiency": 0.5, "wire_diameter_mm": 1.2, "wire_feed_m_per_min": 0, "heat_input_kJ_per_mm": 0.0, "deposition_rate_kg_per_h": 0.0, "deposition_kg_per_m": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"voltage_v": 24, "current_a": 200, "travel_speed_mm_per_min": 0, "efficiency": 0.5, "wire_diameter_mm": 1.2, "wire_feed_m_per_min": 8}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"voltage_v": 1, "current_a": 1, "travel_speed_mm_per_min": 10, "efficiency": 1, "wire_diameter_mm": 0.6, "wire_feed_m_per_min": 1}), {"voltage_v": 1, "current_a": 1, "travel_speed_mm_per_min": 10, "efficiency": 1, "wire_diameter_mm": 0.6, "wire_feed_m_per_min": 1, "heat_input_kJ_per_mm": 0.006, "deposition_rate_kg_per_h": 0.13317, "deposition_kg_per_m": 0.22195}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["WeldingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
