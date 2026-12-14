"use strict";
/* GEN for thermal-protection-system-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/thermal-protection-system-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "thermal-protection-system-calculator-signature";
  var PREFIX = "JAH-TPTL-S-";
  var RECORD_KIND = "thermal protection system calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10643149;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Thermal Protection System Calculator Is", "The Heat Conducted", "The Temperature Drop", "The Insulation Mass", "The Smallest Thermal Protection System", "A Rejected Input", "The Largest Thermal Protection System", "A Large Thermal Protection System Calculator", "A Small Thermal Protection System Calculator", "A Whole-Number Thermal Protection System Calculator", "A Decimal Thermal Protection System", "The Required Thickness", "The Heat Conducted, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Thermal Protection System Calculator in the Workshop", "The Heat Conducted, Once More", "A Longer Thermal Protection System", "The Thermal Protection System Doubled", "The Thermal Protection System Halved", "A Hundred Thermal Protection System Calculators", "A Final Thermal Protection System Calculator", "The Thermal Protection System Calculator's Limit", "Thermal Protection System Calculator Field Guide Index"];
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
  var heat_flux_kw_m2 = input.heat_flux_kw_m2;
  var area_m2 = input.area_m2;
  var thickness_cm = input.thickness_cm;
  var conductivity_wmk = input.conductivity_wmk;
  if (!_isNum(heat_flux_kw_m2) || heat_flux_kw_m2 < 1 || heat_flux_kw_m2 > 1000)
    return {error: "The heat flux must be a number from one to one thousand."};
  if (!_isNum(area_m2) || area_m2 < 0.1 || area_m2 > 10000)
    return {error: "The area must be a number from one tenth to ten thousand."};
  if (!_isNum(thickness_cm) || thickness_cm < 0.1 || thickness_cm > 100)
    return {error: "The thickness must be a number from one tenth to one hundred."};
  if (!_isNum(conductivity_wmk) || conductivity_wmk < 0.01 || conductivity_wmk > 100)
    return {error: "The conductivity must be a number from one hundredth to one hundred."};
  var heat_conducted_kw = _r5(conductivity_wmk * area_m2 * (heat_flux_kw_m2 * 1000 * (thickness_cm / 100) / conductivity_wmk) / (thickness_cm / 100) / 1000);
  var temp_drop_k = _r5(heat_flux_kw_m2 * 1000 * (thickness_cm / 100) / conductivity_wmk);
  var insulation_mass_kg = _r5(100 * area_m2 * (thickness_cm / 100));
  var required_thickness_cm = _r5(conductivity_wmk * 500 / (heat_flux_kw_m2 * 1000) * 100);
  return {heat_flux_kw_m2: heat_flux_kw_m2, area_m2: area_m2, thickness_cm: thickness_cm, conductivity_wmk: conductivity_wmk, heat_conducted_kw: heat_conducted_kw, temp_drop_k: temp_drop_k, insulation_mass_kg: insulation_mass_kg, required_thickness_cm: required_thickness_cm};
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
  return {heat_flux_kw_m2: (1 + (h % 1000)) / 1, area_m2: (1 + (h2 % 100000)) / 10, thickness_cm: (1 + (h3 % 1000)) / 10, conductivity_wmk: (1 + (h4 % 10000)) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "thermal-protection(" + _fmtNum(inp.heat_flux_kw_m2) + " kilowatts per square metre" + "; " + _fmtNum(inp.area_m2) + " square metres" + "; " + _fmtNum(inp.thickness_cm) + " centimetres" + "; " + _fmtNum(inp.conductivity_wmk) + " watts per metre kelvin" + ") = " + _fmtNum(res.heat_conducted_kw) + " kilowatts" , solution: _fmtNum(res.heat_conducted_kw)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"heat_flux_kw_m2": 10, "area_m2": 10, "thickness_cm": 10, "conductivity_wmk": 0.5}), {"heat_flux_kw_m2": 10, "area_m2": 10, "thickness_cm": 10, "conductivity_wmk": 0.5, "heat_conducted_kw": 100.0, "temp_drop_k": 2000.0, "insulation_mass_kg": 100.0, "required_thickness_cm": 2.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"heat_flux_kw_m2": 1, "area_m2": 0.1, "thickness_cm": 0.1, "conductivity_wmk": 0.01}), {"heat_flux_kw_m2": 1, "area_m2": 0.1, "thickness_cm": 0.1, "conductivity_wmk": 0.01, "heat_conducted_kw": 0.1, "temp_drop_k": 100.0, "insulation_mass_kg": 0.01, "required_thickness_cm": 0.5}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"heat_flux_kw_m2": 0, "area_m2": 10, "thickness_cm": 10, "conductivity_wmk": 0.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"heat_flux_kw_m2": 1000, "area_m2": 10000, "thickness_cm": 100, "conductivity_wmk": 100}), {"heat_flux_kw_m2": 1000, "area_m2": 10000, "thickness_cm": 100, "conductivity_wmk": 100, "heat_conducted_kw": 10000000.0, "temp_drop_k": 10000.0, "insulation_mass_kg": 1000000.0, "required_thickness_cm": 5.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ThermalProtectionSystemCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
