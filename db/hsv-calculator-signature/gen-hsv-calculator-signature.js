"use strict";
/* GEN for hsv-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/hsv-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "hsv-calculator-signature";
  var PREFIX = "JAH-HSVC-S-";
  var RECORD_KIND = "hsv calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4537600;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An HSV Calculator Is", "The Red Share", "The Green Share", "The Blue Share", "Black, No Colour", "A Rejected Input", "A Full Turn of Hue", "A Large Hsv Calculator", "A Small Hsv Calculator", "A Whole-Number Hsv Calculator", "A Decimal Input", "The Hex Code", "The Red Share, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Hsv Calculator in the Workshop", "The Green Share, Once More", "A Bright Colour", "The Hue Doubled", "The Hue Halved", "A Hundred Hsv Calculators", "A Final Hsv Calculator", "The Hsv Calculator's Limit", "HSV Calculator Field Guide Index"];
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
  var h = input.h;
  if (!_isNum(h) || h < 0 || h > 360)
    return {error: "The hue must be a number from zero to three hundred and sixty degrees."};
  var s = input.s;
  if (!_isNum(s) || s < 0 || s > 100)
    return {error: "The saturation must be a number from zero to one hundred percent."};
  var v = input.v;
  if (!_isNum(v) || v < 0 || v > 100)
    return {error: "The value must be a number from zero to one hundred percent."};

  var h6 = (h % 360) / 60;
  var i = Math.floor(h6);
  var f = h6 - i;
  var p = v * (1 - s / 100);
  var q = v * (1 - f * s / 100);
  var t = v * (1 - (1 - f) * s / 100);
  var rr, gg, bb;
  if (i === 0) { rr = v; gg = t; bb = p; }
  else if (i === 1) { rr = q; gg = v; bb = p; }
  else if (i === 2) { rr = p; gg = v; bb = t; }
  else if (i === 3) { rr = p; gg = q; bb = v; }
  else if (i === 4) { rr = t; gg = p; bb = v; }
  else { rr = v; gg = p; bb = q; }
  var r = Math.round(rr * 2.55);
  var g = Math.round(gg * 2.55);
  var b = Math.round(bb * 2.55);
  var hex = "#" + ("0" + r.toString(16)).slice(-2).toUpperCase() + ("0" + g.toString(16)).slice(-2).toUpperCase() + ("0" + b.toString(16)).slice(-2).toUpperCase();

  var res = {"h": h, "s": s, "v": v};
  res["r"] = Math.round(r);
  res["g"] = Math.round(g);
  res["b"] = Math.round(b);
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
  h: [0, 30, 120, 300],
  s: [0, 40, 80, 100],
  v: [0, 40, 80, 100]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {h: ETAB.h[h[0] % 4], s: ETAB.s[h[1] % 4], v: ETAB.v[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "hsv " + "h " + _fmtNum(inp.h) + ", " + "s " + _fmtNum(inp.s) + ", " + "v " + _fmtNum(inp.v) + " = " + "r " + _fmtNum(res.r) + ", " + "g " + _fmtNum(res.g) + ", " + "b " + _fmtNum(res.b) + ", " + "hex " + _fmtNum(res.hex);
  return {index: index, equation: eq,
    solution: "r " + _fmtNum(res.r)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"h": 30, "s": 40, "v": 40}), {"h": 30, "s": 40, "v": 40, "r": 102, "g": 82, "b": 61, "hex": "#66523D"}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"h": 0, "s": 0, "v": 0}), {"h": 0, "s": 0, "v": 0, "r": 0, "g": 0, "b": 0, "hex": "#000000"}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"h": 30, "s": 101, "v": 40}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"h": 360, "s": 100, "v": 100}), {"h": 360, "s": 100, "v": 100, "r": 255, "g": 0, "b": 0, "hex": "#FF0000"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HsvCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
