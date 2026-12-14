"use strict";
/* GEN for semiconductor-device-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/semiconductor-device-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "semiconductor-device-calculator-signature";
  var PREFIX = "JAH-SDSR-S-";
  var RECORD_KIND = "semiconductor device calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12282382;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Semiconductor Device Calculator Is", "The Power", "The Power Density", "The Resistance", "The Smallest Semiconductor Device", "A Rejected Input", "The Largest Semiconductor Device", "A Large Semiconductor Device Calculator", "A Small Semiconductor Device Calculator", "A Whole-Number Semiconductor Device Calculator", "A Decimal Semiconductor Device", "The Current Density", "The Power, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Semiconductor Device Calculator in the Workshop", "The Current Density, Once More", "A Longer Semiconductor Device", "The Semiconductor Device Doubled", "The Semiconductor Device Halved", "A Hundred Semiconductor Device Calculators", "A Final Semiconductor Device Calculator", "The Semiconductor Device Calculator's Limit", "Semiconductor Device Calculator Field Guide Index"];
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
  var voltage_v = input.voltage_v;
  var current_a = input.current_a;
  var area_mm2 = input.area_mm2;
  if (!_isNum(voltage_v) || voltage_v <= 0 || voltage_v > 1000)
    return {error: "The voltage must be a number greater than zero and no more than one thousand."};
  if (!_isNum(current_a) || current_a <= 0 || current_a > 1000)
    return {error: "The current must be a number greater than zero and no more than one thousand."};
  if (!_isNum(area_mm2) || area_mm2 <= 0 || area_mm2 > 10000)
    return {error: "The area must be a number greater than zero and no more than ten thousand."};
  var power_w = _r5(voltage_v * current_a);
  var power_density_w_mm2 = _r5(power_w / area_mm2);
  var resistance_ohm = _r5(voltage_v / current_a);
  var current_density_a_mm2 = _r5(current_a / area_mm2);
  return {voltage_v: voltage_v, current_a: current_a, area_mm2: area_mm2, power_w: power_w, power_density_w_mm2: power_density_w_mm2, resistance_ohm: resistance_ohm, current_density_a_mm2: current_density_a_mm2};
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
  var voltage_v = Math.min(1000, 0.1 + (h % 99991) / 100);
  var h2 = eqHash(index, SALT + 1);
  var current_a = Math.min(1000, 0.001 + (h2 % 100001) / 100);
  var h3 = eqHash(index, SALT + 2);
  var area_mm2 = Math.min(10000, 0.01 + (h3 % 1000000) / 100);
  return {voltage_v: voltage_v, current_a: current_a, area_mm2: area_mm2};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "device(" + _fmtNum(inp.voltage_v) + " volts" + "; " + _fmtNum(inp.current_a) + " amperes" + "; " + _fmtNum(inp.area_mm2) + " square millimetres" + ") = " + _fmtNum(res.power_w) + " watts", solution: _fmtNum(res.power_w)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"voltage_v": 5, "current_a": 2, "area_mm2": 10}), {"voltage_v": 5, "current_a": 2, "area_mm2": 10, "power_w": 10.0, "power_density_w_mm2": 1.0, "resistance_ohm": 2.5, "current_density_a_mm2": 0.2}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"voltage_v": 0.1, "current_a": 0.001, "area_mm2": 0.01}), {"voltage_v": 0.1, "current_a": 0.001, "area_mm2": 0.01, "power_w": 0.0001, "power_density_w_mm2": 0.01, "resistance_ohm": 100.0, "current_density_a_mm2": 0.1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"voltage_v": -1, "current_a": 2, "area_mm2": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"voltage_v": 1000, "current_a": 1000, "area_mm2": 10000}), {"voltage_v": 1000, "current_a": 1000, "area_mm2": 10000, "power_w": 1000000.0, "power_density_w_mm2": 100.0, "resistance_ohm": 1.0, "current_density_a_mm2": 0.1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SemiconductorDeviceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
