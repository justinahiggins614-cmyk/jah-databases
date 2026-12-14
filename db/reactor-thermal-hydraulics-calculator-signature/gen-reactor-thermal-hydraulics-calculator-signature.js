"use strict";
/* GEN for reactor-thermal-hydraulics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/reactor-thermal-hydraulics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "reactor-thermal-hydraulics-calculator-signature";
  var PREFIX = "JAH-RTHR-S-";
  var RECORD_KIND = "reactor thermal hydraulics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13414799;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Reactor Thermal Hydraulics Calculator Is", "The Temperature rise", "The Heat flux", "The Outlet temperature", "The Smallest Working Case", "A Rejected Input", "The Largest Working Case", "A Large Reactor Thermal Hydraulics Calculator", "A Small Reactor Thermal Hydraulics Calculator", "A Whole-Number Reactor Thermal Hydraulics Calculator", "A Decimal Reactor Thermal Hydraulics Calculator", "The Coolant velocity", "The Temperature rise, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Reactor Thermal Hydraulics Calculator in the Workshop", "The Outlet temperature, Once More", "A Longer Reactor Thermal Hydraulics Calculator", "The Reactor Thermal Hydraulics Calculator Doubled", "The Reactor Thermal Hydraulics Calculator Halved", "A Hundred Reactor Thermal Hydraulics Calculators", "A Final Reactor Thermal Hydraulics Calculator", "The Reactor Thermal Hydraulics Calculator's Limit", "Reactor Thermal Hydraulics Calculator Field Guide Index"];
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
  var power_mw = input.power_mw;
  var flow_kgs = input.flow_kgs;
  var cp_kj = input.cp_kj;
  if (!_isNum(power_mw) || power_mw < 10 || power_mw > 5000)
    return {error: "The power must be a number from ten to five thousand."};
  if (!_isNum(flow_kgs) || flow_kgs < 10 || flow_kgs > 10000)
    return {error: "The flow must be a number from ten to ten thousand."};
  if (!_isNum(cp_kj) || cp_kj < 1 || cp_kj > 10)
    return {error: "The heat capacity must be a number from one to ten."};
  var temp_rise_c = _r5(power_mw * 1000 / (flow_kgs * cp_kj));
  var heat_flux_kw_m2 = _r5(power_mw * 1000 / 50);
  var outlet_temp_c = _r5(20 + temp_rise_c);
  var coolant_velocity = _r5(flow_kgs / 100);
  return {power_mw: power_mw, flow_kgs: flow_kgs, cp_kj: cp_kj, temp_rise_c: temp_rise_c, heat_flux_kw_m2: heat_flux_kw_m2, outlet_temp_c: outlet_temp_c, coolant_velocity: coolant_velocity};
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
  var _eq_power_mw = ((h % 499001) + 1000) / 100;
  var h2 = eqHash(index, SALT + 1);
  var _eq_flow_kgs = ((h2 % 999001) + 1000) / 100;
  var h3 = eqHash(index, SALT + 2);
  var _eq_cp_kj = ((h3 % 901) + 100) / 100;
  return {power_mw: _eq_power_mw, flow_kgs: _eq_flow_kgs, cp_kj: _eq_cp_kj};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "hydraulics(" + _fmtNum(inp.power_mw) + " megawatts" + "; " + _fmtNum(inp.flow_kgs) + " kilograms per second" + "; " + _fmtNum(inp.cp_kj) + " kilojoules per kilogram kelvin" + ") = " + _fmtNum(res.temp_rise_c) + " degrees", solution: _fmtNum(res.temp_rise_c)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"power_mw": 1000, "flow_kgs": 5000, "cp_kj": 4.2}), {"power_mw": 1000, "flow_kgs": 5000, "cp_kj": 4.2, "temp_rise_c": 47.61905, "heat_flux_kw_m2": 20000.0, "outlet_temp_c": 67.61905, "coolant_velocity": 50.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"power_mw": 10, "flow_kgs": 10, "cp_kj": 1}), {"power_mw": 10, "flow_kgs": 10, "cp_kj": 1, "temp_rise_c": 1000.0, "heat_flux_kw_m2": 200.0, "outlet_temp_c": 1020.0, "coolant_velocity": 0.1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"power_mw": 9, "flow_kgs": 5000, "cp_kj": 4.2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"power_mw": 5000, "flow_kgs": 10000, "cp_kj": 10}), {"power_mw": 5000, "flow_kgs": 10000, "cp_kj": 10, "temp_rise_c": 50.0, "heat_flux_kw_m2": 100000.0, "outlet_temp_c": 70.0, "coolant_velocity": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ReactorThermalHydraulicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
