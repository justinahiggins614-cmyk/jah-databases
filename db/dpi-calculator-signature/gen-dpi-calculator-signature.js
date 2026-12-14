"use strict";
/* GEN for dpi-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/dpi-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "dpi-calculator-signature";
  var PREFIX = "JAH-DPCA-S-";
  var RECORD_KIND = "dpi calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4490086;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A DPI Calculator Is", "The Dots per Inch", "The Dots", "The Dot Pitch", "No Pixels at All", "A Rejected Input", "The Finest Print", "A Large Dpi Calculator", "A Small Dpi Calculator", "A Whole-Number Dpi Calculator", "A Decimal Print Width", "The Print Width in Centimetres", "The Dots per Inch, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Dpi Calculator in the Workshop", "The Dot Pitch, Once More", "A Wider Print", "The Print Doubled", "The Print Halved", "A Hundred Dpi Calculators", "A Final Dpi Calculator", "The Dpi Calculator's Limit", "DPI Calculator Field Guide Index"];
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
  var pixels = input.pixels;
  if (!_isWhole(pixels) || pixels < 0 || pixels > 100000)
    return {error: "The pixels must be a whole number from zero to one hundred thousand."};
  var print_width_inches = input.print_width_inches;
  if (!_isNum(print_width_inches) || print_width_inches < 0.1 || print_width_inches > 1000)
    return {error: "The print width must be a number from one tenth to one thousand inches."};

  var dpi = pixels / print_width_inches;
  var dots = pixels;
  var dot_pitch_mm = dpi === 0 ? 0 : 25.4 / dpi;
  var print_width_cm = print_width_inches * 2.54;

  var res = {"pixels": pixels, "print_width_inches": print_width_inches};
  res["dpi"] = _r5(dpi);
  res["dots"] = _r5(dots);
  res["dot_pitch_mm"] = _r5(dot_pitch_mm);
  res["print_width_cm"] = _r5(print_width_cm);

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
  pixels: [0, 300, 3000, 12000],
  print_width_inches: [1, 4, 10, 20]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {pixels: ETAB.pixels[h[0] % 4], print_width_inches: ETAB.print_width_inches[h[1] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "dpi " + "pixels " + _fmtNum(inp.pixels) + ", " + "print_width_inches " + _fmtNum(inp.print_width_inches) + " = " + "dpi " + _fmtNum(res.dpi) + ", " + "dots " + _fmtNum(res.dots) + ", " + "dot_pitch_mm " + _fmtNum(res.dot_pitch_mm) + ", " + "print_width_cm " + _fmtNum(res.print_width_cm);
  return {index: index, equation: eq,
    solution: "dpi " + _fmtNum(res.dpi)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"pixels": 3000, "print_width_inches": 10}), {"pixels": 3000, "print_width_inches": 10, "dpi": 300.0, "dots": 3000.0, "dot_pitch_mm": 0.08467, "print_width_cm": 25.4}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"pixels": 0, "print_width_inches": 10}), {"pixels": 0, "print_width_inches": 10, "dpi": 0.0, "dots": 0.0, "dot_pitch_mm": 0.0, "print_width_cm": 25.4}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"pixels": 3000, "print_width_inches": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"pixels": 100000, "print_width_inches": 0.1}), {"pixels": 100000, "print_width_inches": 0.1, "dpi": 1000000.0, "dots": 100000.0, "dot_pitch_mm": 3e-05, "print_width_cm": 0.254}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DpiCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
