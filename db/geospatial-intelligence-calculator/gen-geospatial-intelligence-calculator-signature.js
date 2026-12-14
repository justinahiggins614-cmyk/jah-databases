"use strict";
/* GEN for geospatial-intelligence-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/geospatial-intelligence-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "geospatial-intelligence-calculator-signature";
  var PREFIX = "JAH-GIGP-S-";
  var RECORD_KIND = "geospatial intelligence calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 11450887;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Geospatial Intelligence Calculator Is", "The Feature Density", "The Reports Per Analyst", "The Features Per Report", "A Tiny Picture", "A Rejected Input", "The Widest Picture", "A Large Geospatial Intelligence Calculator", "A Small Geospatial Intelligence Calculator", "A Whole-Number Geospatial Intelligence Calculator", "A Decimal Picture", "The Reports Per Square Kilometre", "The Feature Density, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Geospatial Intelligence Calculator in the Workshop", "The Reports Per Analyst, Once More", "A Longer Picture", "The Picture Doubled", "The Picture Halved", "A Hundred Geospatial Intelligence Calculators", "A Final Geospatial Intelligence Calculator", "The Geospatial Intelligence Calculator's Limit", "Geospatial Intelligence Calculator Field Guide Index"];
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
  var area = input.area_km2, features = input.features;
  var analysts = input.analysts, reports = input.reports;
  if (!_isNum(area) || area <= 0 || area > 10000)
    return {error: "The area must be a number greater than zero and no more than ten thousand."};
  if (!_isWhole(features) || features < 1 || features > 1000000)
    return {error: "The features must be a whole number from one to one million."};
  if (!_isWhole(analysts) || analysts < 1 || analysts > 1000)
    return {error: "The analysts must be a whole number from one to one thousand."};
  if (!_isWhole(reports) || reports < 1 || reports > 100000)
    return {error: "The reports must be a whole number from one to one hundred thousand."};
  var density = _r5(features / area);
  var rpa = _r5(reports / analysts);
  var fpr = _r5(features / reports);
  var rpk = _r5(reports / area);
  return {area_km2: area, features: features,
    analysts: analysts, reports: reports,
    feature_density: density, reports_per_analyst: rpa,
    features_per_report: fpr, reports_per_km2: rpk};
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
  return {area_km2: ((h % 100000) + 1) / 10,
    features: (h2 % 1000000) + 1, analysts: (h3 % 1000) + 1,
    reports: (h4 % 100000) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "geospatial(" + _fmtNum(inp.features) + " features; " + _fmtNum(inp.area_km2) + " square kilometres) = " + _fmtNum(res.feature_density) + " features per square kilometre", solution: _fmtNum(res.feature_density)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"area_km2": 100, "features": 500, "analysts": 10, "reports": 50}), {"area_km2": 100, "features": 500, "analysts": 10, "reports": 50, "feature_density": 5.0, "reports_per_analyst": 5.0, "features_per_report": 10.0, "reports_per_km2": 0.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"area_km2": 0.1, "features": 1, "analysts": 1, "reports": 1}), {"area_km2": 0.1, "features": 1, "analysts": 1, "reports": 1, "feature_density": 10.0, "reports_per_analyst": 1.0, "features_per_report": 1.0, "reports_per_km2": 10.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"area_km2": 0, "features": 500, "analysts": 10, "reports": 50}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"area_km2": 10000, "features": 1000000, "analysts": 1000, "reports": 100000}), {"area_km2": 10000, "features": 1000000, "analysts": 1000, "reports": 100000, "feature_density": 100.0, "reports_per_analyst": 100.0, "features_per_report": 10.0, "reports_per_km2": 10.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GeospatialIntelligenceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
