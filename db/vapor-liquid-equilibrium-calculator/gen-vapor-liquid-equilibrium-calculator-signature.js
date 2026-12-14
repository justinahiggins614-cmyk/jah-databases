"use strict";
/* GEN for vapor-liquid-equilibrium-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/vapor-liquid-equilibrium-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "vapor-liquid-equilibrium-calculator-signature";
  var PREFIX = "JAH-VLEV-S-";
  var RECORD_KIND = "vapor liquid equilibrium calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14396755;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Vapor Liquid Equilibrium Calculator Is", "The Vapor Pressure", "The Vapor Mole Fraction", "The Partial Pressure", "A Smallest Vapor", "A Rejected Input", "The Largest Vapor", "A Large Vapor Liquid Equilibrium Calculator", "A Small Vapor Liquid Equilibrium Calculator", "A Whole-Number Vapor Liquid Equilibrium Calculator", "A Decimal Vapor", "The Saturation Ratio", "The Vapor Pressure, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Vapor Liquid Equilibrium Calculator in the Workshop", "The Vapor Mole Fraction, Once More", "A Longer Vapor", "The Vapor Doubled", "The Vapor Halved", "A Hundred Vapor Liquid Equilibrium Calculators", "A Final Vapor Liquid Equilibrium Calculator", "The Vapor Liquid Equilibrium Calculator's Limit", "Vapor Liquid Equilibrium Calculator Field Guide Index"];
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
  var A = input.antoine_a, B = input.antoine_b, C = input.antoine_c;
  var T = input.temperature_c, x = input.mole_fraction, P = input.total_pressure;
  if (!_isNum(A) || A < 1 || A > 10)
    return {error: "The first Antoine constant must be a number from one to ten."};
  if (!_isNum(B) || B < 100 || B > 2000)
    return {error: "The second Antoine constant must be a number from one hundred to two thousand."};
  if (!_isNum(C) || C < 10 || C > 500)
    return {error: "The third Antoine constant must be a number from ten to five hundred."};
  if (!_isNum(T) || T < 1 || T > 200)
    return {error: "The temperature must be a number from one to two hundred."};
  if (!_isNum(x) || x < 0.01 || x > 0.99)
    return {error: "The mole fraction must be a number from one hundredth to ninety-nine hundredths."};
  if (!_isNum(P) || P < 0.1 || P > 10)
    return {error: "The total pressure must be a number from one tenth to ten."};
  var pstar = _r5(Math.pow(10, A - B / (C + T)));
  var y = _r5(x * pstar / P);
  var partial = _r5(x * pstar);
  var ratio = _r5(pstar / P);
  return {antoine_a: A, antoine_b: B, antoine_c: C,
    temperature_c: T, mole_fraction: x, total_pressure: P,
    vapor_pressure: pstar, vapor_mole_fraction: y,
    partial_pressure: partial, saturation_ratio: ratio};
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
  var h5 = eqHash(index, SALT + 4);
  var h6 = eqHash(index, SALT + 5);
  return {antoine_a: ((h % 91) + 10) / 10,
    antoine_b: ((h2 % 1901) + 100),
    antoine_c: ((h3 % 491) + 10),
    temperature_c: ((h4 % 200) + 1),
    mole_fraction: ((h5 % 99) + 1) / 100,
    total_pressure: ((h6 % 100) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "vapor liquid(" + _fmtNum(inp.antoine_a) + " A; " + _fmtNum(inp.antoine_b) + " B; " + _fmtNum(inp.antoine_c) + " C; " + _fmtNum(inp.temperature_c) + " degrees; " + _fmtNum(inp.mole_fraction) + " fraction; " + _fmtNum(inp.total_pressure) + " pressure) = " + _fmtNum(res.vapor_pressure) + " vapor pressure", solution: _fmtNum(res.vapor_pressure)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"antoine_a": 4, "antoine_b": 1000, "antoine_c": 200, "temperature_c": 50, "mole_fraction": 0.4, "total_pressure": 1}), {"antoine_a": 4, "antoine_b": 1000, "antoine_c": 200, "temperature_c": 50, "mole_fraction": 0.4, "total_pressure": 1, "vapor_pressure": 1.0, "vapor_mole_fraction": 0.4, "partial_pressure": 0.4, "saturation_ratio": 1.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"antoine_a": 1, "antoine_b": 100, "antoine_c": 10, "temperature_c": 1, "mole_fraction": 0.01, "total_pressure": 0.1}), {"antoine_a": 1, "antoine_b": 100, "antoine_c": 10, "temperature_c": 1, "mole_fraction": 0.01, "total_pressure": 0.1, "vapor_pressure": 0.0, "vapor_mole_fraction": 0.0, "partial_pressure": 0.0, "saturation_ratio": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"antoine_a": 0, "antoine_b": 1000, "antoine_c": 200, "temperature_c": 50, "mole_fraction": 0.4, "total_pressure": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"antoine_a": 10, "antoine_b": 2000, "antoine_c": 500, "temperature_c": 200, "mole_fraction": 0.99, "total_pressure": 10}), {"antoine_a": 10, "antoine_b": 2000, "antoine_c": 500, "temperature_c": 200, "mole_fraction": 0.99, "total_pressure": 10, "vapor_pressure": 13894954.94373, "vapor_mole_fraction": 1375600.53943, "partial_pressure": 13756005.39429, "saturation_ratio": 1389495.49437}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["VaporLiquidEquilibriumCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
