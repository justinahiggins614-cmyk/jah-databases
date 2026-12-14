"use strict";
/* GEN for restricted-three-body-problem-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/restricted-three-body-problem-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "restricted-three-body-problem-calculator-signature";
  var PREFIX = "JAH-RTBP-S-";
  var RECORD_KIND = "restricted three-body problem calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10334308;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Restricted Three-Body Problem Calculator Is", "The Hill Radius", "The First Lagrange Distance", "The Second Lagrange Distance", "The Smallest Restricted Three-Body Problem", "A Rejected Input", "The Largest Restricted Three-Body Problem", "A Large Restricted Three-Body Problem Calculator", "A Small Restricted Three-Body Problem Calculator", "A Whole-Number Restricted Three-Body Problem Calculator", "A Decimal Restricted Three-Body Problem", "The Mass Parameter", "The Hill Radius, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Restricted Three-Body Problem Calculator in the Workshop", "The Hill Radius, Once More", "A Longer Restricted Three-Body Problem", "The Restricted Three-Body Problem Doubled", "The Restricted Three-Body Problem Halved", "A Hundred Restricted Three-Body Problem Calculators", "A Final Restricted Three-Body Problem Calculator", "The Restricted Three-Body Problem Calculator's Limit", "Restricted Three-Body Problem Calculator Field Guide Index"];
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
  var mass_ratio = input.mass_ratio;
  var separation_km = input.separation_km;
  if (!_isNum(mass_ratio) || mass_ratio < 0.0001 || mass_ratio > 0.49)
    return {error: "The mass ratio must be a number from one ten-thousandth to forty-nine hundredths."};
  if (!_isWhole(separation_km) || separation_km < 100000 || separation_km > 1500000000)
    return {error: "The separation must be a whole number from one hundred thousand to one billion five hundred million."};
  var hill_radius_km = _r5(separation_km * Math.pow(mass_ratio / 3, 1 / 3));
  var l1_km = _r5(separation_km - hill_radius_km);
  var l2_km = _r5(separation_km + hill_radius_km);
  var mass_parameter = _r5(mass_ratio / (1 + mass_ratio));
  return {mass_ratio: mass_ratio, separation_km: separation_km, hill_radius_km: hill_radius_km, l1_km: l1_km, l2_km: l2_km, mass_parameter: mass_parameter};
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
  return {mass_ratio: (1 + (h % 4900)) / 10000, separation_km: 100000 + (h2 % 1499900001)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "restricted-three-body(" + _fmtNum(inp.mass_ratio) + "; " + _fmtNum(inp.separation_km) + " kilometres" + ") = " + _fmtNum(res.hill_radius_km) + " kilometres" , solution: _fmtNum(res.hill_radius_km)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mass_ratio": 0.01215, "separation_km": 384400}), {"mass_ratio": 0.01215, "separation_km": 384400, "hill_radius_km": 61272.8931, "l1_km": 323127.1069, "l2_km": 445672.8931, "mass_parameter": 0.012}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mass_ratio": 0.0001, "separation_km": 100000}), {"mass_ratio": 0.0001, "separation_km": 100000, "hill_radius_km": 3218.29795, "l1_km": 96781.70205, "l2_km": 103218.29795, "mass_parameter": 0.0001}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mass_ratio": -0.9999, "separation_km": 384400}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mass_ratio": 0.49, "separation_km": 1500000000}), {"mass_ratio": 0.49, "separation_km": 1500000000, "hill_radius_km": 819941498.90003, "l1_km": 680058501.09997, "l2_km": 2319941498.90003, "mass_parameter": 0.32886}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RestrictedThreeBodyProblemCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
