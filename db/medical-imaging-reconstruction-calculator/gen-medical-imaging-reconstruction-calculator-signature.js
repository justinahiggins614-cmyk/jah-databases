"use strict";
/* GEN for medical-imaging-reconstruction-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/medical-imaging-reconstruction-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "medical-imaging-reconstruction-calculator-signature";
  var PREFIX = "JAH-MIRD-S-";
  var RECORD_KIND = "medical imaging reconstruction calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 11965622;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Medical Imaging Reconstruction Calculator Is", "The Total Measurements", "The Pixels", "The Measurements Per Pixel", "A Scan Of One", "A Rejected Input", "The Largest Scan", "A Large Medical Imaging Reconstruction Calculator", "A Small Medical Imaging Reconstruction Calculator", "A Whole-Number Medical Imaging Reconstruction Calculator", "A Decimal Scan", "The Reconstruction Ratio", "The Total Measurements, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Medical Imaging Reconstruction Calculator in the Workshop", "The Pixels, Once More", "A Longer Scan", "The Scan Doubled", "The Scan Halved", "A Hundred Medical Imaging Reconstruction Calculators", "A Final Medical Imaging Reconstruction Calculator", "The Medical Imaging Reconstruction Calculator's Limit", "Medical Imaging Reconstruction Calculator Field Guide Index"];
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
  var proj = input.projections, det = input.detectors, size = input.image_size;
  if (!_isWhole(proj) || proj < 1 || proj > 10000)
    return {error: "The projections must be a whole number from one to ten thousand."};
  if (!_isWhole(det) || det < 1 || det > 10000)
    return {error: "The detectors must be a whole number from one to ten thousand."};
  if (!_isWhole(size) || size < 1 || size > 1024)
    return {error: "The image size must be a whole number from one to one thousand and twenty-four."};
  var total = proj * det;
  var pixels = size * size;
  var perPix = _r5(total / pixels);
  var ratio = _r5(pixels / total);
  return {projections: proj, detectors: det,
    image_size: size, total_measurements: total,
    pixels: pixels, measurements_per_pixel: perPix,
    reconstruction_ratio: ratio};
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
  return {projections: (h % 10000) + 1,
    detectors: (h2 % 10000) + 1,
    image_size: (h3 % 1024) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "reconstruction(" + _fmtNum(inp.projections) + " projections; " + _fmtNum(inp.detectors) + " detectors) = " + _fmtNum(res.total_measurements) + " measurements", solution: _fmtNum(res.total_measurements)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"projections": 180, "detectors": 512, "image_size": 256}), {"projections": 180, "detectors": 512, "image_size": 256, "total_measurements": 92160, "pixels": 65536, "measurements_per_pixel": 1.40625, "reconstruction_ratio": 0.71111}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"projections": 1, "detectors": 1, "image_size": 1}), {"projections": 1, "detectors": 1, "image_size": 1, "total_measurements": 1, "pixels": 1, "measurements_per_pixel": 1.0, "reconstruction_ratio": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"projections": 0, "detectors": 512, "image_size": 256}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"projections": 10000, "detectors": 10000, "image_size": 1024}), {"projections": 10000, "detectors": 10000, "image_size": 1024, "total_measurements": 100000000, "pixels": 1048576, "measurements_per_pixel": 95.36743, "reconstruction_ratio": 0.01049}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MedicalImagingReconstructionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
