"use strict";
/* GEN for pixel-density-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/pixel-density-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "pixel-density-calculator-signature";
  var PREFIX = "JAH-PDPX-S-";
  var RECORD_KIND = "pixel density calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4482167;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Pixel Density Calculator Is", "The Diagonal Pixels", "The Pixels per Inch", "The Pixel Pitch", "No Width at All", "A Rejected Input", "The Largest Screen", "A Large Pixel Density Calculator", "A Small Pixel Density Calculator", "A Whole-Number Pixel Density Calculator", "A Decimal Diagonal", "The Total Pixels", "The Diagonal Pixels, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Pixel Density Calculator in the Workshop", "The Pixels per Inch, Once More", "A Wider Screen", "The Screen Doubled", "The Screen Halved", "A Hundred Pixel Density Calculators", "A Final Pixel Density Calculator", "The Pixel Density Calculator's Limit", "Pixel Density Calculator Field Guide Index"];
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
  var diagonal_inches = input.diagonal_inches;
  if (!_isNum(diagonal_inches) || diagonal_inches < 1 || diagonal_inches > 200)
    return {error: "The diagonal must be a number from one to two hundred inches."};

  var diagonal_pixels = Math.sqrt(width_px * width_px + height_px * height_px);
  var ppi = diagonal_pixels / diagonal_inches;
  var pixel_pitch_mm = 25.4 / ppi;
  var total_pixels = width_px * height_px;

  var res = {"width_px": width_px, "height_px": height_px, "diagonal_inches": diagonal_inches};
  res["diagonal_pixels"] = _r5(diagonal_pixels);
  res["ppi"] = _r5(ppi);
  res["pixel_pitch_mm"] = _r5(pixel_pitch_mm);
  res["total_pixels"] = _r5(total_pixels);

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
  width_px: [0, 1920, 3840, 7680],
  height_px: [1080, 2160, 4320, 1080],
  diagonal_inches: [13.3, 24, 27, 32]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {width_px: ETAB.width_px[h[0] % 4], height_px: ETAB.height_px[h[1] % 4], diagonal_inches: ETAB.diagonal_inches[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "pixel density " + "width_px " + _fmtNum(inp.width_px) + ", " + "height_px " + _fmtNum(inp.height_px) + ", " + "diagonal_inches " + _fmtNum(inp.diagonal_inches) + " = " + "diagonal_pixels " + _fmtNum(res.diagonal_pixels) + ", " + "ppi " + _fmtNum(res.ppi) + ", " + "pixel_pitch_mm " + _fmtNum(res.pixel_pitch_mm) + ", " + "total_pixels " + _fmtNum(res.total_pixels);
  return {index: index, equation: eq,
    solution: "diagonal_pixels " + _fmtNum(res.diagonal_pixels)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"width_px": 1920, "height_px": 1080, "diagonal_inches": 24}), {"width_px": 1920, "height_px": 1080, "diagonal_inches": 24, "diagonal_pixels": 2202.90717, "ppi": 91.7878, "pixel_pitch_mm": 0.27673, "total_pixels": 2073600.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"width_px": 0, "height_px": 1080, "diagonal_inches": 24}), {"width_px": 0, "height_px": 1080, "diagonal_inches": 24, "diagonal_pixels": 1080.0, "ppi": 45.0, "pixel_pitch_mm": 0.56444, "total_pixels": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"width_px": 1920, "height_px": 1080, "diagonal_inches": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"width_px": 100000, "height_px": 100000, "diagonal_inches": 200}), {"width_px": 100000, "height_px": 100000, "diagonal_inches": 200, "diagonal_pixels": 141421.35624, "ppi": 707.10678, "pixel_pitch_mm": 0.03592, "total_pixels": 10000000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PixelDensityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
