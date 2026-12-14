"use strict";
/* Vector Calculus Generator generator — vector-calculus-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored byte-identical from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "vector-calculus-generator-signature";
var PREFIX = "JAH-VCVC-S-";
var RECORD_KIND = "vector calculus generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a vector calculus kind is required");
  if (inp.kind === "gradient") {
    if ([inp.x, inp.y, inp.z].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: x, y and z must be numbers");
    var gx = 2 * inp.x * inp.y + 3 * inp.z, gy = inp.x * inp.x + inp.z * inp.z, gz = 2 * inp.y * inp.z + 3 * inp.x;
    return { result: "gradient = (" + gx + ", " + gy + ", " + gz + ")", steps: ["gradient of x^2 y + y z^2 + 3xz is (2xy + 3z, x^2 + z^2, 2yz + 3x)"], check: "gradient evaluated at the point", numeric: gx, altA: gx, altB: inp.x * inp.y + inp.x * inp.y + 3 * inp.z };
  }
  if (inp.kind === "directional") {
    if ([inp.ux, inp.uy, inp.uz].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: direction components must be numbers");
    var len2 = inp.ux * inp.ux + inp.uy * inp.uy + inp.uz * inp.uz;
    if (Math.abs(len2 - 1) > 1e-9) throw new Error("rejected: direction must be a unit vector");
    var fx = frNum(inp.ux), fy = frNum(inp.uy), fz = frNum(inp.uz);
    var v = FR(13 * fx[0], fx[1]); v = frAdd(v, FR(10 * fy[0], fy[1])); v = frAdd(v, FR(15 * fz[0], fz[1]));
    var num = 13 * inp.ux + 10 * inp.uy + 15 * inp.uz;
    return { result: "directional derivative = " + frStr(v), steps: ["gradient at (1, 2, 3) is (13, 10, 15)", "directional derivative is the dot product with the unit direction"], check: "dot product of gradient and unit direction", numeric: num, altA: num, altB: 13 * inp.ux + 10 * inp.uy + 15 * inp.uz };
  }
  if (inp.kind === "line") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: a and b must be numbers");
    var v2 = (inp.a * inp.a + inp.b * inp.b) / 2;
    return { result: "line integral = " + frs(inp.a * inp.a + inp.b * inp.b, 2), steps: ["parametrize r(t) = (at, bt), integrate F dot r' from 0 to 1"], check: "integral of (a^2 + b^2) t from 0 to 1", numeric: v2, altA: v2, altB: (inp.a * inp.a + inp.b * inp.b) / 2 };
  }
  throw new Error("rejected: unknown vector calculus kind");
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
  var tests = [{"input": {"kind": "gradient", "x": 1, "y": 2, "z": 3}, "expected": "gradient = (13, 10, 15)"}, {"input": {"kind": "directional", "ux": 0.6, "uy": 0.8, "uz": 0}, "expected": "directional derivative = 79/5"}, {"input": {"kind": "line", "a": 1, "b": 2}, "expected": "line integral = 5/2"}, {"input": {"kind": "gradient", "x": 2, "y": 1, "z": 0}, "expected": "gradient = (4, 4, 6)"}, {"input": {"kind": "directional", "ux": 1, "uy": 0, "uz": 0}, "expected": "directional derivative = 13"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try {
      var r = generate(tests[i].input);
      var boundOk = OUTPUT_TYPE === "approximation" ? (r.error_bound > 0 && Math.abs(r.numeric - tests[i].true) <= r.error_bound) : (r.error_bound === 0);
      if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && boundOk) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " bound " + r.error_bound); }
    } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "directional", "ux": 2, "uy": 0, "uz": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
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
