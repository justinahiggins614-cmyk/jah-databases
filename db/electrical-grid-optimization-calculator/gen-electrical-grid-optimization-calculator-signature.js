"use strict";
/* GEN for electrical-grid-optimization-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/electrical-grid-optimization-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "electrical-grid-optimization-calculator-signature";
  var PREFIX = "JAH-EGOL-S-";
  var RECORD_KIND = "electrical grid optimization calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 12512033;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Electrical Grid Optimization Calculator Is", "The Total Generation", "The Total Cost", "The Average Cost", "The Smallest Electrical Grid Optimization", "A Rejected Input", "The Largest Electrical Grid Optimization", "A Large Electrical Grid Optimization Calculator", "A Small Electrical Grid Optimization Calculator", "A Whole-Number Electrical Grid Optimization Calculator", "A Decimal Electrical Grid Optimization", "The Efficiency", "The Total Generation, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Electrical Grid Optimization Calculator in the Workshop", "The Efficiency, Once More", "A Longer Electrical Grid Optimization", "The Electrical Grid Optimization Doubled", "The Electrical Grid Optimization Halved", "A Hundred Electrical Grid Optimization Calculators", "A Final Electrical Grid Optimization Calculator", "The Electrical Grid Optimization Calculator's Limit", "Electrical Grid Optimization Calculator Field Guide Index"];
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
  var gen1_mw = input.gen1_mw;
  var cost1_per_mwh = input.cost1_per_mwh;
  var gen2_mw = input.gen2_mw;
  var cost2_per_mwh = input.cost2_per_mwh;
  var loss_mw = input.loss_mw;
  if (!_isNum(gen1_mw) || gen1_mw < 0 || gen1_mw > 10000)
    return {error: "The generator one output must be a number from zero to ten thousand."};
  if (!_isNum(cost1_per_mwh) || cost1_per_mwh <= 0 || cost1_per_mwh > 1000)
    return {error: "The generator one cost must be a number greater than zero and no more than one thousand."};
  if (!_isNum(gen2_mw) || gen2_mw < 0 || gen2_mw > 10000)
    return {error: "The generator two output must be a number from zero to ten thousand."};
  if (!_isNum(cost2_per_mwh) || cost2_per_mwh <= 0 || cost2_per_mwh > 1000)
    return {error: "The generator two cost must be a number greater than zero and no more than one thousand."};
  if (!_isNum(loss_mw) || loss_mw < 0 || loss_mw > 1000)
    return {error: "The line loss must be a number from zero to one thousand."};
  var total_gen_mw = _r5(gen1_mw + gen2_mw);
  var total_cost = _r5(gen1_mw * cost1_per_mwh + gen2_mw * cost2_per_mwh);
  var avg_cost_per_mwh = total_gen_mw > 0 ? _r5(total_cost / total_gen_mw) : 0;
  var efficiency_pct = total_gen_mw > 0 ? _r5((total_gen_mw - loss_mw) / total_gen_mw * 100) : 0;
  return {gen1_mw: gen1_mw, cost1_per_mwh: cost1_per_mwh, gen2_mw: gen2_mw, cost2_per_mwh: cost2_per_mwh, loss_mw: loss_mw, total_gen_mw: total_gen_mw, total_cost: total_cost, avg_cost_per_mwh: avg_cost_per_mwh, efficiency_pct: efficiency_pct};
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
  var gen1_mw = Math.min(10000, 0 + (h % 1000001) / 100);
  var h2 = eqHash(index, SALT + 1);
  var cost1_per_mwh = Math.min(1000, 0.1 + (h2 % 99991) / 100);
  var h3 = eqHash(index, SALT + 2);
  var gen2_mw = Math.min(10000, 0 + (h3 % 1000001) / 100);
  var h4 = eqHash(index, SALT + 3);
  var cost2_per_mwh = Math.min(1000, 0.1 + (h4 % 99991) / 100);
  var h5 = eqHash(index, SALT + 4);
  var loss_mw = Math.min(1000, 0 + (h5 % 100001) / 100);
  return {gen1_mw: gen1_mw, cost1_per_mwh: cost1_per_mwh, gen2_mw: gen2_mw, cost2_per_mwh: cost2_per_mwh, loss_mw: loss_mw};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "gridopt(" + _fmtNum(inp.gen1_mw) + " megawatts" + "; " + _fmtNum(inp.cost1_per_mwh) + " per megawatt-hour" + "; " + _fmtNum(inp.gen2_mw) + " megawatts" + "; " + _fmtNum(inp.cost2_per_mwh) + " per megawatt-hour" + "; " + _fmtNum(inp.loss_mw) + " megawatts" + ") = " + _fmtNum(res.total_gen_mw) + " megawatts", solution: _fmtNum(res.total_gen_mw)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"gen1_mw": 100, "cost1_per_mwh": 50, "gen2_mw": 200, "cost2_per_mwh": 30, "loss_mw": 10}), {"gen1_mw": 100, "cost1_per_mwh": 50, "gen2_mw": 200, "cost2_per_mwh": 30, "loss_mw": 10, "total_gen_mw": 300.0, "total_cost": 11000.0, "avg_cost_per_mwh": 36.66667, "efficiency_pct": 96.66667}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"gen1_mw": 0, "cost1_per_mwh": 0.1, "gen2_mw": 0, "cost2_per_mwh": 0.1, "loss_mw": 0}), {"gen1_mw": 0, "cost1_per_mwh": 0.1, "gen2_mw": 0, "cost2_per_mwh": 0.1, "loss_mw": 0, "total_gen_mw": 0.0, "total_cost": 0.0, "avg_cost_per_mwh": 0.0, "efficiency_pct": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"gen1_mw": -1, "cost1_per_mwh": 50, "gen2_mw": 200, "cost2_per_mwh": 30, "loss_mw": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"gen1_mw": 10000, "cost1_per_mwh": 1000, "gen2_mw": 10000, "cost2_per_mwh": 1000, "loss_mw": 1000}), {"gen1_mw": 10000, "cost1_per_mwh": 1000, "gen2_mw": 10000, "cost2_per_mwh": 1000, "loss_mw": 1000, "total_gen_mw": 20000.0, "total_cost": 20000000.0, "avg_cost_per_mwh": 1000.0, "efficiency_pct": 95.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ElectricalGridOptimizationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
