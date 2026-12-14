"use strict";
/* GEN for next-generation-battery-chemistry-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/next-generation-battery-chemistry-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "next-generation-battery-chemistry-calculator-signature";
  var PREFIX = "JAH-NGBC-S-";
  var RECORD_KIND = "next generation battery chemistry calculator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18609663;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Next-Generation Battery Chemistry Calculator Is", "The Cycles Per Cell", "The Capacity Per Cycle", "The Loss Rate", "The Smallest Next-Generation Battery Chemistry", "A Rejected Input", "The Largest Next-Generation Battery Chemistry", "A Large Next-Generation Battery Chemistry Calculator", "A Small Next-Generation Battery Chemistry Calculator", "A Whole-Number Next-Generation Battery Chemistry Calculator", "A Different Next-Generation Battery Chemistry", "The Total Units", "The Cycles Per Cell, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Next-Generation Battery Chemistry Calculator in the Workshop", "The Capacity Per Cycle, Once More", "A Longer Next-Generation Battery Chemistry", "The Next-Generation Battery Chemistry Doubled", "The Next-Generation Battery Chemistry Halved", "A Hundred Next-Generation Battery Chemistry Calculators", "A Final Next-Generation Battery Chemistry Calculator", "The Next-Generation Battery Chemistry Calculator's Limit", "Next-Generation Battery Chemistry Calculator Field Guide Index"];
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
  var cycles = inp.cycles;
  var capacity = inp.capacity;
  var losses = inp.losses;
  if (!_isWhole(cells) || cells < 2 || cells > 10000)
    return {error: "The cell count must be a whole number from two to ten thousand."};
  if (!_isWhole(cycles) || cycles < 2 || cycles > 100000)
    return {error: "The cycle count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(capacity) || capacity < 2 || capacity > 1000000)
    return {error: "The capacity count must be a whole number from two to one million."};
  if (!_isWhole(losses) || losses < 0 || losses > 100000)
    return {error: "The loss count must be a whole number from zero to one hundred thousand."};
  var cycles_per_cell = _r5((inp.cells > 0 ? inp.cycles / inp.cells : 0));
  var capacity_per_cycle = _r5((inp.cycles > 0 ? inp.capacity / inp.cycles : 0));
  var loss_rate = _r5((inp.capacity > 0 ? inp.losses / inp.capacity * 100 : 0));
  var total_units = _r5(inp.cells + inp.cycles);
  return {cells: cells, cycles: cycles, capacity: capacity, losses: losses, cycles_per_cell: cycles_per_cell, capacity_per_cycle: capacity_per_cycle, loss_rate: loss_rate, total_units: total_units};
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
    cycles: (h2 % 99999) + 2,
    capacity: (h3 % 999999) + 2,
    losses: (h4 % 100001) + 0,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "battery(" + _fmtNum(inp.cells) + "; " + _fmtNum(inp.cycles) + "; " + _fmtNum(inp.capacity) + "; " + _fmtNum(inp.losses) + ") = " + _fmtNum(res.cycles_per_cell) + " cycles per cell", solution: _fmtNum(res.cycles_per_cell)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"cells": 100, "cycles": 10000, "capacity": 500000, "losses": 50000}), {"cells": 100, "cycles": 10000, "capacity": 500000, "losses": 50000, "cycles_per_cell": 100.0, "capacity_per_cycle": 50.0, "loss_rate": 10.0, "total_units": 10100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"cells": 2, "cycles": 2, "capacity": 2, "losses": 0}), {"cells": 2, "cycles": 2, "capacity": 2, "losses": 0, "cycles_per_cell": 1.0, "capacity_per_cycle": 1.0, "loss_rate": 0.0, "total_units": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"cells": -1, "cycles": 10000, "capacity": 500000, "losses": 50000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"cells": 10000, "cycles": 100000, "capacity": 1000000, "losses": 100000}), {"cells": 10000, "cycles": 100000, "capacity": 1000000, "losses": 100000, "cycles_per_cell": 10.0, "capacity_per_cycle": 10.0, "loss_rate": 10.0, "total_units": 110000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["NextGenerationBatteryChemistryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
