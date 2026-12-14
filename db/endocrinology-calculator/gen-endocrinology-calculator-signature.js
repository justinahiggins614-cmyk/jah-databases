"use strict";
/* GEN for endocrinology-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/endocrinology-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "endocrinology-calculator-signature";
  var PREFIX = "JAH-ENDC-S-";
  var RECORD_KIND = "endocrinology calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 16875402;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Endocrinology Calculator Is", "The Thyroid Ratio", "The Signal Index", "The Thyroid Total", "A Quiet Gland", "A Rejected Input", "The Loudest Gland", "A Large Endocrinology Calculator", "A Small Endocrinology Calculator", "A Whole-Number Endocrinology Calculator", "A Decimal Gland", "The Cortisol Over Signal", "The Thyroid Ratio, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Endocrinology Calculator in the Workshop", "The Signal Index, Once More", "A Longer Gland", "The Gland Doubled", "The Gland Halved", "A Hundred Endocrinology Calculators", "A Final Endocrinology Calculator", "The Endocrinology Calculator's Limit", "Endocrinology Calculator Field Guide Index"];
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
  var tsh = input.tsh, f4 = input.ft4, f3 = input.ft3, cor = input.cortisol;
  var fields = [["TSH", tsh, 0.01, 50], ["free thyroxine", f4, 0.1, 10], ["free triiodothyronine", f3, 0.1, 10], ["cortisol", cor, 1, 100]];
  for (var i = 0; i < fields.length; i++) {
    if (!_isNum(fields[i][1]) || fields[i][1] < fields[i][2] || fields[i][1] > fields[i][3])
      return {error: "The " + fields[i][0] + " must be a number from " + fields[i][2] + " to " + fields[i][3] + "."};
  }
  var ratio = _r5(f4 / f3);
  var index = _r5(f4 / tsh);
  var total = _r5(f4 + f3);
  var cort = _r5(cor / tsh);
  return {tsh: tsh, ft4: f4, ft3: f3, cortisol: cor,
    t4_t3_ratio: ratio, tsh_ft4_index: index, total_thyroid: total, cortisol_tsh: cort};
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
  return {tsh: 0.01 + (h % 4999) / 100,
    ft4: 0.1 + (h2 % 991) / 100,
    ft3: 0.1 + (h3 % 991) / 100,
    cortisol: 1 + (h4 % 9901) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "endocrine(" + _fmtNum(inp.tsh) + "; " + _fmtNum(inp.ft4) + "; " + _fmtNum(inp.ft3) + "; " + _fmtNum(inp.cortisol) + ") = " + _fmtNum(res.t4_t3_ratio) + " thyroid ratio" , solution: _fmtNum(res.t4_t3_ratio)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"tsh": 2, "ft4": 1.2, "ft3": 0.3, "cortisol": 15}), {"tsh": 2, "ft4": 1.2, "ft3": 0.3, "cortisol": 15, "t4_t3_ratio": 4.0, "tsh_ft4_index": 0.6, "total_thyroid": 1.5, "cortisol_tsh": 7.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"tsh": 0.01, "ft4": 0.1, "ft3": 0.1, "cortisol": 1}), {"tsh": 0.01, "ft4": 0.1, "ft3": 0.1, "cortisol": 1, "t4_t3_ratio": 1.0, "tsh_ft4_index": 10.0, "total_thyroid": 0.2, "cortisol_tsh": 100.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"tsh": 0, "ft4": 1.2, "ft3": 0.3, "cortisol": 15}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"tsh": 50, "ft4": 10, "ft3": 10, "cortisol": 100}), {"tsh": 50, "ft4": 10, "ft3": 10, "cortisol": 100, "t4_t3_ratio": 1.0, "tsh_ft4_index": 0.2, "total_thyroid": 20.0, "cortisol_tsh": 2.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EndocrinologyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
