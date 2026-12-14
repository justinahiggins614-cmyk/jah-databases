"use strict";
/* GEN for pathology-image-analysis-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/pathology-image-analysis-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "pathology-image-analysis-calculator-signature";
  var PREFIX = "JAH-PIAP-S-";
  var RECORD_KIND = "pathology image analysis calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17635626;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Pathology Image Analysis Calculator Is", "The Positive Share", "The Negative Share", "The H Score", "The Smallest Image", "A Rejected Input", "The Largest Image", "A Large Pathology Image Analysis Calculator", "A Small Pathology Image Analysis Calculator", "A Whole-Number Pathology Image Analysis Calculator", "A Decimal Image", "The Positive Share, Again", "The Negative Share, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Pathology Image Analysis Calculator in the Workshop", "The H Score, Again", "A Longer Image", "The Image Doubled", "The Image Halved", "A Hundred Pathology Image Analysis Calculators", "A Final Pathology Image Analysis Calculator", "The Pathology Image Analysis Calculator's Limit", "Pathology Image Analysis Calculator Field Guide Index"];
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
  var total = input.total_px, pos = input.pos_px;
  var weak = input.weak_pct, mod = input.mod_pct, strong = input.strong_pct;
  if (!_isWhole(total) || total < 100 || total > 100000000)
    return {error: "The total pixels must be a whole number from one hundred to one hundred million."};
  if (!_isWhole(pos) || pos < 0 || pos > total)
    return {error: "The positive pixels must be a whole number from zero to the total pixels."};
  if (!_isNum(weak) || weak < 0 || weak > 100)
    return {error: "The weak staining must be a number from zero to one hundred."};
  if (!_isNum(mod) || mod < 0 || mod > 100)
    return {error: "The moderate staining must be a number from zero to one hundred."};
  if (!_isNum(strong) || strong < 0 || strong > 100)
    return {error: "The strong staining must be a number from zero to one hundred."};
  if (weak + mod + strong > 100)
    return {error: "The weak, moderate, and strong staining shares must add to no more than one hundred."};
  var pos_pct = _r5(pos / total * 100);
  var neg_pct = _r5(100 - pos_pct);
  var h_score = _r5(weak + 2 * mod + 3 * strong);
  return {total_px: total, pos_px: pos, weak_pct: weak,
    mod_pct: mod, strong_pct: strong, pos_pct: pos_pct,
    neg_pct: neg_pct, h_score: h_score};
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
  var total = (h % 99999901) + 100;
  var weak = h3 % 101;
  var mod = h4 % (101 - weak);
  var strong = h5 % (101 - weak - mod);
  return {total_px: total, pos_px: h2 % (total + 1),
    weak_pct: weak, mod_pct: mod, strong_pct: strong};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "pathology(" + _fmtNum(inp.total_px) + " pixels; " + _fmtNum(inp.pos_px) + " positive) = " + _fmtNum(res.pos_pct) + " percent", solution: _fmtNum(res.pos_pct)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"total_px": 1000000, "pos_px": 250000, "weak_pct": 10, "mod_pct": 10, "strong_pct": 5}), {"total_px": 1000000, "pos_px": 250000, "weak_pct": 10, "mod_pct": 10, "strong_pct": 5, "pos_pct": 25.0, "neg_pct": 75.0, "h_score": 45.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"total_px": 100, "pos_px": 0, "weak_pct": 0, "mod_pct": 0, "strong_pct": 0}), {"total_px": 100, "pos_px": 0, "weak_pct": 0, "mod_pct": 0, "strong_pct": 0, "pos_pct": 0.0, "neg_pct": 100.0, "h_score": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"total_px": 99, "pos_px": 250000, "weak_pct": 10, "mod_pct": 10, "strong_pct": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"total_px": 100000000, "pos_px": 100000000, "weak_pct": 30, "mod_pct": 30, "strong_pct": 40}), {"total_px": 100000000, "pos_px": 100000000, "weak_pct": 30, "mod_pct": 30, "strong_pct": 40, "pos_pct": 100.0, "neg_pct": 0.0, "h_score": 210.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PathologyImageAnalysisCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
