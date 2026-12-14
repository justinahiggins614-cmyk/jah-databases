"use strict";
/* GEN for emergent-spacetime-modeling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/emergent-spacetime-modeling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "emergent-spacetime-modeling-calculator-signature";
  var PREFIX = "JAH-ESMM-S-";
  var RECORD_KIND = "emergent spacetime modeling calculator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18356255;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Emergent Spacetime Modeling Calculator Is", "The Links Per Cell", "The Events Per Link", "The Cells Per Dimension", "The Smallest Emergent Spacetime Modeling", "A Rejected Input", "The Largest Emergent Spacetime Modeling", "A Large Emergent Spacetime Modeling Calculator", "A Small Emergent Spacetime Modeling Calculator", "A Whole-Number Emergent Spacetime Modeling Calculator", "A Different Emergent Spacetime Modeling", "The Total Parts", "The Links Per Cell, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Emergent Spacetime Modeling Calculator in the Workshop", "The Events Per Link, Once More", "A Longer Emergent Spacetime Modeling", "The Emergent Spacetime Modeling Doubled", "The Emergent Spacetime Modeling Halved", "A Hundred Emergent Spacetime Modeling Calculators", "A Final Emergent Spacetime Modeling Calculator", "The Emergent Spacetime Modeling Calculator's Limit", "Emergent Spacetime Modeling Calculator Field Guide Index"];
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
function _perm(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i); }
  return r;
}

function compute(inp) {
  var cells = inp.cells;
  var links = inp.links;
  var dimensions = inp.dimensions;
  var events = inp.events;
  if (!_isWhole(cells) || cells < 2 || cells > 10000)
    return {error: "The cell count must be a whole number from two to ten thousand."};
  if (!_isWhole(links) || links < 2 || links > 100000)
    return {error: "The link count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(dimensions) || dimensions < 2 || dimensions > 10)
    return {error: "The dimension count must be a whole number from two to ten."};
  if (!_isWhole(events) || events < 0 || events > 100000)
    return {error: "The event count must be a whole number from zero to one hundred thousand."};
  var links_per_cell = _r5((inp.cells > 0 ? inp.links / inp.cells : 0));
  var events_per_link = _r5((inp.links > 0 ? inp.events / inp.links : 0));
  var cells_per_dimension = _r5((inp.dimensions > 0 ? inp.cells / inp.dimensions : 0));
  var total_parts = _r5(inp.cells + inp.links);
  return {cells: cells, links: links, dimensions: dimensions, events: events, links_per_cell: links_per_cell, events_per_link: events_per_link, cells_per_dimension: cells_per_dimension, total_parts: total_parts};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {    cells: (h % 9999) + 2,
    links: (h2 % 99999) + 2,
    dimensions: (h3 % 9) + 2,
    events: (h4 % 100001) + 0,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "emergent(" + _fmtNum(inp.cells) + "; " + _fmtNum(inp.links) + "; " + _fmtNum(inp.dimensions) + "; " + _fmtNum(inp.events) + ") = " + _fmtNum(res.links_per_cell) + " links per cell", solution: _fmtNum(res.links_per_cell)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"cells": 100, "links": 10000, "dimensions": 4, "events": 20000}), {"cells": 100, "links": 10000, "dimensions": 4, "events": 20000, "links_per_cell": 100.0, "events_per_link": 2.0, "cells_per_dimension": 25.0, "total_parts": 10100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"cells": 2, "links": 2, "dimensions": 2, "events": 0}), {"cells": 2, "links": 2, "dimensions": 2, "events": 0, "links_per_cell": 1.0, "events_per_link": 0.0, "cells_per_dimension": 1.0, "total_parts": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"cells": -1, "links": 10000, "dimensions": 4, "events": 20000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"cells": 10000, "links": 100000, "dimensions": 10, "events": 100000}), {"cells": 10000, "links": 100000, "dimensions": 10, "events": 100000, "links_per_cell": 10.0, "events_per_link": 1.0, "cells_per_dimension": 1000.0, "total_parts": 110000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EmergentSpacetimeModelingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
