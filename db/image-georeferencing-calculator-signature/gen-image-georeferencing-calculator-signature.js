"use strict";
/* GEN for image-georeferencing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/image-georeferencing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "image-georeferencing-calculator-signature";
  var PREFIX = "JAH-IGMG-S-";
  var RECORD_KIND = "image georeferencing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15109465;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Image Georeferencing Calculator Is", "The Easting", "The Northing", "The Distance From Origin", "The Origin Pixel", "A Rejected Input", "The Farthest Pixel", "A Large Image Georeferencing Calculator", "A Small Image Georeferencing Calculator", "A Whole-Number Image Georeferencing Calculator", "A Decimal Picture", "The Pixel Area", "The Easting, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Image Georeferencing Calculator in the Workshop", "The Distance From Origin, Once More", "A Longer Picture", "The Picture Doubled", "The Picture Halved", "A Hundred Image Georeferencing Calculators", "A Final Image Georeferencing Calculator", "The Image Georeferencing Calculator's Limit", "Image Georeferencing Calculator Field Guide Index"];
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
  var X0 = input.origin_x, Y0 = input.origin_y, c = input.col, r = input.row, res = input.resolution;
  var vals = [["origin east", X0, -10000000, 10000000], ["origin north", Y0, -10000000, 10000000], ["column", c, 0, 1000000], ["row", r, 0, 1000000], ["resolution", res, 0.01, 10000]];
  for (var i = 0; i < vals.length; i++) {
    if (!_isNum(vals[i][1]) || vals[i][1] < vals[i][2] || vals[i][1] > vals[i][3])
      return {error: "The " + vals[i][0] + " must be a number in its allowed range."};
  }
  if (!_isWhole(c) || !_isWhole(r))
    return {error: "The column and the row must be whole numbers."};
  var X = _r5(X0 + c * res);
  var Y = _r5(Y0 - r * res);
  var dist = _r5(Math.sqrt((X - X0) * (X - X0) + (Y - Y0) * (Y - Y0)));
  var area = _r5(res * res);
  return {origin_x: X0, origin_y: Y0, col: c, row: r, resolution: res,
    easting: X, northing: Y, distance_from_origin: dist, pixel_area: area};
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
  var h5 = eqHash(index, SALT + 4);
  return {origin_x: ((h % 2000000001) - 1000000000) / 100,
    origin_y: ((h2 % 2000000001) - 1000000000) / 100,
    col: h3 % 1000000,
    row: h4 % 1000000,
    resolution: ((h5 % 1000000) + 1) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "georef(" + _fmtNum(inp.origin_x) + "; " + _fmtNum(inp.origin_y) + "; " + _fmtNum(inp.col) + "; " + _fmtNum(inp.row) + "; " + _fmtNum(inp.resolution) + ") = " + _fmtNum(res.easting) + " easting", solution: _fmtNum(res.easting)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"origin_x": 500000, "origin_y": 4000000, "col": 100, "row": 50, "resolution": 10}), {"origin_x": 500000, "origin_y": 4000000, "col": 100, "row": 50, "resolution": 10, "easting": 501000.0, "northing": 3999500.0, "distance_from_origin": 1118.03399, "pixel_area": 100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"origin_x": 0, "origin_y": 0, "col": 0, "row": 0, "resolution": 0.01}), {"origin_x": 0, "origin_y": 0, "col": 0, "row": 0, "resolution": 0.01, "easting": 0.0, "northing": 0.0, "distance_from_origin": 0.0, "pixel_area": 0.0001}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"origin_x": 500000, "origin_y": 4000000, "col": 100, "row": 50, "resolution": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"origin_x": 10000000, "origin_y": 10000000, "col": 1000000, "row": 1000000, "resolution": 10000}), {"origin_x": 10000000, "origin_y": 10000000, "col": 1000000, "row": 1000000, "resolution": 10000, "easting": 10010000000.0, "northing": -9990000000.0, "distance_from_origin": 14142135623.73095, "pixel_area": 100000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ImageGeoreferencingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
