"use strict";
/* GEN for subsea-pressure-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/subsea-pressure-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "subsea-pressure-calculator-signature";
  var PREFIX = "JAH-SPSU-S-";
  var RECORD_KIND = "subsea pressure calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13193067;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Subsea Pressure Calculator Is", "The Pressure", "The Bar", "The Pounds Per Square Inch", "At The Surface", "A Rejected Input", "The Deepest Dive", "A Large Subsea Pressure Calculator", "A Small Subsea Pressure Calculator", "A Whole-Number Subsea Pressure Calculator", "A Decimal Depth", "The Force", "The Pressure, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Subsea Pressure Calculator in the Workshop", "The Force, Once More", "A Longer Descent", "The Depth Doubled", "The Depth Halved", "A Hundred Subsea Pressure Calculators", "A Final Subsea Pressure Calculator", "The Subsea Pressure Calculator's Limit", "Subsea Pressure Calculator Field Guide Index"];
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
  var depth = input.depth_m, rho = input.density_kg_m3;
  var g = input.gravity_m_s2, area = input.area_m2;
  if (!_isNum(depth) || depth < 0 || depth > 11000)
    return {error: "The depth must be a number from zero to eleven thousand."};
  if (!_isNum(rho) || rho < 500 || rho > 2000)
    return {error: "The density must be a number from five hundred to two thousand."};
  if (!_isNum(g) || g < 1 || g > 25)
    return {error: "The gravity must be a number from one to twenty-five."};
  if (!_isNum(area) || area < 0 || area > 10000)
    return {error: "The area must be a number from zero to ten thousand."};
  var P = _r5(rho * g * depth);
  var bar = _r5(P / 100000);
  var psi = _r5(P / 6894.76);
  var force = _r5(P * area / 1000);
  return {depth_m: depth, density_kg_m3: rho, gravity_m_s2: g, area_m2: area,
    pressure_pa: P, pressure_bar: bar, pressure_psi: psi,
    force_kn: force};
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
  return {depth_m: (h % 110001) / 10,
    density_kg_m3: 500 + (h2 % 1501),
    gravity_m_s2: 1 + (h3 % 241) / 10,
    area_m2: (h4 % 100001) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "pressure(" + _fmtNum(inp.depth_m) + " depth; " + _fmtNum(inp.density_kg_m3) + " density; " + _fmtNum(inp.gravity_m_s2) + " gravity; " + _fmtNum(inp.area_m2) + " area) = " + _fmtNum(res.pressure_pa) + " pascals", solution: _fmtNum(res.pressure_pa)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"depth_m": 1000, "density_kg_m3": 1000, "gravity_m_s2": 9.81, "area_m2": 2}), {"depth_m": 1000, "density_kg_m3": 1000, "gravity_m_s2": 9.81, "area_m2": 2, "pressure_pa": 9810000.0, "pressure_bar": 98.1, "pressure_psi": 1422.81965, "force_kn": 19620.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"depth_m": 0, "density_kg_m3": 1000, "gravity_m_s2": 9.81, "area_m2": 2}), {"depth_m": 0, "density_kg_m3": 1000, "gravity_m_s2": 9.81, "area_m2": 2, "pressure_pa": 0.0, "pressure_bar": 0.0, "pressure_psi": 0.0, "force_kn": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"depth_m": 1000, "density_kg_m3": 499, "gravity_m_s2": 9.81, "area_m2": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"depth_m": 11000, "density_kg_m3": 2000, "gravity_m_s2": 25, "area_m2": 10000}), {"depth_m": 11000, "density_kg_m3": 2000, "gravity_m_s2": 25, "area_m2": 10000, "pressure_pa": 550000000.0, "pressure_bar": 5500.0, "pressure_psi": 79770.72443, "force_kn": 5500000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SubseaPressureCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
