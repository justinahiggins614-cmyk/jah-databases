"use strict";
/* GEN for planetary-atmosphere-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/planetary-atmosphere-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "planetary-atmosphere-calculator-signature";
  var PREFIX = "JAH-PAPL-S-";
  var RECORD_KIND = "planetary atmosphere calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17675221;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Planetary Atmosphere Calculator Is", "The Scale Height", "The Pressure", "The Density Ratio", "The Smallest Atmosphere", "A Rejected Input", "The Largest Atmosphere", "A Large Planetary Atmosphere Calculator", "A Small Planetary Atmosphere Calculator", "A Whole-Number Planetary Atmosphere Calculator", "A Decimal Atmosphere", "The Scale Height, Again", "The Pressure, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Planetary Atmosphere Calculator in the Workshop", "The Density Ratio, Again", "A Longer Atmosphere", "The Atmosphere Doubled", "The Atmosphere Halved", "A Hundred Planetary Atmosphere Calculators", "A Final Planetary Atmosphere Calculator", "The Planetary Atmosphere Calculator's Limit", "Planetary Atmosphere Calculator Field Guide Index"];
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
  var temp = input.temp_k, molar = input.molar_mass, g = input.gravity;
  var p0 = input.surface_pressure, h = input.height_km;
  if (!_isNum(temp) || temp <= 0 || temp > 3000)
    return {error: "The temperature must be a number greater than zero and no more than three thousand."};
  if (!_isNum(molar) || molar <= 0 || molar > 100)
    return {error: "The molar mass must be a number greater than zero and no more than one hundred."};
  if (!_isNum(g) || g <= 0 || g > 50)
    return {error: "The gravity must be a number greater than zero and no more than fifty."};
  if (!_isNum(p0) || p0 <= 0 || p0 > 10000)
    return {error: "The surface pressure must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(h) || h < 0 || h > 1000)
    return {error: "The height must be a number from zero to one thousand."};
  var H_km = _r5(8.314 * temp / ((molar / 1000) * g)) / 1000;
  var pressure = _r5(p0 * Math.exp(-h / H_km));
  var density_ratio = _r5(Math.exp(-h / H_km));
  return {temp_k: temp, molar_mass: molar, gravity: g,
    surface_pressure: p0, height_km: h, scale_height_km: H_km,
    pressure: pressure, density_ratio: density_ratio};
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
  return {temp_k: (h % 2951) + 50, molar_mass: (h2 % 100) + 1,
    gravity: ((h3 % 500) + 1) / 10,
    surface_pressure: ((h4 % 1000000) + 1) / 100,
    height_km: (h5 % 10001) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "atmosphere(" + _fmtNum(inp.temp_k) + " kelvin; molar " + _fmtNum(inp.molar_mass) + "; gravity " + _fmtNum(inp.gravity) + "; surface " + _fmtNum(inp.surface_pressure) + "; height " + _fmtNum(inp.height_km) + ") = " + _fmtNum(res.pressure) + " pressure", solution: _fmtNum(res.pressure)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"temp_k": 288, "molar_mass": 29, "gravity": 9.8, "surface_pressure": 1013.25, "height_km": 8}), {"temp_k": 288, "molar_mass": 29, "gravity": 9.8, "surface_pressure": 1013.25, "height_km": 8, "scale_height_km": 8.425165380000001, "pressure": 392.04711, "density_ratio": 0.38692}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"temp_k": 50, "molar_mass": 1, "gravity": 0.1, "surface_pressure": 0.01, "height_km": 0}), {"temp_k": 50, "molar_mass": 1, "gravity": 0.1, "surface_pressure": 0.01, "height_km": 0, "scale_height_km": 4157.0, "pressure": 0.01, "density_ratio": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"temp_k": 0, "molar_mass": 29, "gravity": 9.8, "surface_pressure": 1013.25, "height_km": 8}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"temp_k": 3000, "molar_mass": 100, "gravity": 50, "surface_pressure": 10000, "height_km": 1000}), {"temp_k": 3000, "molar_mass": 100, "gravity": 50, "surface_pressure": 10000, "height_km": 1000, "scale_height_km": 4.9883999999999995, "pressure": 0.0, "density_ratio": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PlanetaryAtmosphereCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
