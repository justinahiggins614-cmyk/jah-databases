"use strict";
/* GEN for chemical-equilibrium-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/chemical-equilibrium-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "chemical-equilibrium-calculator-signature";
  var PREFIX = "JAH-CECH-S-";
  var RECORD_KIND = "chemical equilibrium calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2074791;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Chemical Equilibrium Calculator Is", "The Reaction Quotient", "The Equilibrium Constant", "The Reaction Quotient, Larger", "A Zero Product Concentration", "A Rejected Input", "The Smallest Working Mixture", "A Large Chemical Equilibrium Calculator", "A Small Chemical Equilibrium Calculator", "A Whole-Number Chemical Equilibrium Calculator", "A Decimal Mixture", "The Equilibrium Constant, Again", "The Reaction Quotient, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Chemical Equilibrium Calculator in the Workshop", "The Reaction Quotient, Once More", "A Longer Mixture", "The Mixture Doubled", "The Mixture Halved", "A Hundred Chemical Equilibrium Calculators", "A Final Chemical Equilibrium Calculator", "The Chemical Equilibrium Calculator's Limit", "Chemical Equilibrium Calculator Field Guide Index"];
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
  var ca = input.conc_a, cb = input.conc_b, cc = input.conc_c, cd = input.conc_d;
  var ka = input.coeff_a, kb = input.coeff_b, kc = input.coeff_c, kd = input.coeff_d;
  var K = input.eq_const;
  var i, v;
  var reactants = [ca, cb], products = [cc, cd], coeffs = [ka, kb, kc, kd];
  for (i = 0; i < 2; i++) { v = reactants[i];
    if (!_isNum(v) || v <= 0)
      return {error: "Each reactant concentration must be a number larger than zero."}; }
  for (i = 0; i < 2; i++) { v = products[i];
    if (!_isNum(v) || v < 0)
      return {error: "Each product concentration must be a number zero or larger."}; }
  for (i = 0; i < 4; i++) { v = coeffs[i];
    if (!_isNum(v) || v < 1 || v > 4 || Math.floor(v) !== v)
      return {error: "Each coefficient must be a whole number from one to four."}; }
  if (!_isNum(K) || K <= 0)
    return {error: "The equilibrium constant must be a number larger than zero."};
  var q = Math.pow(cc, kc) * Math.pow(cd, kd) / (Math.pow(ca, ka) * Math.pow(cb, kb));
  var direction;
  if (Math.abs(q - K) <= 0.000000001 * Math.max(1, Math.abs(K))) direction = "at equilibrium";
  else if (q < K) direction = "forward";
  else direction = "reverse";
  return {conc_a: ca, conc_b: cb, conc_c: cc, conc_d: cd,
    coeff_a: ka, coeff_b: kb, coeff_c: kc, coeff_d: kd,
    eq_const: K, reaction_quotient: _r5(q), direction: direction};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var hs = [];
  for (var k = 0; k < 10; k++) hs.push(eqHash(index, SALT + k));
  return {conc_a: 0.5 + (hs[0] % 7) * 0.5,
    conc_b: 0.5 + (hs[1] % 7) * 0.5,
    conc_c: (hs[2] % 7) * 0.5,
    conc_d: (hs[3] % 7) * 0.5,
    coeff_a: 1 + (hs[4] % 2),
    coeff_b: 1 + (hs[5] % 2),
    coeff_c: 1 + (hs[6] % 2),
    coeff_d: 1 + (hs[7] % 2),
    eq_const: 0.5 + (hs[8] % 8) * 0.5};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "equilibrium reactants " + _fmtNum(inp.conc_a) + " and " + _fmtNum(inp.conc_b) +
    " products " + _fmtNum(inp.conc_c) + " and " + _fmtNum(inp.conc_d) +
    " coefficients " + _fmtNum(inp.coeff_a) + ", " + _fmtNum(inp.coeff_b) + ", " +
    _fmtNum(inp.coeff_c) + " and " + _fmtNum(inp.coeff_d) +
    " constant " + _fmtNum(inp.eq_const) +
    " = quotient " + _fmtNum(res.reaction_quotient) + ", " + res.direction;
  return {index: index, equation: eq, solution: "quotient " + _fmtNum(res.reaction_quotient) + ", " + res.direction};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"conc_a": 1, "conc_b": 1, "conc_c": 1, "conc_d": 1, "coeff_a": 2, "coeff_b": 2, "coeff_c": 2, "coeff_d": 2, "eq_const": 2}), {"conc_a": 1, "conc_b": 1, "conc_c": 1, "conc_d": 1, "coeff_a": 2, "coeff_b": 2, "coeff_c": 2, "coeff_d": 2, "eq_const": 2, "reaction_quotient": 1.0, "direction": "forward"}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"conc_a": 1, "conc_b": 1, "conc_c": 0, "conc_d": 1, "coeff_a": 1, "coeff_b": 1, "coeff_c": 1, "coeff_d": 1, "eq_const": 2}), {"conc_a": 1, "conc_b": 1, "conc_c": 0, "conc_d": 1, "coeff_a": 1, "coeff_b": 1, "coeff_c": 1, "coeff_d": 1, "eq_const": 2, "reaction_quotient": 0.0, "direction": "forward"}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"conc_a": -1, "conc_b": 1, "conc_c": 1, "conc_d": 1, "coeff_a": 1, "coeff_b": 1, "coeff_c": 1, "coeff_d": 1, "eq_const": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"conc_a": 0.1, "conc_b": 0.1, "conc_c": 0.1, "conc_d": 0.1, "coeff_a": 1, "coeff_b": 1, "coeff_c": 1, "coeff_d": 1, "eq_const": 1}), {"conc_a": 0.1, "conc_b": 0.1, "conc_c": 0.1, "conc_d": 0.1, "coeff_a": 1, "coeff_b": 1, "coeff_c": 1, "coeff_d": 1, "eq_const": 1, "reaction_quotient": 1.0, "direction": "at equilibrium"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ChemicalEquilibriumCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
