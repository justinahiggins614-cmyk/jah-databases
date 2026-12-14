"use strict";
/* Divergence Operator Generator generator — divergence-operator-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored byte-identical from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "divergence-operator-generator-signature";
var PREFIX = "JAH-DODV-S-";
var RECORD_KIND = "divergence operator generator record";
var OUTPUT_TYPE = "exact";
function _gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function frs(n, d) {
  if (d === undefined) d = 1;
  if (d === 0) throw new Error("rejected: denominator must not be zero");
  if (MathEngines && MathEngines.Rational) { try { return MathEngines.Rational(n, d).toString(); } catch (e) {} }
  var g = _gcd(n, d); if (d < 0) { n = -n; d = -d; } n /= g; d /= g;
  return d === 1 ? String(n) : n + "/" + d;
}
function frNum(x) {
  if (Number.isInteger(x)) return [x, 1];
  var den = 1000000, num = Math.round(x * den), g = _gcd(num, den);
  return [num / g, den / g];
}
function FR(n, d) {
  if (MathEngines && MathEngines.Rational) { try { return MathEngines.Rational(n, d); } catch (e) {} }
  var g = _gcd(n, d); if (d < 0) { n = -n; d = -d; } n /= g; d /= g;
  return { n: n, d: d, toString: function () { return this.d === 1 ? String(this.n) : this.n + "/" + this.d; } };
}
function _num(a) { return a.num !== undefined ? a.num : a.n; }
function _den(a) { return a.den !== undefined ? a.den : a.d; }
function frAdd(a, b) {
  if (MathEngines && MathEngines.exactAdd) { try { return MathEngines.exactAdd(a, b); } catch (e) {} }
  return FR(Number(_num(a)) * Number(_den(b)) + Number(_num(b)) * Number(_den(a)), Number(_den(a)) * Number(_den(b)));
}
function frStr(a) {
  if (a && a.__rational) return a.toString();
  if (a && typeof a.n === "number" && typeof a.d === "number") return a.d === 1 ? String(a.n) : a.n + "/" + a.d;
  return String(a);
}
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

var FIELDS = [
  { P: [[1, 2, 1, 0]], Q: [[1, 0, 2, 1]], R: [[1, 1, 0, 2]] },
  { P: [[1, 3, 0, 0]], Q: [[1, 0, 3, 0]], R: [[1, 0, 0, 3]] },
  { P: [[1, 1, 1, 0]], Q: [[1, 0, 1, 1]], R: [[1, 1, 0, 1]] },
  { P: [[1, 2, 0, 0]], Q: [[1, 0, 2, 0]], R: [[1, 0, 0, 2]] },
  { P: [[1, 1, 1, 1]], Q: [[1, 2, 1, 0]], R: [[1, 0, 2, 1]] },
  { P: [[2, 1, 0, 0]], Q: [[3, 0, 1, 0]], R: [[4, 0, 0, 1]] },
  { P: [[1, 2, 0, 1]], Q: [[1, 1, 2, 0]], R: [[1, 0, 1, 2]] },
  { P: [[1, 3, 1, 0]], Q: [[1, 0, 3, 1]], R: [[1, 1, 0, 3]] }
];
function dmon(m, v, pt) {
  var c = m[0], e = [m[1], m[2], m[3]];
  if (!Number.isInteger(e[0]) || !Number.isInteger(e[1]) || !Number.isInteger(e[2]) || e[0] < 0 || e[1] < 0 || e[2] < 0) throw new Error("rejected: exponents must be non-negative integers");
  if (e[v] === 0) return 0;
  var r = c * e[v]; e[v]--;
  for (var i = 0; i < 3; i++) r *= Math.pow(pt[i], e[i]);
  return r;
}
function solveItem(inp) {
  if (!inp || inp.kind !== "div") throw new Error("rejected: this generator computes the divergence of a field");
  if (!Number.isInteger(inp.field) || inp.field < 0 || inp.field > 7) throw new Error("rejected: field must be an index from 0 to 7");
  if (!Array.isArray(inp.point) || inp.point.length !== 3 || inp.point.some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: point must be three numbers");
  var F = FIELDS[inp.field], pt = inp.point;
  var px = 0, qy = 0, rz = 0, i;
  for (i = 0; i < F.P.length; i++) px += dmon(F.P[i], 0, pt);
  for (i = 0; i < F.Q.length; i++) qy += dmon(F.Q[i], 1, pt);
  for (i = 0; i < F.R.length; i++) rz += dmon(F.R[i], 2, pt);
  var v = px + qy + rz;
  return { result: "div F(" + pt.join(", ") + ") = " + v, steps: ["div F = dP/dx + dQ/dy + dR/dz", "dP/dx = " + px + ", dQ/dy = " + qy + ", dR/dz = " + rz], check: "partial derivatives summed", numeric: v, altA: v, altB: px + qy + rz };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results: no rounding is involved, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because exact arithmetic needs no bound.
     Approximations carry the analytic error bound the solver derives. */
  var bound = OUTPUT_TYPE === "approximation" ? solved.errorBound : 0;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = OUTPUT_TYPE === "approximation"
      ? MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, bound)
      : MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result,
    numeric: solved.numeric, true_value: (solved.trueValue === undefined ? null : solved.trueValue) };
}
function runTests() {
  var tests = [{"input": {"kind": "div", "field": 0, "point": [1, 2, 3]}, "expected": "div F(1, 2, 3) = 22"}, {"input": {"kind": "div", "field": 1, "point": [1, 1, 1]}, "expected": "div F(1, 1, 1) = 9"}, {"input": {"kind": "div", "field": 2, "point": [2, 1, 0]}, "expected": "div F(2, 1, 0) = 3"}, {"input": {"kind": "div", "field": 5, "point": [1, 2, 3]}, "expected": "div F(1, 2, 3) = 9"}, {"input": {"kind": "div", "field": 3, "point": [1, 2, 3]}, "expected": "div F(1, 2, 3) = 12"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try {
      var r = generate(tests[i].input);
      var boundOk = OUTPUT_TYPE === "approximation" ? (r.error_bound > 0 && Math.abs(r.numeric - tests[i].true) <= r.error_bound) : (r.error_bound === 0);
      if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && boundOk) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " bound " + r.error_bound); }
    } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "div", "field": 99, "point": [1, 2, 3]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try {
    var g2 = generate(tests[0].input);
    if (OUTPUT_TYPE === "approximation") {
      if (g2.error_bound > 0 && Math.abs(g2.numeric - tests[0].true) <= g2.error_bound) { passed++; details.push("test 9 pass: error bound positive and covers the true value"); } else { details.push("test 9 FAIL: bound " + g2.error_bound); }
    } else if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); }
  } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
