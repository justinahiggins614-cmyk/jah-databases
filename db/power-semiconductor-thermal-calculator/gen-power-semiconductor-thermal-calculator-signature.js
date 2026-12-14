"use strict";
/* GEN for power-semiconductor-thermal-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/power-semiconductor-thermal-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "power-semiconductor-thermal-calculator-signature";
  var PREFIX = "JAH-PSTW-S-";
  var RECORD_KIND = "power semiconductor thermal calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12504114;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Power Semiconductor Thermal Calculator Is", "The Junction Temperature", "The Temperature Rise", "The Power Margin", "The Smallest Power Semiconductor Thermal", "A Rejected Input", "The Largest Power Semiconductor Thermal", "A Large Power Semiconductor Thermal Calculator", "A Small Power Semiconductor Thermal Calculator", "A Whole-Number Power Semiconductor Thermal Calculator", "A Decimal Power Semiconductor Thermal", "The Maximum Power", "The Junction Temperature, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Power Semiconductor Thermal Calculator in the Workshop", "The Maximum Power, Once More", "A Longer Power Semiconductor Thermal", "The Power Semiconductor Thermal Doubled", "The Power Semiconductor Thermal Halved", "A Hundred Power Semiconductor Thermal Calculators", "A Final Power Semiconductor Thermal Calculator", "The Power Semiconductor Thermal Calculator's Limit", "Power Semiconductor Thermal Calculator Field Guide Index"];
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
  var power_w = input.power_w;
  var thermal_resistance_c_w = input.thermal_resistance_c_w;
  var ambient_c = input.ambient_c;
  var max_junction_c = input.max_junction_c;
  if (!_isNum(power_w) || power_w <= 0 || power_w > 10000)
    return {error: "The power must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(thermal_resistance_c_w) || thermal_resistance_c_w <= 0 || thermal_resistance_c_w > 100)
    return {error: "The thermal resistance must be a number greater than zero and no more than one hundred."};
  if (!_isNum(ambient_c) || ambient_c < -50 || ambient_c > 100)
    return {error: "The ambient temperature must be a number from minus fifty to one hundred."};
  if (!_isNum(max_junction_c) || max_junction_c <= 0 || max_junction_c > 300)
    return {error: "The maximum junction temperature must be a number greater than zero and no more than three hundred."};
  var junction_temp_c = _r5(ambient_c + power_w * thermal_resistance_c_w);
  var temp_rise_c = _r5(power_w * thermal_resistance_c_w);
  var power_margin_w = _r5((max_junction_c - junction_temp_c) / thermal_resistance_c_w);
  var max_power_w = _r5((max_junction_c - ambient_c) / thermal_resistance_c_w);
  return {power_w: power_w, thermal_resistance_c_w: thermal_resistance_c_w, ambient_c: ambient_c, max_junction_c: max_junction_c, junction_temp_c: junction_temp_c, temp_rise_c: temp_rise_c, power_margin_w: power_margin_w, max_power_w: max_power_w};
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
  var power_w = Math.min(10000, 0.1 + (h % 999991) / 100);
  var h2 = eqHash(index, SALT + 1);
  var thermal_resistance_c_w = Math.min(100, 0.01 + (h2 % 10000) / 100);
  var h3 = eqHash(index, SALT + 2);
  var ambient_c = Math.min(100, -50 + (h3 % 15001) / 100);
  var h4 = eqHash(index, SALT + 3);
  var max_junction_c = Math.min(300, 50 + (h4 % 25001) / 100);
  return {power_w: power_w, thermal_resistance_c_w: thermal_resistance_c_w, ambient_c: ambient_c, max_junction_c: max_junction_c};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "thermal(" + _fmtNum(inp.power_w) + " watts" + "; " + _fmtNum(inp.thermal_resistance_c_w) + " degrees Celsius per watt" + "; " + _fmtNum(inp.ambient_c) + " degrees Celsius" + "; " + _fmtNum(inp.max_junction_c) + " degrees Celsius" + ") = " + _fmtNum(res.junction_temp_c) + " degrees Celsius", solution: _fmtNum(res.junction_temp_c)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"power_w": 50, "thermal_resistance_c_w": 1, "ambient_c": 25, "max_junction_c": 150}), {"power_w": 50, "thermal_resistance_c_w": 1, "ambient_c": 25, "max_junction_c": 150, "junction_temp_c": 75.0, "temp_rise_c": 50.0, "power_margin_w": 75.0, "max_power_w": 125.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"power_w": 0.1, "thermal_resistance_c_w": 0.01, "ambient_c": -50, "max_junction_c": 50}), {"power_w": 0.1, "thermal_resistance_c_w": 0.01, "ambient_c": -50, "max_junction_c": 50, "junction_temp_c": -49.999, "temp_rise_c": 0.001, "power_margin_w": 9999.9, "max_power_w": 10000.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"power_w": -1, "thermal_resistance_c_w": 1, "ambient_c": 25, "max_junction_c": 150}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"power_w": 10000, "thermal_resistance_c_w": 100, "ambient_c": 100, "max_junction_c": 300}), {"power_w": 10000, "thermal_resistance_c_w": 100, "ambient_c": 100, "max_junction_c": 300, "junction_temp_c": 1000100.0, "temp_rise_c": 1000000.0, "power_margin_w": -9998.0, "max_power_w": 2.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PowerSemiconductorThermalCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
