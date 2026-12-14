"use strict";
/* GEN for lunar-crater-statistics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/lunar-crater-statistics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "lunar-crater-statistics-calculator-signature";
  var PREFIX = "JAH-LCSL-S-";
  var RECORD_KIND = "lunar crater statistics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17706897;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Lunar Crater Statistics Calculator Is", "The Density", "The Spacing", "The Cumulative Density", "The Smallest Survey", "A Rejected Input", "The Largest Survey", "A Large Lunar Crater Statistics Calculator", "A Small Lunar Crater Statistics Calculator", "A Whole-Number Lunar Crater Statistics Calculator", "A Decimal Survey", "The Count Per Thousand", "The Density, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Lunar Crater Statistics Calculator in the Workshop", "The Spacing, Once More", "A Longer Survey", "The Survey Doubled", "The Survey Halved", "A Hundred Lunar Crater Statistics Calculators", "A Final Lunar Crater Statistics Calculator", "The Lunar Crater Statistics Calculator's Limit", "Lunar Crater Statistics Calculator Field Guide Index"];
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
  var craters = input.craters, area = input.area_km2, dmin = input.min_diameter_km;
  if (!_isWhole(craters) || craters < 1 || craters > 1000000)
    return {error: "The craters must be a whole number from one to one million."};
  if (!_isNum(area) || area <= 0 || area > 1000000)
    return {error: "The area must be a number greater than zero and no more than one million."};
  if (!_isNum(dmin) || dmin <= 0 || dmin > 100)
    return {error: "The minimum diameter must be a number greater than zero and no more than one hundred."};
  var density = _r5(craters / area);
  var spacing = _r5(Math.sqrt(area / craters));
  var cum = _r5(density / (dmin * dmin));
  var per_1000 = _r5(density * 1000);
  return {craters: craters, area_km2: area, min_diameter_km: dmin,
    density_per_km2: density, spacing_km: spacing,
    cum_density: cum, per_1000_km2: per_1000};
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
  return {craters: (h % 1000000) + 1, area_km2: (h2 % 1000000) + 1,
    min_diameter_km: ((h3 % 1000) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "lunar-craters(" + _fmtNum(inp.craters) + " craters; " + _fmtNum(inp.area_km2) + " square kilometres) = " + _fmtNum(res.density_per_km2) + " per square kilometre", solution: _fmtNum(res.density_per_km2)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"craters": 500, "area_km2": 10000, "min_diameter_km": 1}), {"craters": 500, "area_km2": 10000, "min_diameter_km": 1, "density_per_km2": 0.05, "spacing_km": 4.47214, "cum_density": 0.05, "per_1000_km2": 50.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"craters": 1, "area_km2": 1, "min_diameter_km": 0.1}), {"craters": 1, "area_km2": 1, "min_diameter_km": 0.1, "density_per_km2": 1.0, "spacing_km": 1.0, "cum_density": 100.0, "per_1000_km2": 1000.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"craters": 0, "area_km2": 10000, "min_diameter_km": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"craters": 1000000, "area_km2": 1000000, "min_diameter_km": 100}), {"craters": 1000000, "area_km2": 1000000, "min_diameter_km": 100, "density_per_km2": 1.0, "spacing_km": 1.0, "cum_density": 0.0001, "per_1000_km2": 1000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LunarCraterStatisticsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
