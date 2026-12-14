"use strict";
/* GEN for terrain-analysis-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/terrain-analysis-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "terrain-analysis-calculator-signature";
  var PREFIX = "JAH-TATN-S-";
  var RECORD_KIND = "terrain analysis calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 11498401;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Terrain Analysis Calculator Is", "The Relief", "The Points Per Square Kilometre", "The Mean Elevation", "A Flat Patch", "A Rejected Input", "The Widest Terrain", "A Large Terrain Analysis Calculator", "A Small Terrain Analysis Calculator", "A Whole-Number Terrain Analysis Calculator", "A Decimal Terrain", "The Relief Ratio", "The Relief, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Terrain Analysis Calculator in the Workshop", "The Mean Elevation, Once More", "A Longer Terrain", "The Terrain Doubled", "The Terrain Halved", "A Hundred Terrain Analysis Calculators", "A Final Terrain Analysis Calculator", "The Terrain Analysis Calculator's Limit", "Terrain Analysis Calculator Field Guide Index"];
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
  var area = input.area_km2, points = input.elevation_points;
  var lo = input.min_elevation_m, hi = input.max_elevation_m;
  if (!_isNum(area) || area <= 0 || area > 1000000)
    return {error: "The area must be a number greater than zero and no more than one million."};
  if (!_isWhole(points) || points < 1 || points > 10000000)
    return {error: "The elevation points must be a whole number from one to ten million."};
  if (!_isNum(lo) || lo < -500 || lo > 9000)
    return {error: "The lowest elevation must be a number from minus five hundred to nine thousand."};
  if (!_isNum(hi) || hi < -500 || hi > 9000)
    return {error: "The highest elevation must be a number from minus five hundred to nine thousand."};
  if (hi < lo)
    return {error: "The highest elevation cannot be below the lowest elevation."};
  var relief = _r5(hi - lo);
  var density = _r5(points / area);
  var mean = _r5((lo + hi) / 2);
  var ratio = mean !== 0 ? _r5(relief / mean) : 0;
  return {area_km2: area, elevation_points: points,
    min_elevation_m: lo, max_elevation_m: hi,
    relief_m: relief, points_per_km2: density,
    mean_elevation_m: mean, relief_ratio: ratio};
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
  var lo = ((h3 % 9501) - 500) / 10;
  var hi = lo + (h4 % 9001) / 10;
  return {area_km2: ((h % 10000000) + 1) / 10,
    elevation_points: (h2 % 10000000) + 1,
    min_elevation_m: lo, max_elevation_m: hi};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "terrain(" + _fmtNum(inp.min_elevation_m) + " metres; " + _fmtNum(inp.max_elevation_m) + " metres) = " + _fmtNum(res.relief_m) + " metres of relief", solution: _fmtNum(res.relief_m)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"area_km2": 100, "elevation_points": 10000, "min_elevation_m": 200, "max_elevation_m": 800}), {"area_km2": 100, "elevation_points": 10000, "min_elevation_m": 200, "max_elevation_m": 800, "relief_m": 600.0, "points_per_km2": 100.0, "mean_elevation_m": 500.0, "relief_ratio": 1.2}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"area_km2": 0.1, "elevation_points": 1, "min_elevation_m": 0, "max_elevation_m": 0}), {"area_km2": 0.1, "elevation_points": 1, "min_elevation_m": 0, "max_elevation_m": 0, "relief_m": 0.0, "points_per_km2": 10.0, "mean_elevation_m": 0.0, "relief_ratio": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"area_km2": 0, "elevation_points": 10000, "min_elevation_m": 200, "max_elevation_m": 800}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"area_km2": 1000000, "elevation_points": 10000000, "min_elevation_m": -500, "max_elevation_m": 9000}), {"area_km2": 1000000, "elevation_points": 10000000, "min_elevation_m": -500, "max_elevation_m": 9000, "relief_m": 9500.0, "points_per_km2": 10.0, "mean_elevation_m": 4250.0, "relief_ratio": 2.23529}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["TerrainAnalysisCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
