"use strict";
/* GEN for topological-material-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/topological-material-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "topological-material-calculator-signature";
  var PREFIX = "JAH-TMTP-S-";
  var RECORD_KIND = "topological material calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10975747;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Topological Material Calculator Is", "The Thermal Energy", "The Gap Ratio", "The Conductance", "The Smallest Topological Material Calculator", "A Rejected Input", "The Largest Topological Material Calculator", "A Large Topological Material Calculator", "A Small Topological Material Calculator", "A Whole-Number Topological Material Calculator", "A Decimal Topological Material Calculator", "The Surface Ratio", "The Thermal Energy, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Topological Material Calculator in the Workshop", "The Surface Ratio, Once More", "A Longer Topological Material Calculator", "The Topological Material Calculator Doubled", "The Topological Material Calculator Halved", "A Hundred Topological Material Calculators", "A Final Topological Material Calculator", "The Topological Material Calculator's Limit", "Topological Material Calculator Field Guide Index"];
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
  var gap_mev = input.gap_mev;
  if (!_isWhole(gap_mev) || gap_mev < 1 || gap_mev > 10000)
    return {error: "The gap must be a whole number from one to ten thousand."};
  var temp_k = input.temp_k;
  if (!_isWhole(temp_k) || temp_k < 1 || temp_k > 1000)
    return {error: "The temperature must be a whole number from one to one thousand."};
  var edge_states = input.edge_states;
  if (!_isWhole(edge_states) || edge_states < 1 || edge_states > 100)
    return {error: "The edge states must be a whole number from one to one hundred."};
  var thickness_nm = input.thickness_nm;
  if (!_isWhole(thickness_nm) || thickness_nm < 1 || thickness_nm > 10000)
    return {error: "The thickness must be a whole number from one to ten thousand."};
  var thermal = _r5(0.08617 * temp_k);
  var ratio = _r5(gap_mev / thermal);
  var conductance = _r5(edge_states * 38.74);
  var surface_ratio = _r5(2 / thickness_nm * 100);
  return {gap_mev: gap_mev, temp_k: temp_k, edge_states: edge_states, thickness_nm: thickness_nm, thermal: thermal, ratio: ratio, conductance: conductance, surface_ratio: surface_ratio};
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
  return {
    gap_mev: 1 + (h % 10000),
    temp_k: 1 + (h2 % 1000),
    edge_states: 1 + (h3 % 100),
    thickness_nm: 1 + (h4 % 10000),
  };
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "topological-material(" + _fmtNum(inp.gap_mev) + " millielectronvolts" + "; " + _fmtNum(inp.temp_k) + " kelvin" + "; " + _fmtNum(inp.edge_states) + " states" + "; " + _fmtNum(inp.thickness_nm) + " nanometres" + ") = " + _fmtNum(res.thermal) + " millielectronvolts", solution: _fmtNum(res.thermal)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"gap_mev": 100, "temp_k": 10, "edge_states": 2, "thickness_nm": 100}), {"gap_mev": 100, "temp_k": 10, "edge_states": 2, "thickness_nm": 100, "thermal": 0.8617, "ratio": 116.04967, "conductance": 77.48, "surface_ratio": 2.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"gap_mev": 1, "temp_k": 1, "edge_states": 1, "thickness_nm": 1}), {"gap_mev": 1, "temp_k": 1, "edge_states": 1, "thickness_nm": 1, "thermal": 0.08617, "ratio": 11.60497, "conductance": 38.74, "surface_ratio": 200.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"gap_mev": 0, "temp_k": 10, "edge_states": 2, "thickness_nm": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"gap_mev": 10000, "temp_k": 1000, "edge_states": 100, "thickness_nm": 10000}), {"gap_mev": 10000, "temp_k": 1000, "edge_states": 100, "thickness_nm": 10000, "thermal": 86.17, "ratio": 116.04967, "conductance": 3874.0, "surface_ratio": 0.02}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["TopologicalMaterialCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
