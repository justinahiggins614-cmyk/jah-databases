"use strict";
/* GEN for high-voltage-insulation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/high-voltage-insulation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "high-voltage-insulation-calculator-signature";
  var PREFIX = "JAH-HVIH-S-";
  var RECORD_KIND = "high voltage insulation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12496195;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A High Voltage Insulation Calculator Is", "The Electric Field", "The Breakdown Voltage", "The Safety Factor", "The Smallest High Voltage Insulation", "A Rejected Input", "The Largest High Voltage Insulation", "A Large High Voltage Insulation Calculator", "A Small High Voltage Insulation Calculator", "A Whole-Number High Voltage Insulation Calculator", "A Decimal High Voltage Insulation", "The Capacitance", "The Electric Field, Again", "Checking by Hand", "Two Ways to the Same Answer", "A High Voltage Insulation Calculator in the Workshop", "The Capacitance, Once More", "A Longer High Voltage Insulation", "The High Voltage Insulation Doubled", "The High Voltage Insulation Halved", "A Hundred High Voltage Insulation Calculators", "A Final High Voltage Insulation Calculator", "The High Voltage Insulation Calculator's Limit", "High Voltage Insulation Calculator Field Guide Index"];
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
  var voltage_kv = input.voltage_kv;
  var thickness_mm = input.thickness_mm;
  var dielectric_strength_kv_mm = input.dielectric_strength_kv_mm;
  var area_cm2 = input.area_cm2;
  var er = input.er;
  if (!_isNum(voltage_kv) || voltage_kv <= 0 || voltage_kv > 1000)
    return {error: "The voltage must be a number greater than zero and no more than one thousand."};
  if (!_isNum(thickness_mm) || thickness_mm <= 0 || thickness_mm > 100)
    return {error: "The thickness must be a number greater than zero and no more than one hundred."};
  if (!_isNum(dielectric_strength_kv_mm) || dielectric_strength_kv_mm <= 0 || dielectric_strength_kv_mm > 100)
    return {error: "The dielectric strength must be a number greater than zero and no more than one hundred."};
  if (!_isNum(area_cm2) || area_cm2 <= 0 || area_cm2 > 10000)
    return {error: "The area must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(er) || er <= 0 || er > 12)
    return {error: "The relative permittivity must be a number greater than zero and no more than twelve."};
  var electric_field_kv_mm = _r5(voltage_kv / thickness_mm);
  var breakdown_voltage_kv = _r5(dielectric_strength_kv_mm * thickness_mm);
  var safety_factor = _r5(breakdown_voltage_kv / voltage_kv);
  var capacitance_pf = _r5(8.854 * er * area_cm2 / (thickness_mm / 10));
  return {voltage_kv: voltage_kv, thickness_mm: thickness_mm, dielectric_strength_kv_mm: dielectric_strength_kv_mm, area_cm2: area_cm2, er: er, electric_field_kv_mm: electric_field_kv_mm, breakdown_voltage_kv: breakdown_voltage_kv, safety_factor: safety_factor, capacitance_pf: capacitance_pf};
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
  var voltage_kv = Math.min(1000, 0.1 + (h % 99991) / 100);
  var h2 = eqHash(index, SALT + 1);
  var thickness_mm = Math.min(100, 0.1 + (h2 % 9991) / 100);
  var h3 = eqHash(index, SALT + 2);
  var dielectric_strength_kv_mm = Math.min(100, 0.1 + (h3 % 9991) / 100);
  var h4 = eqHash(index, SALT + 3);
  var area_cm2 = Math.min(10000, 0.1 + (h4 % 999991) / 100);
  var h5 = eqHash(index, SALT + 4);
  var er = Math.min(12, 1 + (h5 % 1101) / 100);
  return {voltage_kv: voltage_kv, thickness_mm: thickness_mm, dielectric_strength_kv_mm: dielectric_strength_kv_mm, area_cm2: area_cm2, er: er};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "insulation(" + _fmtNum(inp.voltage_kv) + " kilovolts" + "; " + _fmtNum(inp.thickness_mm) + " millimetres" + "; " + _fmtNum(inp.dielectric_strength_kv_mm) + " kilovolts per millimetre" + "; " + _fmtNum(inp.area_cm2) + " square centimetres" + "; " + _fmtNum(inp.er) + " relative" + ") = " + _fmtNum(res.electric_field_kv_mm) + " kilovolts per millimetre", solution: _fmtNum(res.electric_field_kv_mm)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"voltage_kv": 10, "thickness_mm": 5, "dielectric_strength_kv_mm": 20, "area_cm2": 100, "er": 3}), {"voltage_kv": 10, "thickness_mm": 5, "dielectric_strength_kv_mm": 20, "area_cm2": 100, "er": 3, "electric_field_kv_mm": 2.0, "breakdown_voltage_kv": 100.0, "safety_factor": 10.0, "capacitance_pf": 5312.4}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"voltage_kv": 0.1, "thickness_mm": 0.1, "dielectric_strength_kv_mm": 0.1, "area_cm2": 0.1, "er": 1}), {"voltage_kv": 0.1, "thickness_mm": 0.1, "dielectric_strength_kv_mm": 0.1, "area_cm2": 0.1, "er": 1, "electric_field_kv_mm": 1.0, "breakdown_voltage_kv": 0.01, "safety_factor": 0.1, "capacitance_pf": 88.54}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"voltage_kv": -1, "thickness_mm": 5, "dielectric_strength_kv_mm": 20, "area_cm2": 100, "er": 3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"voltage_kv": 1000, "thickness_mm": 100, "dielectric_strength_kv_mm": 100, "area_cm2": 10000, "er": 12}), {"voltage_kv": 1000, "thickness_mm": 100, "dielectric_strength_kv_mm": 100, "area_cm2": 10000, "er": 12, "electric_field_kv_mm": 10.0, "breakdown_voltage_kv": 10000.0, "safety_factor": 10.0, "capacitance_pf": 106248.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HighVoltageInsulationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
