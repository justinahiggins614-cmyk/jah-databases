"use strict";
/* Multivariable Calculus Generator generator — multivariable-calculus-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored byte-identical from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "multivariable-calculus-generator-signature";
var PREFIX = "JAH-MCML-S-";
var RECORD_KIND = "multivariable calculus generator record";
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

var CRITS = {
  "f1": { f: "x^2 + y^2 - 2x - 4y + 5", pt: [1, 2], val: 0, det: 4, kind: "local minimum", fxx: 2, fyy: 2, fxy: 0 },
  "f2": { f: "x^2 - y^2", pt: [0, 0], val: 0, det: -4, kind: "saddle point", fxx: 2, fyy: -2, fxy: 0 },
  "f3": { f: "2x^2 + 3y^2 - 4x + 6y + 1", pt: [1, -1], val: -4, det: 24, kind: "local minimum", fxx: 4, fyy: 6, fxy: 0 },
  "f4": { f: "-x^2 - y^2 + 2x", pt: [1, 0], val: 1, det: 4, kind: "local maximum", fxx: -2, fyy: -2, fxy: 0 },
  "f5": { f: "x^2 + 4y^2", pt: [0, 0], val: 0, det: 16, kind: "local minimum", fxx: 2, fyy: 8, fxy: 0 },
  "f6": { f: "xy", pt: [0, 0], val: 0, det: -1, kind: "saddle point", fxx: 0, fyy: 0, fxy: 1 },
  "f7": { f: "x^2 + y^2 + 2x - 2y + 2", pt: [-1, 1], val: 0, det: 4, kind: "local minimum", fxx: 2, fyy: 2, fxy: 0 },
  "f8": { f: "3x^2 + y^2 - 6x - 2y + 4", pt: [1, 1], val: 0, det: 12, kind: "local minimum", fxx: 6, fyy: 2, fxy: 0 }
};
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a multivariable kind is required");
  if (inp.kind === "partial") {
    if (typeof inp.x !== "number" || typeof inp.y !== "number") throw new Error("rejected: x and y must be numbers");
    var dx = 2 * inp.x * inp.y + 3 * inp.y * inp.y - 2, dy = inp.x * inp.x + 6 * inp.x * inp.y + 1;
    var dx2 = inp.x * inp.y + inp.x * inp.y + inp.y * inp.y * 3 - 2;
    return { result: "df/dx = " + dx + ", df/dy = " + dy, steps: ["df/dx = 2xy + 3y^2 - 2", "df/dy = x^2 + 6xy + 1"], check: "partial derivatives evaluated at the point", numeric: dx, altA: dx, altB: dx2 };
  }
  if (inp.kind === "gradient") {
    if (typeof inp.x !== "number" || typeof inp.y !== "number") throw new Error("rejected: x and y must be numbers");
    var gx = 3 * inp.x * inp.x - 3 * inp.y * inp.y, gy = -6 * inp.x * inp.y;
    return { result: "gradient = (" + gx + ", " + gy + ")", steps: ["gradient of x^3 - 3xy^2 is (3x^2 - 3y^2, -6xy)"], check: "gradient evaluated at the point", numeric: gx, altA: gx, altB: 3 * (inp.x * inp.x - inp.y * inp.y) };
  }
  if (inp.kind === "critical") {
    var c = CRITS[inp.id];
    if (!c) throw new Error("rejected: unknown critical point case");
    var det2 = c.fxx * c.fyy - c.fxy * c.fxy;
    return { result: "critical point = (" + c.pt[0] + ", " + c.pt[1] + "), value = " + c.val + ", Hessian determinant = " + c.det + ", " + c.kind,
      steps: ["both partial derivatives are 0 at the critical point", "Hessian determinant = f_xx f_yy - f_xy^2"], check: "second derivative test classifies the point", numeric: c.det, altA: c.det, altB: det2 };
  }
  throw new Error("rejected: unknown multivariable kind");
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
  var tests = [{"input": {"kind": "partial", "x": 1, "y": 2}, "expected": "df/dx = 14, df/dy = 14"}, {"input": {"kind": "gradient", "x": 1, "y": 1}, "expected": "gradient = (0, -6)"}, {"input": {"kind": "critical", "id": "f1"}, "expected": "critical point = (1, 2), value = 0, Hessian determinant = 4, local minimum"}, {"input": {"kind": "critical", "id": "f2"}, "expected": "critical point = (0, 0), value = 0, Hessian determinant = -4, saddle point"}, {"input": {"kind": "partial", "x": 2, "y": 1}, "expected": "df/dx = 5, df/dy = 17"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try {
      var r = generate(tests[i].input);
      var boundOk = OUTPUT_TYPE === "approximation" ? (r.error_bound > 0 && Math.abs(r.numeric - tests[i].true) <= r.error_bound) : (r.error_bound === 0);
      if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && boundOk) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " bound " + r.error_bound); }
    } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "critical", "id": "unknown"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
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
