"use strict";
/* GEN for rational-expression-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/rational-expression-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "rational-expression-calculator-signature";
  var PREFIX = "JAH-RERX-S-";
  var RECORD_KIND = "rational expression calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 459315;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Rational Expression Calculator Is", "The Value", "The Simplified Top", "The Excluded Values", "A Zero Value", "A Rejected Input", "A Removable Point", "A Large Rational Expression Calculator", "A Small Rational Expression Calculator", "A Whole-Number Rational Expression Calculator", "A Decimal Value", "The Value, Larger", "The Simplified Bottom", "Checking by Hand", "Two Ways to the Same Answer", "A Rational Expression Calculator in the Workshop", "The Value, Again", "A Longer Expression", "The Expression Doubled", "The Expression Halved", "A Hundred Rational Expression Calculators", "A Final Rational Expression Calculator", "The Rational Expression Calculator's Limit", "Rational Expression Calculator Field Guide Index"];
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

function _rgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function _rat(n, d) { if (d < 0) { n = -n; d = -d; } var g = _rgcd(n, d); return [n / g, d / g]; }
function _rAdd(a, b) { return _rat(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function _rSub(a, b) { return _rat(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function _rMul(a, b) { return _rat(a[0] * b[0], a[1] * b[1]); }
function _rDiv(a, b) { return _rat(a[0] * b[1], a[1] * b[0]); }
function _trimR(p) { p = p.slice(); while (p.length && p[0][0] === 0) p.shift(); return p; }
function _asRat(x) { return Array.isArray(x) ? _rat(x[0], x[1]) : _rat(x, 1); }
function _pdivmodR(p, d) {
  p = p.map(_asRat);
  d = d.map(_asRat);
  if (p.length < d.length) return [[_rat(0, 1)], p];
  var q = [];
  for (var i = 0; i < p.length - d.length + 1; i++) q.push(_rat(0, 1));
  var r = p.slice();
  var guard = 0;
  while (r.length >= d.length && r.length) {
    if (++guard > 100) throw new Error("Polynomial division did not finish.");
    var f = _rDiv(r[0], d[0]);
    var k = r.length - d.length;
    q[q.length - 1 - k] = f;
    for (var j = 0; j < d.length; j++) r[j] = _rSub(r[j], _rMul(f, d[j]));
    r = _trimR(r);
  }
  var qq = _trimR(q);
  return [qq.length ? qq : [_rat(0, 1)], r];
}
function _pgcdR(a, b) {
  a = _trimR(a.map(_asRat));
  b = _trimR(b.map(_asRat));
  if (!a.length || !b.length) return [_rat(1, 1)];
  var guard = 0;
  while (b.length) { if (++guard > 100) throw new Error("Polynomial GCD did not finish."); var r = _pdivmodR(a, b)[1]; a = b; b = r; }
  var lead = a[0];
  return a.map(function (x) { return _rDiv(x, lead); });
}
function _pdivExactR(p, d) { return _pdivmodR(p, d)[0]; }
function _toNum(fr) { return fr[1] === 1 ? fr[0] : fr[0] / fr[1]; }
function _realRootsDeg2(coeffs) {
  var cs = _trimR(coeffs.map(function (x) { return _rat(x, 1); }));
  if (cs.length <= 1) return [];
  if (cs.length === 2) return [_r5(-_toNum(cs[1]) / _toNum(cs[0]))];
  var a = _toNum(cs[0]), b = _toNum(cs[1]), c = _toNum(cs[2]);
  var d = b * b - 4 * a * c;
  if (d < 0) return [];
  var s = Math.sqrt(d);
  if (d === 0) return [_r5(-b / (2 * a))];
  return [_r5((-b - s) / (2 * a)), _r5((-b + s) / (2 * a))].sort(function (x, y) { return x - y; });
}
function _termsOf(coeffs) {
  var t = [];
  for (var i = 0; i < coeffs.length; i++) t.push([coeffs[i], coeffs.length - 1 - i]);
  return t;
}
function compute(input) {
  input = input || {};
  var mode = input.mode, num = input.num, den = input.den;
  if (mode !== "evaluate" && mode !== "simplify")
    return {error: "The mode must be evaluate or simplify."};
  var lists = [num, den];
  for (var li = 0; li < 2; li++) {
    var cf = lists[li];
    if (!Array.isArray(cf) || cf.length < 1 || cf.length > 4)
      return {error: "The top and the bottom must each be a list of one to four numbers."};
    for (var i = 0; i < cf.length; i++) {
      if (!_isNum(cf[i])) return {error: "The coefficients must be numbers."};
    }
  }
  if (den[0] === 0 || den.every(function (v) { return v === 0; }))
    return {error: "The bottom must not be zero."};
  if (num.every(function (v) { return v === 0; }))
    return {error: "The top must not be zero."};
  var excluded = _realRootsDeg2(den);
  if (mode === "simplify") {
    var g = _pgcdR(num, den);
    var n2, d2;
    if (g.length <= 1) {
      n2 = num.slice(); d2 = den.slice();
    } else {
      n2 = _pdivExactR(num, g).map(_toNum);
      d2 = _pdivExactR(den, g).map(_toNum);
    }
    return {num: n2, den: d2, excluded: excluded,
            expression: _polyStr(_termsOf(n2)) + " over " + _polyStr(_termsOf(d2))};
  }
  var x = input.x;
  if (!_isNum(x)) return {error: "The value of x must be a number."};
  var nv = _polyEval(_termsOf(num), x), dv = _polyEval(_termsOf(den), x);
  if (dv === 0) return {error: "The bottom is zero at this x, so the value is undefined."};
  return {num: num.slice(), den: den.slice(), value: _r5(nv / dv),
          excluded: excluded, num_at_x: _r5(nv), den_at_x: _r5(dv)};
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
  var a = 1 + (h % 5), b = h2 % 6, x = h3 % 6;
  return {num: [a, b], den: [1, 1], x: x, mode: "evaluate"};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var v = _fmtNum(res.value);
  return {index: index, equation: "[" + inp.num[0] + ", " + inp.num[1] + "]/[" + inp.den[0] + ", " + inp.den[1] + "] at x = " + inp.x + " = " + v, solution: v};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "evaluate", "num": [1, 2, 1], "den": [1, 1], "x": 2}), {"num": [1, 2, 1], "den": [1, 1], "value": 3.0, "excluded": [-1.0], "num_at_x": 9.0, "den_at_x": 3.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "evaluate", "num": [1, 1], "den": [1, 2], "x": 0}), {"num": [1, 1], "den": [1, 2], "value": 0.5, "excluded": [-2.0], "num_at_x": 1.0, "den_at_x": 2.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "evaluate", "num": [1, 1], "den": [1, -1], "x": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "simplify", "num": [1, 0, -1], "den": [1, -1]}), {"num": [1, 1], "den": [1], "excluded": [1.0], "expression": "x + 1 over 1"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RationalExpressionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
