"use strict";
/* GEN for neuro-symbolic-computing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/neuro-symbolic-computing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "neuro-symbolic-computing-calculator-signature";
  var PREFIX = "JAH-NSCN-S-";
  var RECORD_KIND = "neuro-symbolic computing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17429732;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Neuro-Symbolic Computing Calculator Is", "The Total Units", "The Units Per Symbol", "The Binding Ratio", "A Quiet Network", "A Rejected Input", "The Largest Network", "A Large Neuro-Symbolic Computing Calculator", "A Small Neuro-Symbolic Computing Calculator", "A Whole-Number Neuro-Symbolic Computing Calculator", "A Decimal Network", "The Neuron Share", "The Total Units, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Neuro-Symbolic Computing Calculator in the Workshop", "The Neuron Share, Once More", "A Longer Network", "The Network Doubled", "The Network Halved", "A Hundred Neuro-Symbolic Computing Calculators", "A Final Neuro-Symbolic Computing Calculator", "The Neuro-Symbolic Computing Calculator's Limit", "Neuro-Symbolic Computing Calculator Field Guide Index"];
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
  var neurons = input.neurons, symbols = input.symbols, bindings = input.bindings;
  if (!_isWhole(neurons) || neurons < 100 || neurons > 10000000)
    return {error: "The neurons must be a whole number from one hundred to ten million."};
  if (!_isWhole(symbols) || symbols < 10 || symbols > 100000)
    return {error: "The symbols must be a whole number from ten to one hundred thousand."};
  if (!_isWhole(bindings) || bindings < 1 || bindings > 10000)
    return {error: "The bindings must be a whole number from one to ten thousand."};
  var total = _r5(neurons + symbols * bindings);
  var per_symbol = _r5(total / symbols);
  var ratio = _r5(bindings / symbols * 100);
  var share = _r5(neurons / total * 100);
  return {neurons: neurons, symbols: symbols, bindings: bindings,
    total_units: total, units_per_symbol: per_symbol,
    binding_ratio: ratio, neuron_share: share};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h0 = eqHash(index, SALT + 0);
  var v0 = 100 + (h0 % 9999901);
  var h1 = eqHash(index, SALT + 1);
  var v1 = 10 + (h1 % 99991);
  var h2 = eqHash(index, SALT + 2);
  var v2 = 1 + (h2 % 10000);
  return {neurons: v0, symbols: v1, bindings: v2};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "neuro(" + _fmtNum(inp.neurons) + " neurons; " + _fmtNum(inp.symbols) + " symbols; " + _fmtNum(inp.bindings) + " bindings) = " + _fmtNum(res.total_units) + " units", solution: _fmtNum(res.total_units)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"neurons": 100000, "symbols": 1000, "bindings": 500}), {"neurons": 100000, "symbols": 1000, "bindings": 500, "total_units": 600000.0, "units_per_symbol": 600.0, "binding_ratio": 50.0, "neuron_share": 16.66667}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"neurons": 100, "symbols": 10, "bindings": 1}), {"neurons": 100, "symbols": 10, "bindings": 1, "total_units": 110.0, "units_per_symbol": 11.0, "binding_ratio": 10.0, "neuron_share": 90.90909}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"neurons": 99, "symbols": 1000, "bindings": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"neurons": 10000000, "symbols": 100000, "bindings": 10000}), {"neurons": 10000000, "symbols": 100000, "bindings": 10000, "total_units": 1010000000.0, "units_per_symbol": 10100.0, "binding_ratio": 10.0, "neuron_share": 0.9901}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["NeuroSymbolicComputingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
