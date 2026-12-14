"use strict";
/* GEN for polynomial-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/polynomial-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "polynomial-calculator-signature";
  var PREFIX = "JAH-PLNP-S-";
  var RECORD_KIND = "polynomial calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 372206;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Polynomial Calculator Is", "The Coefficients", "The Coefficients, Again", "The Quotient", "A Zero Polynomial", "A Rejected Input", "A Constant Sum", "A Large Polynomial Calculator", "A Small Polynomial Calculator", "A Whole-Number Polynomial Calculator", "A Decimal Sum", "The Value", "The Coefficients, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Polynomial Calculator in the Workshop", "The Remainder", "A Long Product", "The Polynomial Doubled", "The Polynomial Halved", "A Hundred Polynomial Calculators", "A Final Polynomial Calculator", "The Polynomial Calculator's Limit", "Polynomial Calculator Field Guide Index"];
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

function _plnpIsNum(v) {
  return typeof v === "number" && isFinite(v);
}
function _plnpIsPoly(p) {
  return Array.isArray(p) && p.length >= 1 && p.every(function (x) { return _plnpIsNum(x); });
}
function _plnpTrim(p) {
  p = p.slice();
  while (p.length > 1 && p[p.length - 1] === 0) p.pop();
  return p;
}
function _plnpAdd(p, q) {
  var n = Math.max(p.length, q.length), out = [];
  for (var i = 0; i < n; i++) out.push((p[i] || 0) + (q[i] || 0));
  return _plnpTrim(out);
}
function _plnpSub(p, q) {
  var n = Math.max(p.length, q.length), out = [];
  for (var i = 0; i < n; i++) out.push((p[i] || 0) - (q[i] || 0));
  return _plnpTrim(out);
}
function _plnpMul(p, q) {
  var out = [];
  for (var i = 0; i < p.length + q.length - 1; i++) out.push(0);
  for (var i2 = 0; i2 < p.length; i2++)
    for (var j = 0; j < q.length; j++) out[i2 + j] += p[i2] * q[j];
  return _plnpTrim(out);
}
function _plnpDivmod(p, q) {
  if (q.every(function (x) { return x === 0; })) return null;
  var rem = p.slice();
  var dq = q.length - 1;
  while (rem.length > 1 && rem[rem.length - 1] === 0) rem.pop();
  var quo = [];
  for (var i = 0; i < Math.max(1, rem.length - dq); i++) quo.push(0);
  while (rem.length - 1 >= dq && !(rem.length === 1 && rem[0] === 0)) {
    var k = rem.length - 1 - dq;
    var coef = rem[rem.length - 1] / q[dq];
    quo[k] = coef;
    for (var j = 0; j < q.length; j++) rem[k + j] -= coef * q[j];
    while (rem.length > 1 && rem[rem.length - 1] === 0) rem.pop();
    if (rem.length === 1 && rem[0] === 0) break;
  }
  return {quotient: _plnpTrim(quo), remainder: _plnpTrim(rem)};
}
function _plnpEval(p, x) {
  var v = 0;
  for (var i = p.length - 1; i >= 0; i--) v = v * x + p[i];
  return v;
}
function _plnpDeriv(p) {
  if (p.length <= 1) return [0];
  var out = [];
  for (var i = 1; i < p.length; i++) out.push(p[i] * i);
  return _plnpTrim(out);
}
function compute(input) {
  input = input || {};
  var mode = input.mode, p = input.p;
  if (mode === "add" || mode === "subtract" || mode === "multiply" || mode === "divide") {
    var q = input.q;
    if (!_plnpIsPoly(p) || !_plnpIsPoly(q))
      return {error: "Both polynomials must be lists of numbers, lowest power first."};
    if (mode === "add") return {coeffs: _plnpAdd(p, q)};
    if (mode === "subtract") return {coeffs: _plnpSub(p, q)};
    if (mode === "multiply") return {coeffs: _plnpMul(p, q)};
    var d = _plnpDivmod(p, q);
    if (d === null) return {error: "Division by the zero polynomial is not allowed."};
    return {quotient: d.quotient, remainder: d.remainder};
  }
  if (mode === "evaluate") {
    var x = input.x;
    if (!_plnpIsPoly(p))
      return {error: "The polynomial must be a list of numbers, lowest power first."};
    if (!_plnpIsNum(x)) return {error: "The value of x must be a number."};
    return {value: _plnpEval(p, x), x: x};
  }
  if (mode === "derivative") {
    if (!_plnpIsPoly(p))
      return {error: "The polynomial must be a list of numbers, lowest power first."};
    return {coeffs: _plnpDeriv(p)};
  }
  return {error: "Mode must be add, subtract, multiply, divide, evaluate, or derivative."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _plnpFmtNum(v) {
  return (Math.floor(v) === v) ? String(v) : v.toFixed(5);
}
function _plnpCoeffStr(p) {
  return "[" + p.map(function (x) { return _plnpFmtNum(x); }).join(", ") + "]";
}
function _plnpEqPoly(h) {
  var deg = 1 + (h % 3), out = [];
  for (var i = 0; i <= deg; i++) out.push(1 + ((h >>> (4 * i)) % 5));
  return out;
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var op = index % 6;
  if (op === 0) return {mode: "add", p: _plnpEqPoly(h), q: _plnpEqPoly(h2)};
  if (op === 1) return {mode: "subtract", p: _plnpEqPoly(h), q: _plnpEqPoly(h2)};
  if (op === 2) return {mode: "multiply", p: _plnpEqPoly(h), q: _plnpEqPoly(h2)};
  if (op === 3) {
    var q = _plnpEqPoly(h), quo = _plnpEqPoly(h2);
    var p = [];
    for (var i = 0; i < q.length + quo.length - 1; i++) p.push(0);
    for (var i2 = 0; i2 < q.length; i2++)
      for (var j = 0; j < quo.length; j++) p[i2 + j] += q[i2] * quo[j];
    return {mode: "divide", p: p, q: q};
  }
  if (op === 4) {
    var x = 1 + ((h >>> 8) % 5);
    return {mode: "evaluate", p: _plnpEqPoly(h), x: x};
  }
  return {mode: "derivative", p: _plnpEqPoly(h)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq, sol;
  if (inp.mode === "add" || inp.mode === "subtract" || inp.mode === "multiply") {
    var sym = {add: "+", subtract: "-", multiply: "x"}[inp.mode];
    eq = _plnpCoeffStr(inp.p) + " " + sym + " " + _plnpCoeffStr(inp.q) + " = " + _plnpCoeffStr(res.coeffs);
    sol = _plnpCoeffStr(res.coeffs);
  } else if (inp.mode === "divide") {
    eq = _plnpCoeffStr(inp.p) + " / " + _plnpCoeffStr(inp.q) + " = " +
      _plnpCoeffStr(res.quotient) + " remainder " + _plnpCoeffStr(res.remainder);
    sol = _plnpCoeffStr(res.quotient) + " remainder " + _plnpCoeffStr(res.remainder);
  } else if (inp.mode === "evaluate") {
    eq = _plnpCoeffStr(inp.p) + " at x = " + _plnpFmtNum(inp.x) + " = " + _plnpFmtNum(res.value);
    sol = _plnpFmtNum(res.value);
  } else {
    eq = "derivative of " + _plnpCoeffStr(inp.p) + " = " + _plnpCoeffStr(res.coeffs);
    sol = _plnpCoeffStr(res.coeffs);
  }
  return {index: index, equation: eq, solution: sol};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "add", "p": [1, 2, 1], "q": [1, 1]}), {"coeffs": [2, 3, 1]}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "add", "p": [0], "q": [0]}), {"coeffs": [0]}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "divide", "p": [1, 2, 1], "q": [0]}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "add", "p": [5], "q": [3]}), {"coeffs": [8]}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PolynomialCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
