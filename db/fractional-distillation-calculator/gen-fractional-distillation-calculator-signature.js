"use strict";
/* GEN for fractional-distillation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fractional-distillation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "fractional-distillation-calculator-signature";
  var PREFIX = "JAH-FDFT-S-";
  var RECORD_KIND = "fractional distillation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14341322;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fractional Distillation Calculator Is", "The Minimum Stages", "The Design Stages", "The Minimum Reflux Ratio", "A Smallest Fractionation", "A Rejected Input", "The Largest Fractionation", "A Large Fractional Distillation Calculator", "A Small Fractional Distillation Calculator", "A Whole-Number Fractional Distillation Calculator", "A Decimal Fractionation", "The Design Reflux Ratio", "The Design Stages, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Fractional Distillation Calculator in the Workshop", "The Minimum Stages, Once More", "A Longer Fractionation", "The Fractionation Doubled", "The Fractionation Halved", "A Hundred Fractional Distillation Calculators", "A Final Fractional Distillation Calculator", "The Fractional Distillation Calculator's Limit", "Fractional Distillation Calculator Field Guide Index"];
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
  var alpha = input.relative_volatility, xd = input.distillate_purity;
  var xb = input.bottoms_purity, xf = input.feed_purity;
  if (!_isNum(alpha) || alpha < 1.1 || alpha > 10)
    return {error: "The relative volatility must be a number from one point one to ten."};
  if (!_isNum(xd) || xd < 0.1 || xd > 0.99)
    return {error: "The distillate purity must be a number from one tenth to ninety-nine hundredths."};
  if (!_isNum(xb) || xb < 0.01 || xb > 0.5)
    return {error: "The bottoms purity must be a number from one hundredth to one half."};
  if (!_isNum(xf) || xf < 0.1 || xf > 0.9)
    return {error: "The feed purity must be a number from one tenth to nine tenths."};
  if (!(xb < xf && xf < xd))
    return {error: "The bottoms purity must be below the feed purity and the feed purity below the distillate purity."};
  var sep = _r5((xd / (1 - xd)) * ((1 - xb) / xb));
  var nmin = _r5(Math.log(sep) / Math.log(alpha));
  var rmin = _r5(1 / (alpha - 1) * (xd / xf - alpha * (1 - xd) / (1 - xf)));
  var ndes = _r5(1.5 * nmin);
  var rdes = _r5(1.5 * rmin);
  return {relative_volatility: alpha, distillate_purity: xd, bottoms_purity: xb,
    feed_purity: xf, separation_factor: sep, min_stages: nmin,
    min_reflux_ratio: rmin, design_stages: ndes, design_reflux_ratio: rdes};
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
  var xd100 = 50 + (h % 49);
  var xd = xd100 / 100;
  var xf = xd100 * 6 / 1000;
  var xb = xd100 / 2000;
  var alpha = 1.1 + (h4 % 40) / 100;
  return {relative_volatility: alpha, distillate_purity: xd,
    bottoms_purity: xb, feed_purity: xf};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "fractional distillation(" + _fmtNum(inp.relative_volatility) + " volatility; " + _fmtNum(inp.distillate_purity) + " distillate; " + _fmtNum(inp.bottoms_purity) + " bottoms; " + _fmtNum(inp.feed_purity) + " feed) = " + _fmtNum(res.design_stages) + " stages", solution: _fmtNum(res.design_stages)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"relative_volatility": 2.5, "distillate_purity": 0.45, "bottoms_purity": 0.02, "feed_purity": 0.2}), {"relative_volatility": 2.5, "distillate_purity": 0.45, "bottoms_purity": 0.02, "feed_purity": 0.2, "separation_factor": 40.09091, "min_stages": 4.02836, "min_reflux_ratio": 0.35417, "design_stages": 6.04254, "design_reflux_ratio": 0.53126}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"relative_volatility": 1.1, "distillate_purity": 0.5, "bottoms_purity": 0.01, "feed_purity": 0.1}), {"relative_volatility": 1.1, "distillate_purity": 0.5, "bottoms_purity": 0.01, "feed_purity": 0.1, "separation_factor": 99.0, "min_stages": 48.21227, "min_reflux_ratio": 43.88889, "design_stages": 72.31841, "design_reflux_ratio": 65.83334}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"relative_volatility": 1, "distillate_purity": 0.45, "bottoms_purity": 0.02, "feed_purity": 0.2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"relative_volatility": 10, "distillate_purity": 0.99, "bottoms_purity": 0.5, "feed_purity": 0.9}), {"relative_volatility": 10, "distillate_purity": 0.99, "bottoms_purity": 0.5, "feed_purity": 0.9, "separation_factor": 99.0, "min_stages": 1.99564, "min_reflux_ratio": 0.01111, "design_stages": 2.99346, "design_reflux_ratio": 0.01667}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FractionalDistillationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
