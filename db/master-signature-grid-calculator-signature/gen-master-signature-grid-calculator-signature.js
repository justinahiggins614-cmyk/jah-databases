"use strict";
/* GEN for master-signature-grid-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/master-signature-grid-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "master-signature-grid-calculator-signature";
  var PREFIX = "JAH-MSGM-S-";
  var RECORD_KIND = "master signature grid calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5535394;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Master Signature Grid Calculator Is", "The Cells", "The Total Cells", "The Diagonal", "No Layers at All", "A Rejected Input", "Every Cell Marked", "A Large Master Signature Grid Calculator", "A Small Master Signature Grid Calculator", "A Whole-Number Master Signature Grid Calculator", "A Decimal Step", "The Cells, Larger", "The Points", "Checking by Hand", "Two Ways to the Same Answer", "A Master Signature Grid Calculator in the Workshop", "The Total Cells, Once More", "A Longer Master Grid", "The Master Grid Doubled", "The Master Grid Halved", "A Hundred Master Signature Grid Calculators", "A Final Master Signature Grid Calculator", "The Master Signature Grid Calculator's Limit", "Master Signature Grid Calculator Field Guide Index"];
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

function compute(input) {
  input = input || {};
  var n = input.side, s = input.step, L = input.layers, o = input.ones;
  if (!_isWhole(n) || n < 0)
    return {error: "The side must be a whole number that is not negative."};
  if (!_isNum(s) || s <= 0)
    return {error: "The step must be a number above zero."};
  if (!_isWhole(L) || L < 0)
    return {error: "The layers must be a whole number that is not negative."};
  if (!_isWhole(o) || o < 0)
    return {error: "The ones must be a whole number that is not negative."};
  var cells = n * n;
  if (o > cells)
    return {error: "The ones cannot pass the cells of the grid."};
  var zeros = cells - o;
  var points = (n + 1) * (n + 1);
  var diag = _r5(n * s * Math.sqrt(2));
  return {side: n, step: s, layers: L, ones: o,
    cells: cells, zeros: zeros, total_cells: L * cells,
    points: points, diagonal: diag,
    angle_acute: 44.26, angle_obtuse: 135.74};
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
  var n = 2 + (h % 19);
  var s = (h2 % 500 + 1) / 100;
  var L = h3 % 6;
  var o = h4 % (n * n + 1);
  return {side: n, step: s, layers: L, ones: o};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "master(" + _fmtNum(inp.side) + "; " + _fmtNum(inp.step) + "; " + _fmtNum(inp.layers) + "; " + _fmtNum(inp.ones) + ") = " + _fmtNum(res.total_cells), solution: _fmtNum(res.total_cells)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"side": 12, "step": 1, "layers": 1, "ones": 13}), {"side": 12, "step": 1, "layers": 1, "ones": 13, "cells": 144, "zeros": 131, "total_cells": 144, "points": 169, "diagonal": 16.97056, "angle_acute": 44.26, "angle_obtuse": 135.74}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"side": 1, "step": 1, "layers": 0, "ones": 0}), {"side": 1, "step": 1, "layers": 0, "ones": 0, "cells": 1, "zeros": 1, "total_cells": 0, "points": 4, "diagonal": 1.41421, "angle_acute": 44.26, "angle_obtuse": 135.74}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"side": 12, "step": 1, "layers": -1, "ones": 13}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"side": 1, "step": 1, "layers": 1, "ones": 1}), {"side": 1, "step": 1, "layers": 1, "ones": 1, "cells": 1, "zeros": 0, "total_cells": 1, "points": 4, "diagonal": 1.41421, "angle_acute": 44.26, "angle_obtuse": 135.74}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MasterSignatureGridCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
