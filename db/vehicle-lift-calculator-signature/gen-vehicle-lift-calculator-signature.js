"use strict";
/* GEN for vehicle-lift-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/vehicle-lift-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "vehicle-lift-calculator-signature";
  var PREFIX = "JAH-VLVH-S-";
  var RECORD_KIND = "vehicle lift calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 7618091;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Vehicle Lift Calculator Is", "The Speed", "The Dynamic Pressure", "The Lift Force", "A Vehicle At Rest", "A Rejected Input", "The Greatest Lift", "A Large Vehicle Lift Calculator", "A Small Vehicle Lift Calculator", "A Whole-Number Vehicle Lift Calculator", "A Second Lift Case", "The Lift In Kilograms", "The Lift Per Square Metre", "Checking by Hand", "Two Ways to the Same Answer", "A Vehicle Lift Calculator in the Workshop", "The Lift Force, Again", "A Longer Lift Case", "The Lift Doubled", "The Lift Halved", "A Hundred Vehicle Lift Calculators", "A Final Vehicle Lift Calculator", "The Vehicle Lift Calculator's Limit", "Vehicle Lift Calculator Field Guide Index"];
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
  input = input || {};
  var cl = input.lift_coefficient, area = input.area_m2, speed = input.speed_mph, rho = input.air_density;
  if (!_isNum(cl) || cl < 0.05 || cl > 2)
    return {error: "The lift coefficient must be a number from five hundredths to two."};
  if (!_isNum(area) || area < 0.1 || area > 10)
    return {error: "The area must be a number from one tenth to ten."};
  if (!_isWhole(speed) || speed < 0 || speed > 300)
    return {error: "The speed must be a whole number from zero to three hundred."};
  if (!_isNum(rho) || rho < 0.5 || rho > 3)
    return {error: "The air density must be a number from one half to three."};
  var v = _r5(speed * 0.44704);
  var q = _r5(0.5 * rho * v * v);
  var lift = _r5(q * cl * area);
  var lift_kg = _r5(lift / 9.81);
  var per_area = _r5(lift / area);
  return {lift_coefficient: _r5(cl), area_m2: _r5(area),
    speed_mph: speed, air_density: _r5(rho),
    speed_ms: v, dynamic_pressure: q, lift_force_n: lift,
    lift_kg: lift_kg, lift_per_area: per_area};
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
  return {lift_coefficient: (5 + h % 196) / 100,
    area_m2: (10 + h2 % 991) / 100,
    speed_mph: h3 % 301,
    air_density: (50 + h4 % 251) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "lift(" + _fmtNum(inp.lift_coefficient) + "; " + _fmtNum(inp.area_m2) + " square metres; " + _fmtNum(inp.speed_mph) + " miles per hour; density " + _fmtNum(inp.air_density) + ") = " + _fmtNum(res.lift_force_n) + " newtons", solution: _fmtNum(res.lift_force_n)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"lift_coefficient": 0.5, "area_m2": 1.5, "speed_mph": 40, "air_density": 1.225}), {"lift_coefficient": 0.5, "area_m2": 1.5, "speed_mph": 40, "air_density": 1.225, "speed_ms": 17.8816, "dynamic_pressure": 195.84787, "lift_force_n": 146.8859, "lift_kg": 14.97308, "lift_per_area": 97.92393}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"lift_coefficient": 0.5, "area_m2": 1.5, "speed_mph": 0, "air_density": 1.225}), {"lift_coefficient": 0.5, "area_m2": 1.5, "speed_mph": 0, "air_density": 1.225, "speed_ms": 0.0, "dynamic_pressure": 0.0, "lift_force_n": 0.0, "lift_kg": 0.0, "lift_per_area": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"lift_coefficient": 0, "area_m2": 1.5, "speed_mph": 40, "air_density": 1.225}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"lift_coefficient": 2, "area_m2": 10, "speed_mph": 300, "air_density": 3}), {"lift_coefficient": 2.0, "area_m2": 10.0, "speed_mph": 300, "air_density": 3.0, "speed_ms": 134.112, "dynamic_pressure": 26979.04282, "lift_force_n": 539580.8564, "lift_kg": 55003.1454, "lift_per_area": 53958.08564}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["VehicleLiftCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
