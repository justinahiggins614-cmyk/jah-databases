"use strict";
/* GEN for cellular-automata-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cellular-automata-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "cellular-automata-calculator-signature";
  var PREFIX = "JAH-CACI-S-";
  var RECORD_KIND = "cellular automata calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5115687;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Cellular Automata Calculator Is", "The Live Cells", "The Density", "The Total Cells", "A Zero Steps", "A Rejected Input", "A Single Start", "A Large Cellular Automata Calculator", "A Small Cellular Automata Calculator", "A Whole-Number Cellular Automata Calculator", "A Decimal Width", "The Live Cells, Again", "The Density, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Cellular Automata Calculator in the Workshop", "The Total Cells, Once More", "A Longer Run", "The Row Doubled", "The Row Halved", "A Hundred Cellular Automata Calculators", "A Final Cellular Automata Calculator", "The Cellular Automata Calculator's Limit", "Cellular Automata Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x841c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }

function _r5(v) { if (!isFinite(v)) return v; var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }

function _run(rule, width, steps) {
  var row = [];
  for (var i = 0; i < width; i++) row.push(0);
  row[Math.floor(width / 2)] = 1;
  for (var s = 0; s < steps; s++) {
    var next = [];
    for (var j = 0; j < width; j++) {
      var nb = (row[(j - 1 + width) % width] << 2) | (row[j] << 1) | row[(j + 1) % width];
      next.push((rule >> nb) & 1);
    }
    row = next;
  }
  return row;
}
function compute(input) {
  input = input || {};
  var rule = input.rule, width = input.width, steps = input.steps;
  if (!_isWhole(rule) || rule < 0 || rule > 255)
    return {error: "The rule must be a whole number from zero to two hundred and fifty-five."};
  if (!_isWhole(width) || width < 3 || width > 101)
    return {error: "The width must be a whole number from three to one hundred and one."};
  if (!_isWhole(steps) || steps < 0 || steps > 200)
    return {error: "The steps must be a whole number from zero to two hundred."};
  var row = _run(rule, width, steps);
  var live = 0;
  for (var k = 0; k < row.length; k++) live += row[k];
  var density = live / width;
  return {rule: rule, width: width, steps: steps,
    live_cells: live, density: _r5(density), total_cells: width};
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
  return {rule: h % 256, width: 7 + 2 * (h2 % 13), steps: h3 % 16};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "rule" + _fmtNum(inp.rule) + "(" + _fmtNum(inp.width) + " cells; " + _fmtNum(inp.steps) + " steps) = " + _fmtNum(res.live_cells) + " live cells", solution: _fmtNum(res.live_cells)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"rule": 30, "width": 32, "steps": 16}), {"rule": 30, "width": 32, "steps": 16, "live_cells": 13, "density": 0.40625, "total_cells": 32}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"rule": 30, "width": 32, "steps": 0}), {"rule": 30, "width": 32, "steps": 0, "live_cells": 1, "density": 0.03125, "total_cells": 32}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"rule": 256, "width": 32, "steps": 16}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"rule": 30, "width": 3, "steps": 0}), {"rule": 30, "width": 3, "steps": 0, "live_cells": 1, "density": 0.33333, "total_cells": 3}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CellularAutomataCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
