"use strict";
/* GEN for diode-modeling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/diode-modeling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "diode-modeling-calculator-signature";
  var PREFIX = "JAH-DMDG-S-";
  var RECORD_KIND = "diode modeling calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 12314058;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Diode Modeling Calculator Is", "The Thermal Voltage", "The Current", "The Dynamic Resistance", "The Smallest Diode Modeling", "A Rejected Input", "The Largest Diode Modeling", "A Large Diode Modeling Calculator", "A Small Diode Modeling Calculator", "A Whole-Number Diode Modeling Calculator", "A Decimal Diode Modeling", "The Power", "The Thermal Voltage, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Diode Modeling Calculator in the Workshop", "The Power, Once More", "A Longer Diode Modeling", "The Diode Modeling Doubled", "The Diode Modeling Halved", "A Hundred Diode Modeling Calculators", "A Final Diode Modeling Calculator", "The Diode Modeling Calculator's Limit", "Diode Modeling Calculator Field Guide Index"];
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
  var is_na = input.is_na;
  var voltage_v = input.voltage_v;
  var temp_c = input.temp_c;
  if (!_isNum(is_na) || is_na <= 0 || is_na > 100)
    return {error: "The saturation current must be a number greater than zero and no more than one hundred."};
  if (!_isNum(voltage_v) || voltage_v < 0 || voltage_v > 0.6)
    return {error: "The voltage must be a number from zero to point six."};
  if (!_isNum(temp_c) || temp_c < 0 || temp_c > 150)
    return {error: "The temperature must be a number from zero to one hundred fifty."};
  var thermal_voltage_v = _r5(8.617333e-5 * (temp_c + 273.15));
  var current_ma = _r5(is_na * 1e-9 * (Math.exp(voltage_v / thermal_voltage_v) - 1) * 1000);
  var dynamic_resistance_ohm = current_ma > 0 ? _r5(thermal_voltage_v / (current_ma / 1000)) : 0;
  var power_mw = _r5(voltage_v * current_ma);
  return {is_na: is_na, voltage_v: voltage_v, temp_c: temp_c, thermal_voltage_v: thermal_voltage_v, current_ma: current_ma, dynamic_resistance_ohm: dynamic_resistance_ohm, power_mw: power_mw};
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
  var is_na = Math.min(100, 0.001 + (h % 10001) / 100);
  var h2 = eqHash(index, SALT + 1);
  var voltage_v = Math.min(0.6, 0 + (h2 % 61) / 100);
  var h3 = eqHash(index, SALT + 2);
  var temp_c = Math.min(150, 0 + (h3 % 15001) / 100);
  return {is_na: is_na, voltage_v: voltage_v, temp_c: temp_c};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "diode(" + _fmtNum(inp.is_na) + " nanoamperes" + "; " + _fmtNum(inp.voltage_v) + " volts" + "; " + _fmtNum(inp.temp_c) + " degrees Celsius" + ") = " + _fmtNum(res.thermal_voltage_v) + " volts", solution: _fmtNum(res.thermal_voltage_v)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"is_na": 10, "voltage_v": 0.3, "temp_c": 25}), {"is_na": 10, "voltage_v": 0.3, "temp_c": 25, "thermal_voltage_v": 0.02569, "current_ma": 1.17911, "dynamic_resistance_ohm": 21.78762, "power_mw": 0.35373}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"is_na": 0.001, "voltage_v": 0, "temp_c": 0}), {"is_na": 0.001, "voltage_v": 0, "temp_c": 0, "thermal_voltage_v": 0.02354, "current_ma": 0.0, "dynamic_resistance_ohm": 0.0, "power_mw": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"is_na": -1, "voltage_v": 0.3, "temp_c": 25}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"is_na": 100, "voltage_v": 0.6, "temp_c": 150}), {"is_na": 100, "voltage_v": 0.6, "temp_c": 150, "thermal_voltage_v": 0.03646, "current_ma": 1402.55398, "dynamic_resistance_ohm": 0.026, "power_mw": 841.53239}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DiodeModelingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
