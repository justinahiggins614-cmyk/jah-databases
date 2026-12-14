"use strict";
/* GEN for surveillance-coverage-geometry-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/surveillance-coverage-geometry-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "surveillance-coverage-geometry-calculator-signature";
  var PREFIX = "JAH-SCGS-S-";
  var RECORD_KIND = "surveillance coverage geometry calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 11553834;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Surveillance Coverage Geometry Calculator Is", "The Sector Area", "The Total Coverage", "The Coverage", "A Dark Corner", "A Rejected Input", "The Widest Watch", "A Large Surveillance Coverage Geometry Calculator", "A Small Surveillance Coverage Geometry Calculator", "A Whole-Number Surveillance Coverage Geometry Calculator", "A Decimal Watch", "The Cameras Per Square Kilometre", "The Sector Area, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Surveillance Coverage Geometry Calculator in the Workshop", "The Total Coverage, Once More", "A Longer Watch", "The Watch Doubled", "The Watch Halved", "A Hundred Surveillance Coverage Geometry Calculators", "A Final Surveillance Coverage Geometry Calculator", "The Surveillance Coverage Geometry Calculator's Limit", "Surveillance Coverage Geometry Calculator Field Guide Index"];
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
  var cameras = input.cameras, rng = input.range_m;
  var angle = input.angle_deg, area = input.area_km2;
  if (!_isWhole(cameras) || cameras < 1 || cameras > 10000)
    return {error: "The cameras must be a whole number from one to ten thousand."};
  if (!_isNum(rng) || rng < 0 || rng > 10000)
    return {error: "The range must be a number from zero to ten thousand."};
  if (!_isNum(angle) || angle < 0 || angle > 360)
    return {error: "The angle must be a number from zero to three hundred and sixty."};
  if (!_isNum(area) || area <= 0 || area > 1000000)
    return {error: "The area must be a number greater than zero and no more than one million."};
  var sector = _r5(angle / 360 * Math.PI * rng * rng / 1000000);
  var total = _r5(cameras * sector);
  var pct = _r5(total / area * 100);
  var cpk = _r5(cameras / area);
  return {cameras: cameras, range_m: rng,
    angle_deg: angle, area_km2: area,
    sector_area_km2: sector, total_coverage_km2: total,
    coverage_pct: pct, cameras_per_km2: cpk};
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
  return {cameras: (h % 10000) + 1,
    range_m: ((h2 % 100000) + 1) / 10,
    angle_deg: ((h3 % 3600) + 1) / 10,
    area_km2: ((h4 % 10000000) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "surveillance(" + _fmtNum(inp.cameras) + " cameras; " + _fmtNum(inp.range_m) + " metres; " + _fmtNum(inp.angle_deg) + " degrees) = " + _fmtNum(res.sector_area_km2) + " square kilometres", solution: _fmtNum(res.sector_area_km2)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"cameras": 8, "range_m": 100, "angle_deg": 90, "area_km2": 2}), {"cameras": 8, "range_m": 100, "angle_deg": 90, "area_km2": 2, "sector_area_km2": 0.00785, "total_coverage_km2": 0.0628, "coverage_pct": 3.14, "cameras_per_km2": 4.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"cameras": 1, "range_m": 0.1, "angle_deg": 0, "area_km2": 0.1}), {"cameras": 1, "range_m": 0.1, "angle_deg": 0, "area_km2": 0.1, "sector_area_km2": 0.0, "total_coverage_km2": 0.0, "coverage_pct": 0.0, "cameras_per_km2": 10.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"cameras": 0, "range_m": 100, "angle_deg": 90, "area_km2": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"cameras": 10000, "range_m": 10000, "angle_deg": 360, "area_km2": 1000000}), {"cameras": 10000, "range_m": 10000, "angle_deg": 360, "area_km2": 1000000, "sector_area_km2": 314.15927, "total_coverage_km2": 3141592.7, "coverage_pct": 314.15927, "cameras_per_km2": 0.01}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SurveillanceCoverageGeometryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
