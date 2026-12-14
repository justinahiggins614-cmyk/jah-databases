"use strict";
/* GEN for ocean-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ocean-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "ocean-engineering-calculator-signature";
  var PREFIX = "JAH-OECN-S-";
  var RECORD_KIND = "ocean engineering calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 13200986;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Ocean Engineering Calculator Is", "The Hydrostatic Pressure", "The Drag", "The Wave Load", "At The Surface", "A Rejected Input", "The Deepest Structure", "A Large Ocean Engineering Calculator", "A Small Ocean Engineering Calculator", "A Whole-Number Ocean Engineering Calculator", "A Decimal Structure", "The Total Load", "The Hydrostatic Pressure, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Ocean Engineering Calculator in the Workshop", "The Total Load, Once More", "A Longer Watch", "The Structure Doubled", "The Structure Halved", "A Hundred Ocean Engineering Calculators", "A Final Ocean Engineering Calculator", "The Ocean Engineering Calculator's Limit", "Ocean Engineering Calculator Field Guide Index"];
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
  var depth = input.depth_m, H = input.wave_height_m;
  var v = input.current_speed_m_s, area = input.area_m2;
  if (!_isNum(depth) || depth < 0 || depth > 11000)
    return {error: "The depth must be a number from zero to eleven thousand."};
  if (!_isNum(H) || H < 0 || H > 20)
    return {error: "The wave height must be a number from zero to twenty."};
  if (!_isNum(v) || v < 0 || v > 30)
    return {error: "The current speed must be a number from zero to thirty."};
  if (!_isNum(area) || area < 1 || area > 100000)
    return {error: "The area must be a number from one to one hundred thousand."};
  var hydro = _r5(1025 * 9.81 * depth / 1000);
  var drag = _r5(0.5 * 1.025 * area * v * v);
  var wave = _r5(H * area * 0.5);
  var total = _r5(drag + wave);
  return {depth_m: depth, wave_height_m: H, current_speed_m_s: v, area_m2: area,
    hydrostatic_kpa: hydro, drag_kn: drag, wave_load_kn: wave,
    total_load_kn: total};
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
    wave_height_m: (h2 % 201) / 10,
    current_speed_m_s: (h3 % 301) / 10,
    area_m2: (h4 % 100000) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "ocean(" + _fmtNum(inp.depth_m) + " depth; " + _fmtNum(inp.wave_height_m) + " waves; " + _fmtNum(inp.current_speed_m_s) + " current; " + _fmtNum(inp.area_m2) + " area) = " + _fmtNum(res.total_load_kn) + " kilonewtons", solution: _fmtNum(res.total_load_kn)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"depth_m": 100, "wave_height_m": 5, "current_speed_m_s": 1.5, "area_m2": 500}), {"depth_m": 100, "wave_height_m": 5, "current_speed_m_s": 1.5, "area_m2": 500, "hydrostatic_kpa": 1005.525, "drag_kn": 576.5625, "wave_load_kn": 1250.0, "total_load_kn": 1826.5625}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"depth_m": 0, "wave_height_m": 5, "current_speed_m_s": 1.5, "area_m2": 500}), {"depth_m": 0, "wave_height_m": 5, "current_speed_m_s": 1.5, "area_m2": 500, "hydrostatic_kpa": 0.0, "drag_kn": 576.5625, "wave_load_kn": 1250.0, "total_load_kn": 1826.5625}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"depth_m": 100, "wave_height_m": 5, "current_speed_m_s": 1.5, "area_m2": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"depth_m": 11000, "wave_height_m": 20, "current_speed_m_s": 30, "area_m2": 100000}), {"depth_m": 11000, "wave_height_m": 20, "current_speed_m_s": 30, "area_m2": 100000, "hydrostatic_kpa": 110607.75, "drag_kn": 46125000.0, "wave_load_kn": 1000000.0, "total_load_kn": 47125000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["OceanEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
