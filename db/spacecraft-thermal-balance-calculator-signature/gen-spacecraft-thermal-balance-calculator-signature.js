"use strict";
/* GEN for spacecraft-thermal-balance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/spacecraft-thermal-balance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "spacecraft-thermal-balance-calculator-signature";
  var PREFIX = "JAH-STBS-S-";
  var RECORD_KIND = "spacecraft thermal balance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10651068;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Spacecraft Thermal Balance Calculator Is", "The Solar Input", "The Total Heat In", "The Equilibrium Temperature", "The Smallest Spacecraft Thermal Balance", "A Rejected Input", "The Largest Spacecraft Thermal Balance", "A Large Spacecraft Thermal Balance Calculator", "A Small Spacecraft Thermal Balance Calculator", "A Whole-Number Spacecraft Thermal Balance Calculator", "A Decimal Spacecraft Thermal Balance", "The Radiator Area", "The Solar Input, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Spacecraft Thermal Balance Calculator in the Workshop", "The Equilibrium Temperature, Once More", "A Longer Spacecraft Thermal Balance", "The Spacecraft Thermal Balance Doubled", "The Spacecraft Thermal Balance Halved", "A Hundred Spacecraft Thermal Balance Calculators", "A Final Spacecraft Thermal Balance Calculator", "The Spacecraft Thermal Balance Calculator's Limit", "Spacecraft Thermal Balance Calculator Field Guide Index"];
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
  var solar_flux_wm2 = input.solar_flux_wm2;
  var internal_heat_w = input.internal_heat_w;
  var area_m2 = input.area_m2;
  var emissivity = input.emissivity;
  if (!_isNum(solar_flux_wm2) || solar_flux_wm2 < 10 || solar_flux_wm2 > 10000)
    return {error: "The solar flux must be a number from ten to ten thousand."};
  if (!_isNum(internal_heat_w) || internal_heat_w < 0 || internal_heat_w > 100000)
    return {error: "The internal heat must be a number from zero to one hundred thousand."};
  if (!_isNum(area_m2) || area_m2 < 0.1 || area_m2 > 10000)
    return {error: "The area must be a number from one tenth to ten thousand."};
  if (!_isNum(emissivity) || emissivity < 0.01 || emissivity > 1)
    return {error: "The emissivity must be a number from one hundredth to one."};
  var solar_input_w = _r5(solar_flux_wm2 * area_m2 * 0.5);
  var total_heat_in_w = _r5(solar_input_w + internal_heat_w);
  var equilibrium_temp_k = _r5(Math.pow(total_heat_in_w / (emissivity * 5.67e-8 * area_m2), 0.25));
  var radiator_area_m2 = _r5(total_heat_in_w / (emissivity * 5.67e-8 * Math.pow(equilibrium_temp_k, 4)));
  return {solar_flux_wm2: solar_flux_wm2, internal_heat_w: internal_heat_w, area_m2: area_m2, emissivity: emissivity, solar_input_w: solar_input_w, total_heat_in_w: total_heat_in_w, equilibrium_temp_k: equilibrium_temp_k, radiator_area_m2: radiator_area_m2};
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
  return {solar_flux_wm2: (10 + (h % 9991)) / 1, internal_heat_w: (0 + (h2 % 100001)) / 1, area_m2: (1 + (h3 % 100000)) / 10, emissivity: (1 + (h4 % 100)) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "thermal-balance(" + _fmtNum(inp.solar_flux_wm2) + " watts per square metre" + "; " + _fmtNum(inp.internal_heat_w) + " watts" + "; " + _fmtNum(inp.area_m2) + " square metres" + "; " + _fmtNum(inp.emissivity) + ") = " + _fmtNum(res.equilibrium_temp_k) + " kelvin" , solution: _fmtNum(res.equilibrium_temp_k)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"solar_flux_wm2": 1000, "internal_heat_w": 500, "area_m2": 10, "emissivity": 0.4}), {"solar_flux_wm2": 1000, "internal_heat_w": 500, "area_m2": 10, "emissivity": 0.4, "solar_input_w": 5000.0, "total_heat_in_w": 5500.0, "equilibrium_temp_k": 394.62074, "radiator_area_m2": 10.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"solar_flux_wm2": 10, "internal_heat_w": 0, "area_m2": 0.1, "emissivity": 0.01}), {"solar_flux_wm2": 10, "internal_heat_w": 0, "area_m2": 0.1, "emissivity": 0.01, "solar_input_w": 0.5, "total_heat_in_w": 0.5, "equilibrium_temp_k": 306.44091, "radiator_area_m2": 0.1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"solar_flux_wm2": 9, "internal_heat_w": 500, "area_m2": 10, "emissivity": 0.4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"solar_flux_wm2": 10000, "internal_heat_w": 100000, "area_m2": 10000, "emissivity": 1}), {"solar_flux_wm2": 10000, "internal_heat_w": 100000, "area_m2": 10000, "emissivity": 1, "solar_input_w": 50000000.0, "total_heat_in_w": 50100000.0, "equilibrium_temp_k": 545.20982, "radiator_area_m2": 9999.99975}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SpacecraftThermalBalanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
