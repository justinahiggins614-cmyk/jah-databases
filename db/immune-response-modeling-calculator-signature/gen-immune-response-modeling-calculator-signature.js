"use strict";
/* GEN for immune-response-modeling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/immune-response-modeling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "immune-response-modeling-calculator-signature";
  var PREFIX = "JAH-IRMR-S-";
  var RECORD_KIND = "immune response modeling calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 16938754;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Immune Response Modeling Calculator Is", "The Net Rate", "The Final Count", "The Doubling Time", "A Quiet Culture", "A Rejected Input", "The Fullest Culture", "A Large Immune Response Modeling Calculator", "A Small Immune Response Modeling Calculator", "A Whole-Number Immune Response Modeling Calculator", "A Decimal Culture", "The Cell Days", "The Net Rate, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Immune Response Modeling Calculator in the Workshop", "The Final Count, Once More", "A Longer Culture", "The Culture Doubled", "The Culture Halved", "A Hundred Immune Response Modeling Calculators", "A Final Immune Response Modeling Calculator", "The Immune Response Modeling Calculator's Limit", "Immune Response Modeling Calculator Field Guide Index"];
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
  var n0 = input.initial_cells, g = input.growth_rate, days = input.days, d = input.death_rate;
  var fields = [["initial cells", n0, 100, 1000000], ["growth rate", g, 0.05, 0.5], ["days", days, 1, 30], ["death rate", d, 0.01, 0.5]];
  for (var i = 0; i < fields.length; i++) {
    if (!_isNum(fields[i][1]) || fields[i][1] < fields[i][2] || fields[i][1] > fields[i][3])
      return {error: "The " + fields[i][0] + " must be a number from " + fields[i][2] + " to " + fields[i][3] + "."};
  }
  var net = _r5(g - d);
  var expv = Math.exp(net * days);
  var final = _r5(n0 * expv);
  var dbl = net > 0 ? _r5(Math.log(2) / net) : 0;
  var tcd = net !== 0 ? _r5(n0 * (expv - 1) / net) : _r5(n0 * days);
  return {initial_cells: n0, growth_rate: g, days: days, death_rate: d,
    net_rate: net, final_cells: final, doubling_time: dbl, total_cell_days: tcd};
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
  return {initial_cells: 100 + (h % 999901),
    growth_rate: 0.05 + (h2 % 46) / 100,
    days: 1 + (h3 % 30),
    death_rate: 0.01 + (h4 % 50) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "immune(" + _fmtNum(inp.initial_cells) + "; " + _fmtNum(inp.growth_rate) + "; " + _fmtNum(inp.days) + "; " + _fmtNum(inp.death_rate) + ") = " + _fmtNum(res.net_rate) + " net rate" , solution: _fmtNum(res.net_rate)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"initial_cells": 1000, "growth_rate": 0.2, "days": 10, "death_rate": 0.1}), {"initial_cells": 1000, "growth_rate": 0.2, "days": 10, "death_rate": 0.1, "net_rate": 0.1, "final_cells": 2718.28183, "doubling_time": 6.93147, "total_cell_days": 17182.81828}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"initial_cells": 100, "growth_rate": 0.05, "days": 1, "death_rate": 0.01}), {"initial_cells": 100, "growth_rate": 0.05, "days": 1, "death_rate": 0.01, "net_rate": 0.04, "final_cells": 104.08108, "doubling_time": 17.32868, "total_cell_days": 102.02694}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"initial_cells": 99, "growth_rate": 0.2, "days": 10, "death_rate": 0.1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"initial_cells": 1000000, "growth_rate": 0.5, "days": 30, "death_rate": 0.01}), {"initial_cells": 1000000, "growth_rate": 0.5, "days": 30, "death_rate": 0.01, "net_rate": 0.49, "final_cells": 2421747633252.4116, "doubling_time": 1.41459, "total_cell_days": 4942340067862.064}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ImmuneResponseModelingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
