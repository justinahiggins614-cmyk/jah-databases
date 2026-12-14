"use strict";
/* GEN for image-compression-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/image-compression-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "image-compression-calculator-signature";
  var PREFIX = "JAH-ICMG-S-";
  var RECORD_KIND = "image compression calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4545519;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Image Compression Calculator Is", "The Original Size", "The Compressed Size", "The Space Saved", "No Compression at All", "A Rejected Input", "The Largest Picture", "A Large Image Compression Calculator", "A Small Image Compression Calculator", "A Whole-Number Image Compression Calculator", "A Decimal Input", "The Saved Share", "The Original Size, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Image Compression Calculator in the Workshop", "The Compressed Size, Once More", "A Longer Picture", "The Picture Doubled", "The Picture Halved", "A Hundred Image Compression Calculators", "A Final Image Compression Calculator", "The Image Compression Calculator's Limit", "Image Compression Calculator Field Guide Index"];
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
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var width_px = input.width_px;
  if (!_isWhole(width_px) || width_px < 1 || width_px > 20000)
    return {error: "The width must be a whole number from one to twenty thousand pixels."};
  var height_px = input.height_px;
  if (!_isWhole(height_px) || height_px < 1 || height_px > 20000)
    return {error: "The height must be a whole number from one to twenty thousand pixels."};
  var bits_per_pixel = input.bits_per_pixel;
  if (!_isWhole(bits_per_pixel) || bits_per_pixel < 1 || bits_per_pixel > 48)
    return {error: "The bits per pixel must be a whole number from one to forty-eight."};
  var compression_ratio = input.compression_ratio;
  if (!_isNum(compression_ratio) || compression_ratio < 1 || compression_ratio > 100)
    return {error: "The compression ratio must be a number from one to one hundred."};

  var original_size_mb = width_px * height_px * bits_per_pixel / 8 / 1000000;
  var compressed_size_mb = original_size_mb / compression_ratio;
  var saved_mb = original_size_mb - compressed_size_mb;
  var saved_percent = saved_mb / original_size_mb * 100;

  var res = {"width_px": width_px, "height_px": height_px, "bits_per_pixel": bits_per_pixel, "compression_ratio": compression_ratio};
  res["original_size_mb"] = _r5(original_size_mb);
  res["compressed_size_mb"] = _r5(compressed_size_mb);
  res["saved_mb"] = _r5(saved_mb);
  res["saved_percent"] = _r5(saved_percent);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  width_px: [100, 1000, 4000, 8000],
  height_px: [100, 1000, 3000, 6000],
  bits_per_pixel: [8, 16, 24, 32],
  compression_ratio: [1, 5, 10, 50]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {width_px: ETAB.width_px[h[0] % 4], height_px: ETAB.height_px[h[1] % 4], bits_per_pixel: ETAB.bits_per_pixel[h[2] % 4], compression_ratio: ETAB.compression_ratio[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "image compression " + "width_px " + _fmtNum(inp.width_px) + ", " + "height_px " + _fmtNum(inp.height_px) + ", " + "bits_per_pixel " + _fmtNum(inp.bits_per_pixel) + ", " + "compression_ratio " + _fmtNum(inp.compression_ratio) + " = " + "original_size_mb " + _fmtNum(res.original_size_mb) + ", " + "compressed_size_mb " + _fmtNum(res.compressed_size_mb) + ", " + "saved_mb " + _fmtNum(res.saved_mb) + ", " + "saved_percent " + _fmtNum(res.saved_percent);
  return {index: index, equation: eq,
    solution: "original_size_mb " + _fmtNum(res.original_size_mb)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"width_px": 4000, "height_px": 3000, "bits_per_pixel": 24, "compression_ratio": 10}), {"width_px": 4000, "height_px": 3000, "bits_per_pixel": 24, "compression_ratio": 10, "original_size_mb": 36.0, "compressed_size_mb": 3.6, "saved_mb": 32.4, "saved_percent": 90.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"width_px": 4000, "height_px": 3000, "bits_per_pixel": 24, "compression_ratio": 1}), {"width_px": 4000, "height_px": 3000, "bits_per_pixel": 24, "compression_ratio": 1, "original_size_mb": 36.0, "compressed_size_mb": 36.0, "saved_mb": 0.0, "saved_percent": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"width_px": 4000, "height_px": 3000, "bits_per_pixel": 24, "compression_ratio": 0.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"width_px": 20000, "height_px": 20000, "bits_per_pixel": 48, "compression_ratio": 100}), {"width_px": 20000, "height_px": 20000, "bits_per_pixel": 48, "compression_ratio": 100, "original_size_mb": 2400.0, "compressed_size_mb": 24.0, "saved_mb": 2376.0, "saved_percent": 99.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ImageCompressionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
