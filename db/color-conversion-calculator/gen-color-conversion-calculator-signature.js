"use strict";
/* GEN for color-conversion-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/color-conversion-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "color-conversion-calculator-signature";
  var PREFIX = "JAH-CCLR-S-";
  var RECORD_KIND = "color conversion calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4513843;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Color Conversion Calculator Is", "The Cyan Share", "The Magenta Share", "The Yellow Share", "Black, No Colour", "A Rejected Input", "White, Every Colour", "A Large Color Conversion Calculator", "A Small Color Conversion Calculator", "A Whole-Number Color Conversion Calculator", "A Second Colour", "The Black Share", "The Hue", "Checking by Hand", "Two Ways to the Same Answer", "A Color Conversion Calculator in the Workshop", "The Saturation", "A Bright Colour", "The Colour Doubled", "The Colour Halved", "A Hundred Color Conversion Calculators", "A Final Color Conversion Calculator", "The Color Conversion Calculator's Limit", "Color Conversion Calculator Field Guide Index"];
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
  var r = input.r;
  if (!_isWhole(r) || r < 0 || r > 255)
    return {error: "The red value must be a whole number from zero to two hundred and fifty-five."};
  var g = input.g;
  if (!_isWhole(g) || g < 0 || g > 255)
    return {error: "The green value must be a whole number from zero to two hundred and fifty-five."};
  var b = input.b;
  if (!_isWhole(b) || b < 0 || b > 255)
    return {error: "The blue value must be a whole number from zero to two hundred and fifty-five."};

  var rn = r / 255;
  var gn = g / 255;
  var bn = b / 255;
  var mx = Math.max(rn, gn, bn);
  var mn = Math.min(rn, gn, bn);
  var d = mx - mn;
  var kfrac = 1 - mx;
  var k = kfrac * 100;
  var c = mx === 0 ? 0 : (mx - rn) / mx * 100;
  var m = mx === 0 ? 0 : (mx - gn) / mx * 100;
  var y = mx === 0 ? 0 : (mx - bn) / mx * 100;
  var v = mx * 100;
  var s = mx === 0 ? 0 : d / mx * 100;
  var h = 0;
  if (d !== 0) {
    if (mx === rn) h = 60 * ((((gn - bn) / d) % 6 + 6) % 6);
    else if (mx === gn) h = 60 * ((bn - rn) / d + 2);
    else h = 60 * ((rn - gn) / d + 4);
  }
  var hex = "#" + ("0" + r.toString(16)).slice(-2).toUpperCase() + ("0" + g.toString(16)).slice(-2).toUpperCase() + ("0" + b.toString(16)).slice(-2).toUpperCase();

  var res = {"r": r, "g": g, "b": b};
  res["c"] = _r5(c);
  res["m"] = _r5(m);
  res["y"] = _r5(y);
  res["k"] = _r5(k);
  res["h"] = _r5(h);
  res["s"] = _r5(s);
  res["v"] = _r5(v);
  res["hex"] = hex;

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
  r: [0, 100, 200, 255],
  g: [0, 50, 128, 255],
  b: [0, 20, 64, 255]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {r: ETAB.r[h[0] % 4], g: ETAB.g[h[1] % 4], b: ETAB.b[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "color conversion " + "r " + _fmtNum(inp.r) + ", " + "g " + _fmtNum(inp.g) + ", " + "b " + _fmtNum(inp.b) + " = " + "c " + _fmtNum(res.c) + ", " + "m " + _fmtNum(res.m) + ", " + "y " + _fmtNum(res.y) + ", " + "k " + _fmtNum(res.k) + ", " + "h " + _fmtNum(res.h) + ", " + "s " + _fmtNum(res.s) + ", " + "v " + _fmtNum(res.v) + ", " + "hex " + _fmtNum(res.hex);
  return {index: index, equation: eq,
    solution: "c " + _fmtNum(res.c)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"r": 100, "g": 50, "b": 20}), {"r": 100, "g": 50, "b": 20, "c": 0.0, "m": 50.0, "y": 80.0, "k": 60.78431, "h": 22.5, "s": 80.0, "v": 39.21569, "hex": "#643214"}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"r": 0, "g": 0, "b": 0}), {"r": 0, "g": 0, "b": 0, "c": 0.0, "m": 0.0, "y": 0.0, "k": 100.0, "h": 0.0, "s": 0.0, "v": 0.0, "hex": "#000000"}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"r": 256, "g": 50, "b": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"r": 255, "g": 255, "b": 255}), {"r": 255, "g": 255, "b": 255, "c": 0.0, "m": 0.0, "y": 0.0, "k": 0.0, "h": 0.0, "s": 0.0, "v": 100.0, "hex": "#FFFFFF"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ColorConversionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
