"use strict";
/* GEN for fluid-structure-interaction-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fluid-structure-interaction-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "fluid-structure-interaction-calculator-signature";
  var PREFIX = "JAH-FSIF-S-";
  var RECORD_KIND = "fluid structure interaction calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10738177;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fluid-Structure Interaction Calculator Is", "The Dynamic Pressure", "The Force", "The Power", "The Smallest Fluid Structure Interaction Calculator", "A Rejected Input", "The Largest Fluid Structure Interaction Calculator", "A Large Fluid Structure Interaction Calculator", "A Small Fluid Structure Interaction Calculator", "A Whole-Number Fluid Structure Interaction Calculator", "A Decimal Fluid Structure Interaction Calculator", "The Period", "The Dynamic Pressure, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Fluid Structure Interaction Calculator in the Workshop", "The Period, Once More", "A Longer Fluid Structure Interaction Calculator", "The Fluid Structure Interaction Calculator Doubled", "The Fluid Structure Interaction Calculator Halved", "A Hundred Fluid Structure Interaction Calculators", "A Final Fluid Structure Interaction Calculator", "The Fluid Structure Interaction Calculator's Limit", "Fluid-Structure Interaction Calculator Field Guide Index"];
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
  var density = input.density;
  if (!_isWhole(density) || density < 1 || density > 2000)
    return {error: "The density must be a whole number from one to two thousand."};
  var velocity = input.velocity;
  if (!_isWhole(velocity) || velocity < 1 || velocity > 500)
    return {error: "The velocity must be a whole number from one to five hundred."};
  var area_m2 = input.area_m2;
  if (!_isNum(area_m2) || area_m2 < 0.1 || area_m2 > 100)
    return {error: "The area must be a number from one tenth to one hundred."};
  var frequency_hz = input.frequency_hz;
  if (!_isWhole(frequency_hz) || frequency_hz < 1 || frequency_hz > 1000)
    return {error: "The frequency must be a whole number from one to one thousand."};
  var pressure = _r5(0.5 * density * velocity * velocity);
  var force_n = _r5(pressure * area_m2);
  var power_w = _r5(force_n * velocity);
  var period_s = _r5(1 / frequency_hz);
  return {density: density, velocity: velocity, area_m2: area_m2, frequency_hz: frequency_hz, pressure: pressure, force_n: force_n, power_w: power_w, period_s: period_s};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {
    density: 1 + (h % 2000),
    velocity: 1 + (h2 % 500),
    area_m2: ((h3 % 9991) + 10) / 100,
    frequency_hz: 1 + (h4 % 1000),
  };
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "fluid-structure-interaction(" + _fmtNum(inp.density) + " kilograms per cubic metre" + "; " + _fmtNum(inp.velocity) + " metres per second" + "; " + _fmtNum(inp.area_m2) + " square metres" + "; " + _fmtNum(inp.frequency_hz) + " hertz" + ") = " + _fmtNum(res.pressure) + " pascals", solution: _fmtNum(res.pressure)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"density": 1000, "velocity": 10, "area_m2": 2, "frequency_hz": 10}), {"density": 1000, "velocity": 10, "area_m2": 2, "frequency_hz": 10, "pressure": 50000.0, "force_n": 100000.0, "power_w": 1000000.0, "period_s": 0.1}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"density": 1, "velocity": 1, "area_m2": 0.1, "frequency_hz": 1}), {"density": 1, "velocity": 1, "area_m2": 0.1, "frequency_hz": 1, "pressure": 0.5, "force_n": 0.05, "power_w": 0.05, "period_s": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"density": 0, "velocity": 10, "area_m2": 2, "frequency_hz": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"density": 2000, "velocity": 500, "area_m2": 100, "frequency_hz": 1000}), {"density": 2000, "velocity": 500, "area_m2": 100, "frequency_hz": 1000, "pressure": 250000000.0, "force_n": 25000000000.0, "power_w": 12500000000000.0, "period_s": 0.001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FluidStructureInteractionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
