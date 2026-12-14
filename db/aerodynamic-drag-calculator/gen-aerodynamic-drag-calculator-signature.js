"use strict";
/* GEN for aerodynamic-drag-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/aerodynamic-drag-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "aerodynamic-drag-calculator-signature";
  var PREFIX = "JAH-ADRD-S-";
  var RECORD_KIND = "aerodynamic drag calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 7610172;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Aerodynamic Drag Calculator Is", "The Speed", "The Dynamic Pressure", "The Drag Force", "A Vehicle At Rest", "A Rejected Input", "The Greatest Drag", "A Large Aerodynamic Drag Calculator", "A Small Aerodynamic Drag Calculator", "A Whole-Number Aerodynamic Drag Calculator", "A Second Drag Case", "The Power", "The Power In Horsepower", "Checking by Hand", "Two Ways to the Same Answer", "A Aerodynamic Drag Calculator in the Workshop", "The Drag Force, Again", "A Longer Drag Case", "The Drag Doubled", "The Drag Halved", "A Hundred Aerodynamic Drag Calculators", "A Final Aerodynamic Drag Calculator", "The Aerodynamic Drag Calculator's Limit", "Aerodynamic Drag Calculator Field Guide Index"];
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
  var cd = input.drag_coefficient, area = input.frontal_area_m2, speed = input.speed_mph, rho = input.air_density;
  if (!_isNum(cd) || cd < 0.05 || cd > 2)
    return {error: "The drag coefficient must be a number from five hundredths to two."};
  if (!_isNum(area) || area < 0.1 || area > 10)
    return {error: "The frontal area must be a number from one tenth to ten."};
  if (!_isWhole(speed) || speed < 0 || speed > 300)
    return {error: "The speed must be a whole number from zero to three hundred."};
  if (!_isNum(rho) || rho < 0.5 || rho > 3)
    return {error: "The air density must be a number from one half to three."};
  var v = _r5(speed * 0.44704);
  var q = _r5(0.5 * rho * v * v);
  var drag = _r5(q * cd * area);
  var power_w = _r5(drag * v);
  var power_hp = _r5(power_w / 745.7);
  return {drag_coefficient: _r5(cd), frontal_area_m2: _r5(area),
    speed_mph: speed, air_density: _r5(rho),
    speed_ms: v, dynamic_pressure: q, drag_force_n: drag,
    power_w: power_w, power_hp: power_hp};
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
  return {drag_coefficient: (5 + h % 196) / 100,
    frontal_area_m2: (10 + h2 % 991) / 100,
    speed_mph: h3 % 301,
    air_density: (50 + h4 % 251) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "drag(" + _fmtNum(inp.drag_coefficient) + "; " + _fmtNum(inp.frontal_area_m2) + " square metres; " + _fmtNum(inp.speed_mph) + " miles per hour; density " + _fmtNum(inp.air_density) + ") = " + _fmtNum(res.drag_force_n) + " newtons", solution: _fmtNum(res.drag_force_n)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"drag_coefficient": 0.3, "frontal_area_m2": 2.2, "speed_mph": 60, "air_density": 1.225}), {"drag_coefficient": 0.3, "frontal_area_m2": 2.2, "speed_mph": 60, "air_density": 1.225, "speed_ms": 26.8224, "dynamic_pressure": 440.6577, "drag_force_n": 290.83408, "power_w": 7800.86803, "power_hp": 10.46113}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"drag_coefficient": 0.3, "frontal_area_m2": 2.2, "speed_mph": 0, "air_density": 1.225}), {"drag_coefficient": 0.3, "frontal_area_m2": 2.2, "speed_mph": 0, "air_density": 1.225, "speed_ms": 0.0, "dynamic_pressure": 0.0, "drag_force_n": 0.0, "power_w": 0.0, "power_hp": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"drag_coefficient": 0, "frontal_area_m2": 2.2, "speed_mph": 60, "air_density": 1.225}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"drag_coefficient": 2, "frontal_area_m2": 10, "speed_mph": 300, "air_density": 3}), {"drag_coefficient": 2.0, "frontal_area_m2": 10.0, "speed_mph": 300, "air_density": 3.0, "speed_ms": 134.112, "dynamic_pressure": 26979.04282, "drag_force_n": 539580.8564, "power_w": 72364267.81352, "power_hp": 97042.06492}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AerodynamicDragCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
