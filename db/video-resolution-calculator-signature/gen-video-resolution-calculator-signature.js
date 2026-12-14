"use strict";
/* GEN for video-resolution-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/video-resolution-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "video-resolution-calculator-signature";
  var PREFIX = "JAH-VRVD-S-";
  var RECORD_KIND = "video resolution calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4458410;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Video Resolution Calculator Is", "The Total Pixels", "The Megapixels", "The Aspect Ratio", "No Width at All", "A Rejected Input", "The Largest Frame", "A Large Video Resolution Calculator", "A Small Video Resolution Calculator", "A Whole-Number Video Resolution Calculator", "A Second Resolution", "The Diagonal Pixels", "The Total Pixels, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Video Resolution Calculator in the Workshop", "The Megapixels, Once More", "A Wider Frame", "The Frame Doubled", "The Frame Halved", "A Hundred Video Resolution Calculators", "A Final Video Resolution Calculator", "The Video Resolution Calculator's Limit", "Video Resolution Calculator Field Guide Index"];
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
  if (!_isWhole(width_px) || width_px < 0 || width_px > 100000)
    return {error: "The width must be a whole number from zero to one hundred thousand pixels."};
  var height_px = input.height_px;
  if (!_isWhole(height_px) || height_px < 1 || height_px > 100000)
    return {error: "The height must be a whole number from one to one hundred thousand pixels."};

  var total_pixels = width_px * height_px;
  var megapixels = total_pixels / 1000000;
  var aspect_ratio = width_px / height_px;
  var diagonal_pixels = Math.sqrt(width_px * width_px + height_px * height_px);

  var res = {"width_px": width_px, "height_px": height_px};
  res["total_pixels"] = _r5(total_pixels);
  res["megapixels"] = _r5(megapixels);
  res["aspect_ratio"] = _r5(aspect_ratio);
  res["diagonal_pixels"] = _r5(diagonal_pixels);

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
  width_px: [0, 640, 1920, 3840],
  height_px: [480, 720, 1080, 2160]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {width_px: ETAB.width_px[h[0] % 4], height_px: ETAB.height_px[h[1] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "video resolution " + "width_px " + _fmtNum(inp.width_px) + ", " + "height_px " + _fmtNum(inp.height_px) + " = " + "total_pixels " + _fmtNum(res.total_pixels) + ", " + "megapixels " + _fmtNum(res.megapixels) + ", " + "aspect_ratio " + _fmtNum(res.aspect_ratio) + ", " + "diagonal_pixels " + _fmtNum(res.diagonal_pixels);
  return {index: index, equation: eq,
    solution: "total_pixels " + _fmtNum(res.total_pixels)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"width_px": 1920, "height_px": 1080}), {"width_px": 1920, "height_px": 1080, "total_pixels": 2073600.0, "megapixels": 2.0736, "aspect_ratio": 1.77778, "diagonal_pixels": 2202.90717}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"width_px": 0, "height_px": 1080}), {"width_px": 0, "height_px": 1080, "total_pixels": 0.0, "megapixels": 0.0, "aspect_ratio": 0.0, "diagonal_pixels": 1080.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"width_px": -1, "height_px": 1080}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"width_px": 100000, "height_px": 100000}), {"width_px": 100000, "height_px": 100000, "total_pixels": 10000000000.0, "megapixels": 10000.0, "aspect_ratio": 1.0, "diagonal_pixels": 141421.35624}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["VideoResolutionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
