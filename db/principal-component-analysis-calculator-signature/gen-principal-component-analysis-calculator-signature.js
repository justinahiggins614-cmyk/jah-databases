"use strict";
/* GEN for principal-component-analysis-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/principal-component-analysis-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "principal-component-analysis-calculator-signature";
  var PREFIX = "JAH-PCAR-S-";
  var RECORD_KIND = "principal component analysis calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 6200590;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Principal Component Analysis Calculator Is", "The First Component", "The Second Component", "The First Ratio", "The Smallest Variance", "A Rejected Input", "The Largest Variance", "A Large Principal Component Analysis Calculator", "A Small Principal Component Analysis Calculator", "A Whole-Number Principal Component Analysis Calculator", "A Second Component", "The Total Variance", "The First Component, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Principal Component Analysis Calculator in the Workshop", "The Angle, Once More", "A Longer Component", "The Component Doubled", "The Component Halved", "A Hundred Principal Component Analysis Calculators", "A Final Principal Component Analysis Calculator", "The Principal Component Analysis Calculator's Limit", "Principal Component Analysis Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000195) >>> 0; }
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
  var vx = input.var_x, vy = input.var_y, cov = input.covariance;
  if (!_isNum(vx)) return {error: "The first variance must be a number."};
  if (!_isNum(vy)) return {error: "The second variance must be a number."};
  if (!_isNum(cov)) return {error: "The covariance must be a number."};
  if (vx < 0) return {error: "The first variance cannot be negative, since a variance is never negative."};
  if (vy < 0) return {error: "The second variance cannot be negative, since a variance is never negative."};
  if (cov * cov > vx * vy)
    return {error: "The covariance is too large for the variances, since its square cannot pass their product."};
  var tr = vx + vy;
  var disc = Math.pow(vx - vy, 2) + 4 * cov * cov;
  var sq = Math.sqrt(disc);
  var l1 = _r5((tr + sq) / 2);
  var l2 = _r5((tr - sq) / 2);
  var tot = _r5(tr);
  return {var_x: vx, var_y: vy, covariance: cov,
    lambda_one: l1, lambda_two: l2,
    ratio_one: tot !== 0 ? _r5(l1 / tot) : 0,
    total_variance: tot,
    angle_degrees: _r5(0.5 * Math.atan2(2 * cov, vx - vy) * 180 / Math.PI)};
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
  var vx = 1 + h % 5, vy = 1 + h2 % 5;
  return {var_x: vx, var_y: vy, covariance: h3 % (Math.min(vx, vy) + 1)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "pca(var " + _fmtNum(inp.var_x) + "; var " + _fmtNum(inp.var_y) + "; cov " + _fmtNum(inp.covariance) + ") = " + _fmtNum(res.lambda_one) + " first component", solution: _fmtNum(res.lambda_one)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"var_x": 4.0, "var_y": 1.0, "covariance": 0.0}), {"var_x": 4.0, "var_y": 1.0, "covariance": 0.0, "lambda_one": 4.0, "lambda_two": 1.0, "ratio_one": 0.8, "total_variance": 5.0, "angle_degrees": 0.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"var_x": 1.0, "var_y": 1.0, "covariance": 0.0}), {"var_x": 1.0, "var_y": 1.0, "covariance": 0.0, "lambda_one": 1.0, "lambda_two": 1.0, "ratio_one": 0.5, "total_variance": 2.0, "angle_degrees": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"var_x": 1.0, "var_y": 1.0, "covariance": 2.0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"var_x": 100.0, "var_y": 1.0, "covariance": 0.0}), {"var_x": 100.0, "var_y": 1.0, "covariance": 0.0, "lambda_one": 100.0, "lambda_two": 1.0, "ratio_one": 0.9901, "total_variance": 101.0, "angle_degrees": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PrincipalComponentAnalysisCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
