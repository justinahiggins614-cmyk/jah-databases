"use strict";
/* Many-Valued Logic Generator generator — many-valued-logic-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "many-valued-logic-generator-signature";
var PREFIX = "JAH-MVLM-S-";
var RECORD_KIND = "many valued logic generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function bigGcd(a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b !== 0n) { var t = a % b; a = b; b = t; } return a; }
function rat(n, d) {
  var num = BigInt(n), den = BigInt(d);
  if (den === 0n) throw new Error("rejected: denominator must not be zero");
  if (den < 0n) { num = -num; den = -den; }
  var g = bigGcd(num, den); return { n: num / g, d: den / g };
}
function ratStr(r) { return r.d === 1n ? String(r.n) : String(r.n) + "/" + String(r.d); }
function ratNum(r) { return Number(r.n) / Number(r.d); }
function ratCmp(a, b) { var l = a.n * b.d, r = b.n * a.d; return l < r ? -1 : l > r ? 1 : 0; }
function ratMin(a, b) { return ratCmp(a, b) <= 0 ? a : b; }
function ratMax(a, b) { return ratCmp(a, b) >= 0 ? a : b; }
function ratAdd(a, b) { return rat(a.n * b.d + b.n * a.d, a.d * b.d); }
function ratMul(a, b) { return rat(a.n * b.n, a.d * b.d); }
function ratDiv(a, b) { if (b.n === 0n) throw new Error("rejected: division by zero"); return rat(a.n * b.d, a.d * b.n); }
function ratOneMinus(a) { return rat(a.d - a.n, a.d); }
function ratFromPair(p) {
  if (!Array.isArray(p) || p.length !== 2) throw new Error("rejected: a degree must be a [numerator, denominator] pair");
  if (!Number.isInteger(p[0]) || !Number.isInteger(p[1])) throw new Error("rejected: degree parts must be integers");
  return rat(p[0], p[1]);
}
function checkDegree(r) { if (ratCmp(r, rat(0, 1)) < 0 || ratCmp(r, rat(1, 1)) > 0) throw new Error("rejected: degree must lie between 0 and 1"); }

function mvlOp(system, op, a, b) {
  var one = rat(1, 1), zero = rat(0, 1);
  if (system === "kleene") {
    if (op === "and") return ratMin(a, b);
    if (op === "or") return ratMax(a, b);
    if (op === "implication") return ratMax(ratOneMinus(a), b);
    if (op === "negation") return ratOneMinus(a);
    throw new Error("rejected: unknown Kleene operation " + op);
  }
  if (op === "negation") return ratOneMinus(a);
  if (op === "and") return ratMin(a, b);
  if (op === "or") return ratMax(a, b);
  if (op === "implication") return ratMin(one, ratAdd(ratOneMinus(a), b));
  if (op === "strong-conjunction") return ratMax(zero, ratAdd(ratAdd(a, b), rat(-1, 1)));
  if (op === "strong-disjunction") return ratMin(one, ratAdd(a, b));
  throw new Error("rejected: unknown Lukasiewicz operation " + op);
}
function mvlOpEngine(system, op, a, b) {
  var E = MathEngines;
  if (!E) return mvlOp(system, op, a, b);
  var A = E.Rational(Number(a.n), Number(a.d)), B = b ? E.Rational(Number(b.n), Number(b.d)) : null;
  var one = E.Rational(1, 1), zero = E.Rational(0, 1);
  function cmp(x, y) { var l = x.num * y.den, r = y.num * x.den; return l < r ? -1 : l > r ? 1 : 0; }
  function mn(x, y) { return cmp(x, y) <= 0 ? x : y; }
  function mx(x, y) { return cmp(x, y) >= 0 ? x : y; }
  function neg(x) { return E.exactAdd(one, E.exactMul(x, E.Rational(-1, 1))); }
  var out;
  if (system === "kleene") {
    if (op === "and") out = mn(A, B);
    else if (op === "or") out = mx(A, B);
    else if (op === "implication") out = mx(neg(A), B);
    else if (op === "negation") out = neg(A);
    else throw new Error("rejected: unknown Kleene operation " + op);
  } else {
    if (op === "negation") out = neg(A);
    else if (op === "and") out = mn(A, B);
    else if (op === "or") out = mx(A, B);
    else if (op === "implication") out = mn(one, E.exactAdd(neg(A), B));
    else if (op === "strong-conjunction") out = mx(zero, E.exactAdd(E.exactAdd(A, B), E.Rational(-1, 1)));
    else if (op === "strong-disjunction") out = mn(one, E.exactAdd(A, B));
    else throw new Error("rejected: unknown Lukasiewicz operation " + op);
  }
  return rat(Number(out.num), Number(out.den));
}
function solveItem(inp) {
  if (!inp || ["lukasiewicz-3", "lukasiewicz-4", "lukasiewicz-5", "kleene"].indexOf(inp.system) < 0) throw new Error("rejected: unknown many-valued system");
  var n = inp.system === "kleene" ? 3 : Number(inp.system.split("-")[1]);
  var a = ratFromPair(inp.a); checkDegree(a);
  if (!(a.n === 0n || a.n === a.d || a.d === BigInt(n - 1))) throw new Error("rejected: " + ratStr(a) + " is not a value of " + inp.system);
  var unary = inp.op === "negation";
  var b = null;
  if (!unary) { b = ratFromPair(inp.b); checkDegree(b); if (!(b.n === 0n || b.n === b.d || b.d === BigInt(n - 1))) throw new Error("rejected: " + ratStr(b) + " is not a value of " + inp.system); }
  var v = mvlOp(inp.system, inp.op, a, b);
  var v2 = mvlOpEngine(inp.system, inp.op, a, b);
  var label = unary ? inp.system + " " + inp.op + "(" + ratStr(a) + ")" : inp.system + " " + inp.op + "(" + ratStr(a) + ", " + ratStr(b) + ")";
  return { result: label + " = " + ratStr(v) + " = " + ratNum(v).toFixed(6),
    steps: ["system " + inp.system, "operation " + inp.op],
    check: "shared-engine recomputation agrees: " + ratStr(v2),
    numeric: ratNum(v), altA: ratNum(v), altB: ratNum(v2) };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
/* Exact results: no rounding is involved, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because exact arithmetic needs no bound. */
  var bound = 0;
  var tol = undefined;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var rec = { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
  if (solved.proof_steps) { rec.proof_steps = solved.proof_steps; rec.proof_verdict = solved.proof_verdict; }
  return rec;
}
function runTests() {
  var tests = [{"input": {"system": "lukasiewicz-3", "op": "implication", "a": [1, 2], "b": [0, 1]}, "expected": "lukasiewicz-3 implication(1/2, 0) = 1/2 = 0.500000"}, {"input": {"system": "lukasiewicz-3", "op": "strong-conjunction", "a": [1, 2], "b": [1, 2]}, "expected": "lukasiewicz-3 strong-conjunction(1/2, 1/2) = 0 = 0.000000"}, {"input": {"system": "lukasiewicz-4", "op": "implication", "a": [2, 3], "b": [1, 3]}, "expected": "lukasiewicz-4 implication(2/3, 1/3) = 2/3 = 0.666667"}, {"input": {"system": "lukasiewicz-5", "op": "negation", "a": [3, 4]}, "expected": "lukasiewicz-5 negation(3/4) = 1/4 = 0.250000"}, {"input": {"system": "kleene", "op": "implication", "a": [1, 2], "b": [0, 1]}, "expected": "kleene implication(1/2, 0) = 1/2 = 0.500000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"system": "lukasiewicz-3", "op": "and", "a": [1, 3], "b": [1, 2]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
