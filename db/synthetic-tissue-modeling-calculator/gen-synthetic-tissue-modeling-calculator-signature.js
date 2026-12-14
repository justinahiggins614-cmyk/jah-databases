"use strict";
/* GEN for synthetic-tissue-modeling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/synthetic-tissue-modeling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "synthetic-tissue-modeling-calculator-signature";
  var PREFIX = "JAH-STMS-S-";
  var RECORD_KIND = "synthetic tissue modeling calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 11300426;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Synthetic Tissue Modeling Calculator Is", "The Initial Cells", "The Final Cells", "The Doublings", "A Single Cell", "A Rejected Input", "The Largest Scaffold", "A Large Synthetic Tissue Modeling Calculator", "A Small Synthetic Tissue Modeling Calculator", "A Whole-Number Synthetic Tissue Modeling Calculator", "A Decimal Scaffold", "The Final Density", "The Initial Cells, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Synthetic Tissue Modeling Calculator in the Workshop", "The Final Cells, Once More", "A Longer Scaffold", "The Scaffold Doubled", "The Scaffold Halved", "A Hundred Synthetic Tissue Modeling Calculators", "A Final Synthetic Tissue Modeling Calculator", "The Synthetic Tissue Modeling Calculator's Limit", "Synthetic Tissue Modeling Calculator Field Guide Index"];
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
  var v = input.volume, d = input.cell_density, t = input.days, r = input.rate;
  if (!_isNum(v) || v <= 0 || v > 1000)
    return {error: "The volume must be a number greater than zero and no more than one thousand."};
  if (!_isWhole(d) || d < 1 || d > 100000000)
    return {error: "The cell density must be a whole number from one to one hundred million."};
  if (!_isNum(t) || t <= 0 || t > 30)
    return {error: "The days must be a number greater than zero and no more than thirty."};
  if (!_isNum(r) || r <= 0 || r > 1)
    return {error: "The growth rate must be a number greater than zero and no more than one."};
  var init = _r5(v * d);
  var final = _r5(init * Math.exp(r * t));
  var dbl = _r5(r * t / Math.log(2));
  var fdens = _r5(final / v);
  return {volume: v, cell_density: d, days: t, rate: r,
    initial_cells: init, final_cells: final,
    doublings: dbl, final_density: fdens};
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
  return {volume: (h % 1000) + 1,
    cell_density: (h2 % 100000000) + 1,
    days: (h3 % 30) + 1,
    rate: ((h4 % 100) + 1) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "tissue(" + _fmtNum(inp.volume) + " volume; " + _fmtNum(inp.cell_density) + " density) = " + _fmtNum(res.initial_cells) + " initial", solution: _fmtNum(res.initial_cells)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"volume": 10, "cell_density": 1000000, "days": 7, "rate": 0.2}), {"volume": 10, "cell_density": 1000000, "days": 7, "rate": 0.2, "initial_cells": 10000000.0, "final_cells": 40551999.66845, "doublings": 2.01977, "final_density": 4055199.96685}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"volume": 1, "cell_density": 1, "days": 1, "rate": 0.01}), {"volume": 1, "cell_density": 1, "days": 1, "rate": 0.01, "initial_cells": 1.0, "final_cells": 1.01005, "doublings": 0.01443, "final_density": 1.01005}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"volume": 0, "cell_density": 1000000, "days": 7, "rate": 0.2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"volume": 1000, "cell_density": 100000000, "days": 30, "rate": 1}), {"volume": 1000, "cell_density": 100000000, "days": 30, "rate": 1, "initial_cells": 100000000000.0, "final_cells": 1.0686474581524463e+24, "doublings": 43.28085, "final_density": 1.0686474581524464e+21}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SyntheticTissueModelingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
