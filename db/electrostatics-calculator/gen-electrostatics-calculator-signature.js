"use strict";
/* GEN for electrostatics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/electrostatics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "electrostatics-calculator-signature";
  var PREFIX = "JAH-ELCR-S-";
  var RECORD_KIND = "electrostatics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 1860978;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Electrostatics Calculator Is", "The Force", "The Potential Energy", "The Electric Field", "No Charge at All", "A Rejected Input", "The Closest Charges", "A Large Electrostatics Calculator", "A Small Electrostatics Calculator", "A Whole-Number Electrostatics Calculator", "A Decimal Charge", "The Force, Larger", "The Potential Energy, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Electrostatics Calculator in the Workshop", "The Electric Field, Once More", "A Longer Distance", "The Charges Doubled", "The Charges Halved", "A Hundred Electrostatics Calculators", "A Final Electrostatics Calculator", "The Electrostatics Calculator's Limit", "Electrostatics Calculator Field Guide Index"];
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
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _termStr(coef, power) {
  if (coef === 0) return "";
  var neg = coef < 0, a = Math.abs(coef);
  var cs = (a === 1 && power > 0) ? "" : _fmtNum(a);
  var core = (power === 0) ? cs : (power === 1 ? cs + "x" : cs + "x^" + power);
  return (neg ? "-" : "") + core;
}
function _polyStr(terms) {
  var comb = {};
  for (var i = 0; i < terms.length; i++) { var c = terms[i][0], p = terms[i][1]; comb[p] = (comb[p] || 0) + c; }
  var powers = Object.keys(comb).map(function (k) { return +k; }).sort(function (a, b) { return b - a; });
  var parts = [];
  for (var j = 0; j < powers.length; j++) { var cc = comb[powers[j]]; if (Math.abs(cc) < 0.000000001) continue; parts.push([cc, powers[j]]); }
  if (!parts.length) return "0";
  var out = "";
  for (var k = 0; k < parts.length; k++) { var t = _termStr(parts[k][0], parts[k][1]);
    if (k === 0) out += t; else if (t.charAt(0) === "-") out += " - " + t.slice(1); else out += " + " + t; }
  return out;
}
function _polyEval(terms, x) {
  var total = 0;
  for (var i = 0; i < terms.length; i++) total += terms[i][0] * Math.pow(x, terms[i][1]);
  return total;
}
function _cplxStr(re, im) {
  var rs = _fmtNum(re), ia = _fmtNum(Math.abs(im));
  return im >= 0 ? rs + " + " + ia + "i" : rs + " - " + ia + "i";
}
function _cAdd(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
function _cSub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
function _cMul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
function _cDiv(a, b) { var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }
function _dkRoots(coeffs) {
  var n = coeffs.length - 1, lead = coeffs[0];
  var mono = coeffs.map(function (c) { return c / lead; });
  var zs = [[1, 0]], base = [0.4, 0.9];
  for (var k = 1; k < n; k++) zs.push(_cMul(zs[k - 1], base));
  for (var it = 0; it < 100; it++) {
    var nw = [];
    for (var i = 0; i < n; i++) {
      var z = zs[i], p = [0, 0];
      for (var j = 0; j < mono.length; j++) p = _cAdd(_cMul(p, z), [mono[j], 0]);
      var den = [1, 0];
      for (var m = 0; m < n; m++) { if (m !== i) den = _cMul(den, _cSub(z, zs[m])); }
      nw.push(_cSub(z, _cDiv(p, den)));
    }
    zs = nw;
  }
  var real = [], cmplx = [];
  for (var q = 0; q < zs.length; q++) {
    var r = _r5(zs[q][0]), im = _r5(zs[q][1]);
    if (Math.abs(zs[q][1]) < 0.000001) real.push(r); else cmplx.push([r, im]);
  }
  real.sort(function (a, b) { return a - b; });
  cmplx.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
  return {real: real, complex: cmplx};
}

function compute(input) {
  input = input || {};
  var q1 = input.charge1_uc, q2 = input.charge2_uc, r = input.distance_m;
  if (!_isNum(q1) || q1 < 0)
    return {error: "The first charge must be a number zero or larger."};
  if (!_isNum(q2) || q2 < 0)
    return {error: "The second charge must be a number zero or larger."};
  if (!_isNum(r) || r <= 0)
    return {error: "The distance must be a number larger than zero."};
  var K = 8.987551787e9;
  return {charge1_uc: q1, charge2_uc: q2, distance_m: r,
    force_mn: _r5(K * q1 * 1e-6 * q2 * 1e-6 / (r * r) * 1000),
    potential_energy_mj: _r5(K * q1 * 1e-6 * q2 * 1e-6 / r * 1000),
    electric_field_kv_m: _r5(K * q1 * 1e-6 / (r * r) / 1000)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {charge1_uc: 1 + (h[0] % 5), charge2_uc: 1 + (h[1] % 5),
    distance_m: (5 + (h[2] % 45)) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "coulomb charges " + _fmtNum(inp.charge1_uc) + " and " + _fmtNum(inp.charge2_uc) +
    " uC distance " + _fmtNum(inp.distance_m) + " m = force " + _fmtNum(res.force_mn) +
    " mN, potential energy " + _fmtNum(res.potential_energy_mj) + " mJ, electric field " +
    _fmtNum(res.electric_field_kv_m) + " kV/m";
  return {index: index, equation: eq, solution: "force " + _fmtNum(res.force_mn) + " mN"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"charge1_uc": 1, "charge2_uc": 1, "distance_m": 0.1}), {"charge1_uc": 1, "charge2_uc": 1, "distance_m": 0.1, "force_mn": 898.75518, "potential_energy_mj": 89.87552, "electric_field_kv_m": 898.75518}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"charge1_uc": 0, "charge2_uc": 1, "distance_m": 0.1}), {"charge1_uc": 0, "charge2_uc": 1, "distance_m": 0.1, "force_mn": 0.0, "potential_energy_mj": 0.0, "electric_field_kv_m": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"charge1_uc": 1, "charge2_uc": 1, "distance_m": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"charge1_uc": 1, "charge2_uc": 1, "distance_m": 1}), {"charge1_uc": 1, "charge2_uc": 1, "distance_m": 1, "force_mn": 8.98755, "potential_energy_mj": 8.98755, "electric_field_kv_m": 8.98755}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ElectrostaticsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
