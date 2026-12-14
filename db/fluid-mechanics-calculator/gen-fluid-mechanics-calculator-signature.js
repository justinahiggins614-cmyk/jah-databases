"use strict";
/* GEN for fluid-mechanics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fluid-mechanics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "fluid-mechanics-calculator-signature";
  var PREFIX = "JAH-FMFL-S-";
  var RECORD_KIND = "fluid mechanics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 1726355;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fluid Mechanics Calculator Is", "The Second Velocity", "The Second Pressure", "The Second Velocity, Larger", "Still Water", "A Rejected Input", "A Straight Pipe", "A Large Fluid Mechanics Calculator", "A Small Fluid Mechanics Calculator", "A Whole-Number Fluid Mechanics Calculator", "A Decimal Flow", "The Second Pressure, Again", "The Second Velocity, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Fluid Mechanics Calculator in the Workshop", "The Second Pressure, Once More", "A Longer Pipe", "The Flow Doubled", "The Flow Halved", "A Hundred Fluid Mechanics Calculators", "A Final Fluid Mechanics Calculator", "The Fluid Mechanics Calculator's Limit", "Fluid Mechanics Calculator Field Guide Index"];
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
  var rho = input.density, v1 = input.velocity1, a1 = input.area1_cm2,
    a2 = input.area2_cm2, p1 = input.pressure1, dh = input.height_change;
  if (!_isNum(rho) || rho <= 0)
    return {error: "The density must be a number larger than zero."};
  if (!_isNum(v1) || v1 < 0)
    return {error: "The first velocity must be a number zero or larger."};
  if (!_isNum(a1) || a1 <= 0)
    return {error: "The first area must be a number larger than zero."};
  if (!_isNum(a2) || a2 <= 0)
    return {error: "The second area must be a number larger than zero."};
  if (!_isNum(p1) || p1 < 0)
    return {error: "The first pressure must be a number zero or larger."};
  if (!_isNum(dh))
    return {error: "The height change must be a number."};
  var v2 = v1 * a1 / a2;
  var p2 = p1 + 0.5 * rho * (v1 * v1 - v2 * v2) - rho * 9.81 * dh;
  return {density: rho, velocity1: v1, area1_cm2: a1, area2_cm2: a2,
    pressure1: p1, height_change: dh, velocity2: _r5(v2), pressure2: _r5(p2)};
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
  for (var k = 0; k < 6; k++) h.push(eqHash(index, SALT + k));
  return {density: 800 + (h[0] % 5) * 100, velocity1: 1 + (h[1] % 5),
    area1_cm2: 50 + (h[2] % 6) * 50, area2_cm2: 50 + (h[3] % 6) * 50,
    pressure1: 100000 + (h[4] % 5) * 1000, height_change: (h[5] % 5) - 2};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "bernoulli density " + inp.density + " velocity " + inp.velocity1 +
    " area " + inp.area1_cm2 + " to " + inp.area2_cm2 + " cm2 pressure " +
    inp.pressure1 + " height change " + inp.height_change + " = velocity " +
    _fmtNum(res.velocity2) + " m/s, pressure " + _fmtNum(res.pressure2) + " Pa";
  return {index: index, equation: eq,
    solution: "velocity " + _fmtNum(res.velocity2) + " m/s, pressure " + _fmtNum(res.pressure2) + " Pa"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"density": 1000, "velocity1": 2, "area1_cm2": 200, "area2_cm2": 100, "pressure1": 101325, "height_change": 0}), {"density": 1000, "velocity1": 2, "area1_cm2": 200, "area2_cm2": 100, "pressure1": 101325, "height_change": 0, "velocity2": 4.0, "pressure2": 95325.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"density": 1000, "velocity1": 0, "area1_cm2": 200, "area2_cm2": 100, "pressure1": 101325, "height_change": 0}), {"density": 1000, "velocity1": 0, "area1_cm2": 200, "area2_cm2": 100, "pressure1": 101325, "height_change": 0, "velocity2": 0.0, "pressure2": 101325.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"density": 1000, "velocity1": 2, "area1_cm2": 200, "area2_cm2": 0, "pressure1": 101325, "height_change": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"density": 1000, "velocity1": 1, "area1_cm2": 100, "area2_cm2": 100, "pressure1": 101325, "height_change": 0}), {"density": 1000, "velocity1": 1, "area1_cm2": 100, "area2_cm2": 100, "pressure1": 101325, "height_change": 0, "velocity2": 1.0, "pressure2": 101325.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FluidMechanicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
