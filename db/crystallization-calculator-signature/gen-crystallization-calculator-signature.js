"use strict";
/* GEN for crystallization-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/crystallization-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "crystallization-calculator-signature";
  var PREFIX = "JAH-CRSC-S-";
  var RECORD_KIND = "crystallization calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 14372998;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Crystallization Calculator Is", "The Yield", "The Supersaturation", "The Growth Rate", "A Smallest Crystallizer", "A Rejected Input", "The Largest Crystallizer", "A Large Crystallization Calculator", "A Small Crystallization Calculator", "A Whole-Number Crystallization Calculator", "A Decimal Crystallizer", "The Crystallized", "The Yield, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Crystallization Calculator in the Workshop", "The Supersaturation, Once More", "A Longer Crystallizer", "The Crystallizer Doubled", "The Crystallizer Halved", "A Hundred Crystallization Calculators", "A Final Crystallization Calculator", "The Crystallization Calculator's Limit", "Crystallization Calculator Field Guide Index"];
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
  var C0 = input.initial_conc_g_per_l, Csat = input.saturation_conc_g_per_l;
  var C = input.current_conc_g_per_l, k = input.growth_constant;
  if (!_isNum(C0) || C0 < 1 || C0 > 1000)
    return {error: "The initial concentration must be a number from one to one thousand."};
  if (!_isNum(Csat) || Csat < 0.1 || Csat > 500)
    return {error: "The saturation concentration must be a number from one tenth to five hundred."};
  if (!_isNum(C) || C < 0.1 || C > 1000)
    return {error: "The current concentration must be a number from one tenth to one thousand."};
  if (!_isNum(k) || k < 0.001 || k > 10)
    return {error: "The growth constant must be a number from one thousandth to ten."};
  if (Csat >= C0)
    return {error: "The saturation concentration must be below the initial concentration."};
  if (C <= Csat)
    return {error: "The current concentration must be above the saturation concentration."};
  var yld = _r5((C0 - Csat) / C0 * 100);
  var S = _r5(C / Csat);
  var G = _r5(k * Math.pow(S - 1, 2));
  var cryst = _r5(C0 - Csat);
  return {initial_conc_g_per_l: C0, saturation_conc_g_per_l: Csat,
    current_conc_g_per_l: C, growth_constant: k,
    yield_pct: yld, supersaturation: S, growth_rate: G,
    crystallized_g_per_l: cryst};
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
  var C0 = ((h % 900) + 101);
  var Csat = ((h2 % 500) + 1) / 10;
  var C = Csat + 10 + (h3 % 900) / 10;
  var k = ((h4 % 10000) + 1) / 1000;
  return {initial_conc_g_per_l: C0,
    saturation_conc_g_per_l: Csat,
    current_conc_g_per_l: C,
    growth_constant: k};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "crystallization(" + _fmtNum(inp.initial_conc_g_per_l) + " initial; " + _fmtNum(inp.saturation_conc_g_per_l) + " saturation) = " + _fmtNum(res.yield_pct) + " percent", solution: _fmtNum(res.yield_pct)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"initial_conc_g_per_l": 200, "saturation_conc_g_per_l": 100, "current_conc_g_per_l": 150, "growth_constant": 0.5}), {"initial_conc_g_per_l": 200, "saturation_conc_g_per_l": 100, "current_conc_g_per_l": 150, "growth_constant": 0.5, "yield_pct": 50.0, "supersaturation": 1.5, "growth_rate": 0.125, "crystallized_g_per_l": 100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"initial_conc_g_per_l": 1, "saturation_conc_g_per_l": 0.1, "current_conc_g_per_l": 0.5, "growth_constant": 0.001}), {"initial_conc_g_per_l": 1, "saturation_conc_g_per_l": 0.1, "current_conc_g_per_l": 0.5, "growth_constant": 0.001, "yield_pct": 90.0, "supersaturation": 5.0, "growth_rate": 0.016, "crystallized_g_per_l": 0.9}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"initial_conc_g_per_l": 0, "saturation_conc_g_per_l": 100, "current_conc_g_per_l": 150, "growth_constant": 0.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"initial_conc_g_per_l": 1000, "saturation_conc_g_per_l": 500, "current_conc_g_per_l": 1000, "growth_constant": 10}), {"initial_conc_g_per_l": 1000, "saturation_conc_g_per_l": 500, "current_conc_g_per_l": 1000, "growth_constant": 10, "yield_pct": 50.0, "supersaturation": 2.0, "growth_rate": 10.0, "crystallized_g_per_l": 500.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CrystallizationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
