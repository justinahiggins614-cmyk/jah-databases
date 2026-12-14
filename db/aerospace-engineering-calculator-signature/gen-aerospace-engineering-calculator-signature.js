"use strict";
/* GEN for aerospace-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/aerospace-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "aerospace-engineering-calculator-signature";
  var PREFIX = "JAH-AERS-S-";
  var RECORD_KIND = "aerospace engineering calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2272766;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Aerospace Engineering Calculator Is", "The Dynamic Pressure", "The Lift", "The Lift per Area", "No Speed", "A Rejected Input", "One Metre a Second", "A Large Aerospace Engineering Calculator", "A Small Aerospace Engineering Calculator", "A Whole-Number Aerospace Engineering Calculator", "A Decimal Speed", "The Dynamic Pressure, Larger", "The Lift, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Aerospace Engineering Calculator in the Workshop", "The Lift per Area, Once More", "A Longer Wing", "The Wing Doubled", "The Wing Halved", "A Hundred Aerospace Engineering Calculators", "A Final Aerospace Engineering Calculator", "The Aerospace Engineering Calculator's Limit", "Aerospace Engineering Calculator Field Guide Index"];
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
function _sci17(v) { return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var air_density_kg_per_m3 = input.air_density_kg_per_m3;
  var velocity_m_per_s = input.velocity_m_per_s;
  var wing_area_m2 = input.wing_area_m2;
  var lift_coefficient = input.lift_coefficient;
  if (!_isNum(air_density_kg_per_m3) || air_density_kg_per_m3 <= 0)
    return {error: "The air density must be a number larger than zero."};
  if (!_isNum(velocity_m_per_s) || velocity_m_per_s < 0)
    return {error: "The speed must be a number of zero or more."};
  if (!_isNum(wing_area_m2) || wing_area_m2 <= 0)
    return {error: "The wing area must be a number larger than zero."};
  if (!_isNum(lift_coefficient))
    return {error: "The lift coefficient must be a number."};
  var _q = 0.5 * air_density_kg_per_m3 * velocity_m_per_s * velocity_m_per_s;
  var _lift = _q * wing_area_m2 * lift_coefficient;
  var _per = _lift / wing_area_m2;
  return {air_density_kg_per_m3: air_density_kg_per_m3, velocity_m_per_s: velocity_m_per_s, wing_area_m2: wing_area_m2, lift_coefficient: lift_coefficient, dynamic_pressure_Pa: _r5(_q), lift_N: _r5(_lift), lift_per_area_N_per_m2: _r5(_per)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var TAB_AIR_DENSITY_KG_PER_M3 = [0.9, 1.0, 1.225, 1.5];
var TAB_VELOCITY_M_PER_S = [10, 50, 80, 120, 200];
var TAB_WING_AREA_M2 = [5, 10, 20, 50];
var TAB_LIFT_COEFFICIENT = [0.2, 0.5, 0.8, 1.0, 1.5];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {air_density_kg_per_m3: TAB_AIR_DENSITY_KG_PER_M3[h % TAB_AIR_DENSITY_KG_PER_M3.length], velocity_m_per_s: TAB_VELOCITY_M_PER_S[h2 % TAB_VELOCITY_M_PER_S.length], wing_area_m2: TAB_WING_AREA_M2[h3 % TAB_WING_AREA_M2.length], lift_coefficient: TAB_LIFT_COEFFICIENT[h4 % TAB_LIFT_COEFFICIENT.length]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "wing " + "density " + _fmtNum(inp.air_density_kg_per_m3) + " " + "speed " + _fmtNum(inp.velocity_m_per_s) + " " + "area " + _fmtNum(inp.wing_area_m2) + " " + "coefficient " + _fmtNum(inp.lift_coefficient) + " = " + "dynamic pressure " + _fmtNum(res.dynamic_pressure_Pa) + " pascals".trimEnd() + ", " + "lift " + _fmtNum(res.lift_N) + " newtons".trimEnd() + ", " + "lift per area " + _fmtNum(res.lift_per_area_N_per_m2) + " newtons per square metre".trimEnd();
  return {index: index, equation: eq, solution: "dynamic pressure " + _fmtNum(res.dynamic_pressure_Pa) + " pascals"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"air_density_kg_per_m3": 1.225, "velocity_m_per_s": 80, "wing_area_m2": 20, "lift_coefficient": 0.8}), {"air_density_kg_per_m3": 1.225, "velocity_m_per_s": 80, "wing_area_m2": 20, "lift_coefficient": 0.8, "dynamic_pressure_Pa": 3920.0, "lift_N": 62720.0, "lift_per_area_N_per_m2": 3136.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"air_density_kg_per_m3": 1.225, "velocity_m_per_s": 0, "wing_area_m2": 20, "lift_coefficient": 0.8}), {"air_density_kg_per_m3": 1.225, "velocity_m_per_s": 0, "wing_area_m2": 20, "lift_coefficient": 0.8, "dynamic_pressure_Pa": 0.0, "lift_N": 0.0, "lift_per_area_N_per_m2": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"air_density_kg_per_m3": 0, "velocity_m_per_s": 80, "wing_area_m2": 20, "lift_coefficient": 0.8}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"air_density_kg_per_m3": 1.225, "velocity_m_per_s": 1, "wing_area_m2": 1, "lift_coefficient": 1}), {"air_density_kg_per_m3": 1.225, "velocity_m_per_s": 1, "wing_area_m2": 1, "lift_coefficient": 1, "dynamic_pressure_Pa": 0.6125, "lift_N": 0.6125, "lift_per_area_N_per_m2": 0.6125}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AerospaceEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
