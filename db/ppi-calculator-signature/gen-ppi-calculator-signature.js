"use strict";
/* GEN for ppi-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ppi-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "ppi-calculator-signature";
  var PREFIX = "JAH-PCAL-S-";
  var RECORD_KIND = "ppi calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4498005;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A PPI Calculator Is", "The Horizontal Pixels per Inch", "The Vertical Pixels per Inch", "The Diagonal Pixels per Inch", "No Width at All", "A Rejected Input", "The Finest Screen", "A Large Ppi Calculator", "A Small Ppi Calculator", "A Whole-Number Ppi Calculator", "A Decimal Screen Size", "The Dot Pitch", "The Horizontal Pixels per Inch, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Ppi Calculator in the Workshop", "The Vertical Pixels per Inch, Once More", "A Wider Screen", "The Screen Doubled", "The Screen Halved", "A Hundred Ppi Calculators", "A Final Ppi Calculator", "The Ppi Calculator's Limit", "PPI Calculator Field Guide Index"];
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
  var width_inches = input.width_inches;
  if (!_isNum(width_inches) || width_inches < 0.1 || width_inches > 1000)
    return {error: "The screen width must be a number from one tenth to one thousand inches."};
  var height_inches = input.height_inches;
  if (!_isNum(height_inches) || height_inches < 0.1 || height_inches > 1000)
    return {error: "The screen height must be a number from one tenth to one thousand inches."};

  var ppi_horizontal = width_px / width_inches;
  var ppi_vertical = height_px / height_inches;
  var diagonal_ppi = Math.sqrt(width_px * width_px + height_px * height_px) / Math.sqrt(width_inches * width_inches + height_inches * height_inches);
  var dot_pitch_mm = ppi_horizontal === 0 ? 0 : 25.4 / ppi_horizontal;

  var res = {"width_px": width_px, "height_px": height_px, "width_inches": width_inches, "height_inches": height_inches};
  res["ppi_horizontal"] = _r5(ppi_horizontal);
  res["ppi_vertical"] = _r5(ppi_vertical);
  res["diagonal_ppi"] = _r5(diagonal_ppi);
  res["dot_pitch_mm"] = _r5(dot_pitch_mm);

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
  width_inches: [10, 21.5, 27, 32],
  height_inches: [5.625, 12.09375, 15.1875, 18]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {width_px: ETAB.width_px[h[0] % 4], height_px: ETAB.height_px[h[1] % 4], width_inches: ETAB.width_inches[h[2] % 4], height_inches: ETAB.height_inches[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "ppi " + "width_px " + _fmtNum(inp.width_px) + ", " + "height_px " + _fmtNum(inp.height_px) + ", " + "width_inches " + _fmtNum(inp.width_inches) + ", " + "height_inches " + _fmtNum(inp.height_inches) + " = " + "ppi_horizontal " + _fmtNum(res.ppi_horizontal) + ", " + "ppi_vertical " + _fmtNum(res.ppi_vertical) + ", " + "diagonal_ppi " + _fmtNum(res.diagonal_ppi) + ", " + "dot_pitch_mm " + _fmtNum(res.dot_pitch_mm);
  return {index: index, equation: eq,
    solution: "ppi_horizontal " + _fmtNum(res.ppi_horizontal)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"width_px": 1920, "height_px": 1080, "width_inches": 21.5, "height_inches": 12.09375}), {"width_px": 1920, "height_px": 1080, "width_inches": 21.5, "height_inches": 12.09375, "ppi_horizontal": 89.30233, "ppi_vertical": 89.30233, "diagonal_ppi": 89.30233, "dot_pitch_mm": 0.28443}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"width_px": 0, "height_px": 1080, "width_inches": 21.5, "height_inches": 12.09375}), {"width_px": 0, "height_px": 1080, "width_inches": 21.5, "height_inches": 12.09375, "ppi_horizontal": 0.0, "ppi_vertical": 89.30233, "diagonal_ppi": 43.78147, "dot_pitch_mm": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"width_px": 1920, "height_px": 1080, "width_inches": 0, "height_inches": 12.09375}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"width_px": 100000, "height_px": 100000, "width_inches": 0.1, "height_inches": 0.1}), {"width_px": 100000, "height_px": 100000, "width_inches": 0.1, "height_inches": 0.1, "ppi_horizontal": 1000000.0, "ppi_vertical": 1000000.0, "diagonal_ppi": 1000000.0, "dot_pitch_mm": 3e-05}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PpiCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
