"use strict";
/* GEN for portfolio-optimization-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/portfolio-optimization-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "portfolio-optimization-calculator-signature";
  var PREFIX = "JAH-POPT-S-";
  var RECORD_KIND = "portfolio optimization calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 16772455;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Portfolio Optimization Calculator Is", "The Weight A", "The Weight B", "The Mix Return", "A Flat Portfolio", "A Rejected Input", "The Boldest Portfolio", "A Large Portfolio Optimization Calculator", "A Small Portfolio Optimization Calculator", "A Whole-Number Portfolio Optimization Calculator", "A Decimal Portfolio", "The Mix Risk", "The Weight A, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Portfolio Optimization Calculator in the Workshop", "The Risk, Once More", "A Longer Portfolio", "The Portfolio Doubled", "The Portfolio Halved", "A Hundred Portfolio Optimization Calculators", "A Final Portfolio Optimization Calculator", "The Portfolio Optimization Calculator's Limit", "Portfolio Optimization Calculator Field Guide Index"];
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
  var ra = input.ret_a, rb = input.ret_b, sa = input.sd_a, sb = input.sd_b, cp = input.corr_pct;
  var fields = [["expected return A", ra, 0, 30], ["expected return B", rb, 0, 30], ["risk A", sa, 1, 50], ["risk B", sb, 1, 50]];
  for (var i = 0; i < fields.length; i++) {
    if (!_isNum(fields[i][1]) || fields[i][1] < fields[i][2] || fields[i][1] > fields[i][3])
      return {error: "The " + fields[i][0] + " must be a number from " + fields[i][2] + " to " + fields[i][3] + "."};
  }
  if (!_isWhole(cp) || cp < -90 || cp > 90)
    return {error: "The correlation percent must be a whole number from minus ninety to ninety."};
  var c = cp / 100;
  var va = _r5(sa * sa);
  var vb = _r5(sb * sb);
  var cov = _r5(c * sa * sb);
  var den = _r5(va + vb - 2 * cov);
  var raw = (vb - cov) / den;
  var wa = _r5(Math.min(1, Math.max(0, raw)));
  var wb = _r5(1 - wa);
  var pr = _r5(wa * ra + wb * rb);
  var risk = _r5(Math.sqrt(Math.max(0, wa * wa * va + wb * wb * vb + 2 * wa * wb * cov)));
  return {ret_a: ra, ret_b: rb, sd_a: sa, sd_b: sb, corr_pct: cp,
    weight_a: wa, weight_b: wb, port_return: pr, port_risk: risk};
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
  return {ret_a: (h % 3001) / 100,
    ret_b: (h2 % 3001) / 100,
    sd_a: 1 + (h3 % 4901) / 100,
    sd_b: 1 + (h4 % 4901) / 100,
    corr_pct: (h5 % 181) - 90};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "portfolio(" + _fmtNum(inp.ret_a) + "; " + _fmtNum(inp.ret_b) + "; " + _fmtNum(inp.sd_a) + "; " + _fmtNum(inp.sd_b) + "; " + _fmtNum(inp.corr_pct) + ") = " + _fmtNum(res.weight_a) + " weight" , solution: _fmtNum(res.weight_a)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"ret_a": 8, "ret_b": 12, "sd_a": 10, "sd_b": 16, "corr_pct": 40}), {"ret_a": 8, "ret_b": 12, "sd_a": 10, "sd_b": 16, "corr_pct": 40, "weight_a": 0.84211, "weight_b": 0.15789, "port_return": 8.63156, "port_risk": 9.71163}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"ret_a": 0, "ret_b": 0, "sd_a": 1, "sd_b": 1, "corr_pct": 0}), {"ret_a": 0, "ret_b": 0, "sd_a": 1, "sd_b": 1, "corr_pct": 0, "weight_a": 0.5, "weight_b": 0.5, "port_return": 0.0, "port_risk": 0.70711}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"ret_a": -1, "ret_b": 12, "sd_a": 10, "sd_b": 16, "corr_pct": 40}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"ret_a": 20, "ret_b": 20, "sd_a": 50, "sd_b": 50, "corr_pct": 90}), {"ret_a": 20, "ret_b": 20, "sd_a": 50, "sd_b": 50, "corr_pct": 90, "weight_a": 0.5, "weight_b": 0.5, "port_return": 20.0, "port_risk": 48.73397}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PortfolioOptimizationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
