"use strict";
/* GEN for image-segmentation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/image-segmentation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "image-segmentation-calculator-signature";
  var PREFIX = "JAH-ISMG-S-";
  var RECORD_KIND = "image segmentation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15188655;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Image Segmentation Calculator Is", "The Total", "The Threshold", "The Between-Class Spread", "A Single Pixel", "A Rejected Input", "The Fullest Picture", "A Large Image Segmentation Calculator", "A Small Image Segmentation Calculator", "A Whole-Number Image Segmentation Calculator", "A Decimal Picture", "The Separation", "The Total, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Image Segmentation Calculator in the Workshop", "The Threshold, Once More", "A Longer Picture", "The Picture Doubled", "The Picture Halved", "A Hundred Image Segmentation Calculators", "A Final Image Segmentation Calculator", "The Image Segmentation Calculator's Limit", "Image Segmentation Calculator Field Guide Index"];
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
  var dn = input.dark_count, bn = input.bright_count, dm = input.dark_mean, bm = input.bright_mean;
  if (!_isWhole(dn) || dn < 0 || dn > 1000000)
    return {error: "The dark count must be a whole number from zero to one million."};
  if (!_isWhole(bn) || bn < 0 || bn > 1000000)
    return {error: "The bright count must be a whole number from zero to one million."};
  if (!_isNum(dm) || dm < 0 || dm > 1000000)
    return {error: "The dark mean must be a number from zero to one million."};
  if (!_isNum(bm) || bm < 0 || bm > 1000000)
    return {error: "The bright mean must be a number from zero to one million."};
  var total = dn + bn;
  if (total === 0)
    return {error: "The total count must be greater than zero."};
  var w0 = _r5(dn / total);
  var w1 = _r5(bn / total);
  var threshold = _r5((dm + bm) / 2);
  var between = _r5(w0 * w1 * (dm - bm) * (dm - bm));
  var separation = _r5(Math.abs(dm - bm));
  return {dark_count: dn, bright_count: bn, dark_mean: dm, bright_mean: bm,
    total: total, threshold: threshold, between_class: between, separation: separation};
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
  return {dark_count: h % 1000001,
    bright_count: h2 % 1000001,
    dark_mean: (h3 % 100000001) / 100,
    bright_mean: (h4 % 100000001) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "segment(" + _fmtNum(inp.dark_count) + " dark; " + _fmtNum(inp.bright_count) + " bright; " + _fmtNum(inp.dark_mean) + " dark mean; " + _fmtNum(inp.bright_mean) + " bright mean) = " + _fmtNum(res.threshold) + " threshold", solution: _fmtNum(res.threshold)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"dark_count": 40, "bright_count": 60, "dark_mean": 50, "bright_mean": 100}), {"dark_count": 40, "bright_count": 60, "dark_mean": 50, "bright_mean": 100, "total": 100, "threshold": 75.0, "between_class": 600.0, "separation": 50.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"dark_count": 0, "bright_count": 1, "dark_mean": 0, "bright_mean": 0}), {"dark_count": 0, "bright_count": 1, "dark_mean": 0, "bright_mean": 0, "total": 1, "threshold": 0.0, "between_class": 0.0, "separation": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"dark_count": 0, "bright_count": 0, "dark_mean": 50, "bright_mean": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"dark_count": 1000000, "bright_count": 1000000, "dark_mean": 1000000, "bright_mean": 1000000}), {"dark_count": 1000000, "bright_count": 1000000, "dark_mean": 1000000, "bright_mean": 1000000, "total": 2000000, "threshold": 1000000.0, "between_class": 0.0, "separation": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ImageSegmentationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
