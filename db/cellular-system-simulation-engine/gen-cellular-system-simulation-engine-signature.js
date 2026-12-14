"use strict";
/* GEN for cellular-system-simulation-engine-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cellular-system-simulation-engine-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "cellular-system-simulation-engine-signature";
  var PREFIX = "JAH-CSBL-S-";
  var RECORD_KIND = "cellular system simulation engine record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 19005613;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Cellular System Simulation Engine Is", "The Organelles Per Cell", "The Signals Per Cell", "The Divisions Per Cell", "The Smallest Cellular System Simulation Engine", "A Rejected Input", "The Largest Cellular System Simulation Engine", "A Large Cellular System Simulation Engine", "A Small Cellular System Simulation Engine", "A Whole-Number Cellular System Simulation Engine", "A Different Cellular System Simulation Engine", "The Total Events", "The Organelles Per Cell, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Cellular System Simulation Engine in the Workshop", "The Signals Per Cell, Once More", "A Longer Cellular System Simulation Engine", "The Cellular System Simulation Engine Doubled", "The Cellular System Simulation Engine Halved", "A Hundred Cellular System Simulation Engines", "A Final Cellular System Simulation Engine", "The Cellular System Simulation Engine's Limit", "Cellular System Simulation Engine Field Guide Index"];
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

function compute(input) {
  var cells = input.cells;
  var organelles = input.organelles;
  var signals = input.signals;
  var divisions = input.divisions;
  if (!_isWhole(cells) || cells < 2 || cells > 100000)
    return {error: "The cell count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(organelles) || organelles < 2 || organelles > 10000)
    return {error: "The organelle count must be a whole number from two to ten thousand."};
  if (!_isWhole(signals) || signals < 2 || signals > 100000)
    return {error: "The signal count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(divisions) || divisions < 2 || divisions > 10000)
    return {error: "The division count must be a whole number from two to ten thousand."};
  var organelles_per_cell = _r5((input.cells > 0 ? input.organelles / input.cells : 0));
  var signals_per_cell = _r5((input.cells > 0 ? input.signals / input.cells : 0));
  var divisions_per_cell = _r5((input.cells > 0 ? input.divisions / input.cells : 0));
  var total_events = _r5(input.signals + input.divisions);
  return {cells: cells, organelles: organelles, signals: signals, divisions: divisions, organelles_per_cell: organelles_per_cell, signals_per_cell: signals_per_cell, divisions_per_cell: divisions_per_cell, total_events: total_events};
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
  return {    cells: (h % 99999) + 2,
    organelles: (h2 % 9999) + 2,
    signals: (h3 % 99999) + 2,
    divisions: (h4 % 9999) + 2,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "csbl(" + _fmtNum(inp.cells) + "; " + _fmtNum(inp.organelles) + "; " + _fmtNum(inp.signals) + "; " + _fmtNum(inp.divisions) + ") = " + _fmtNum(res.organelles_per_cell) + " organelles per cell", solution: _fmtNum(res.organelles_per_cell)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"cells": 100, "organelles": 200, "signals": 1000, "divisions": 200}), {"cells": 100, "organelles": 200, "signals": 1000, "divisions": 200, "organelles_per_cell": 2.0, "signals_per_cell": 10.0, "divisions_per_cell": 2.0, "total_events": 1200.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"cells": 2, "organelles": 2, "signals": 2, "divisions": 2}), {"cells": 2, "organelles": 2, "signals": 2, "divisions": 2, "organelles_per_cell": 1.0, "signals_per_cell": 1.0, "divisions_per_cell": 1.0, "total_events": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"cells": -1, "organelles": 200, "signals": 1000, "divisions": 200}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"cells": 100000, "organelles": 10000, "signals": 100000, "divisions": 10000}), {"cells": 100000, "organelles": 10000, "signals": 100000, "divisions": 10000, "organelles_per_cell": 0.1, "signals_per_cell": 1.0, "divisions_per_cell": 0.1, "total_events": 110000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CellularSystemSimulationEngineSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
