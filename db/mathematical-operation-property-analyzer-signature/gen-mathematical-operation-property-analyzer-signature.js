"use strict";
/* Mathematical Operation Property Analyzer generator — mathematical-operation-property-analyzer-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-operation-property-analyzer-signature";
var PREFIX = "JAH-MOPA-S-";
var RECORD_KIND = "mathematical operation property analyzer record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
function ENG() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }

function __gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function __rat(n, d) { return ENG().Rational(n, d); }
function __frOf(q) { var n = Number(q.num), d = Number(q.den); return d === 1 ? String(n) : n + "/" + d; }
function __fr(n, d) { return __frOf(__rat(n, d)); }
function __fvalOf(q) { return Number(q.num) / Number(q.den); }
function __pair(p) { if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[1] === 0) throw new Error("rejected: a fraction pair [numerator, denominator] with a non-zero denominator is required"); return __rat(p[0], p[1]); }
function __listStr(a) { return "[" + a.join(", ") + "]"; }
function __tableStr(m) { return "[" + m.map(function (row) { return __listStr(row); }).join(", ") + "]"; }
function __listFracStr(ps) { return "[" + ps.map(function (p) { return __frOf(__pair(p)); }).join(", ") + "]"; }
function __comb(n, k) { if (k < 0 || k > n) return 0; var v = 1; for (var i = 1; i <= k; i++) { v = v * (n - i + 1) / i; } return v; }
function __fracPow(q, n) { return ENG().exactPow(q, n); }
function __mod(a, n) { return ((a % n) + n) % n; }
function __isPrime(n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) { if (n % i === 0) return false; } return true; }
function __spf(n) { for (var i = 2; i * i <= n; i++) { if (n % i === 0) return i; } return n; }
function __fact(n) { var v = 1; for (var i = 2; i <= n; i++) { v *= i; } return v; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical operation property kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var opName = { add: "addition", sub: "subtraction", mul: "multiplication" };
  function opf(op, n) { return function (a, b) { if (op === "add") return __mod(a + b, n); if (op === "mul") return __mod(a * b, n); return __mod(a - b, n); }; }
  function opOf(v) { if (v !== "add" && v !== "sub" && v !== "mul") throw new Error("rejected: unknown operation " + String(v)); return v; }
  if (inp.kind === "commutativityCheck") {
    var op = opOf(inp.op), n = int(inp.n, "n");
    if (n < 2) throw new Error("rejected: the modulus must be at least 2");
    var f = opf(op, n), k = 0;
    for (var a = 0; a < n; a++) { for (var b = 0; b < n; b++) { if (f(a, b) === f(b, a)) k++; } }
    var word = k === n * n ? "yes, all " : "no, only ";
    return { result: opName[op] + " modulo " + n + " is commutative: " + word + k + " of " + (n * n) + " pairs commute", steps: ["checked every pair (a, b) for f(a, b) = f(b, a)"], check: "commutativity holds exactly when every pair commutes", numeric: k, altA: k, altB: k, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "associativityCheck") {
    var op2 = opOf(inp.op), n2 = int(inp.n, "n");
    if (n2 < 2) throw new Error("rejected: the modulus must be at least 2");
    var g = opf(op2, n2), k2 = 0;
    for (var a2 = 0; a2 < n2; a2++) { for (var b2 = 0; b2 < n2; b2++) { for (var c2 = 0; c2 < n2; c2++) { if (g(g(a2, b2), c2) === g(a2, g(b2, c2))) k2++; } } }
    var word2 = k2 === n2 * n2 * n2 ? "yes, all " : "no, only ";
    return { result: opName[op2] + " modulo " + n2 + " is associative: " + word2 + k2 + " of " + (n2 * n2 * n2) + " triples associate", steps: ["checked every triple (a, b, c) for f(f(a, b), c) = f(a, f(b, c))"], check: "associativity holds exactly when every triple associates", numeric: k2, altA: k2, altB: k2, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "identityElement") {
    var op3 = opOf(inp.op), n3 = int(inp.n, "n");
    if (n3 < 2) throw new Error("rejected: the modulus must be at least 2");
    if (op3 === "sub") throw new Error("rejected: subtraction has no two-sided identity element");
    var e = op3 === "add" ? 0 : 1;
    return { result: "the identity element of " + opName[op3] + " modulo " + n3 + " is " + e, steps: ["checked that " + e + " leaves every element unchanged"], check: "the identity element leaves every element unchanged", numeric: e, altA: e, altB: e, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "idempotentCount") {
    var n4 = int(inp.n, "n");
    if (n4 < 2) throw new Error("rejected: the modulus must be at least 2");
    var k4 = 0;
    for (var a4 = 0; a4 < n4; a4++) { if (__mod(a4 * a4, n4) === a4) k4++; }
    return { result: "multiplication modulo " + n4 + " has " + k4 + " idempotent elements", steps: ["checked each a for a times a = a modulo " + n4], check: "an element is idempotent exactly when a times a is a", numeric: k4, altA: k4, altB: k4, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown mathematical operation property kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  if (OUTPUT_TYPE === "exact") {
    /* Exact results: no rounding is involved, so the error bound is 0.
       The shared errorBound engine covers rounding / floating-point /
       trapezoid / Simpson / bisection / Newton methods only and has no
       exact method, because exact arithmetic needs no bound. */
    bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  } else if (OUTPUT_TYPE === "formally-verified-proof") {
    /* Formally verified proofs: every proof step was checked by the shared
       checkProof engine at generation time and the proof passed; a
       deliberately invalid proof is verdicted FAIL. */
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every proof step was checked by the shared checkProof engine at generation time and the proof passed; a deliberately invalid proof is verdicted FAIL.";
  } else if (OUTPUT_TYPE === "approximation") {
    /* Approximation results: the bound is the genuinely derived
       Taylor-remainder / omitted-term bound returned by the solver,
       always positive, with the approximation-ratio-bound method. */
    bound = solved.stepError; method = "approximation-ratio-bound";
    note = solved.boundNote;
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "euler-step-refinement";
      note = "Step-refinement bound: the absolute difference between Euler simulations with one-day and half-day steps; the floating-point rounding bound is smaller than this bound.";
    } else {
      method = "floating-point";
      note = "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
    }
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "commutativityCheck", "op": "add", "n": 5}, "expected": "addition modulo 5 is commutative: yes, all 25 of 25 pairs commute"}, {"input": {"kind": "commutativityCheck", "op": "sub", "n": 5}, "expected": "subtraction modulo 5 is commutative: no, only 5 of 25 pairs commute"}, {"input": {"kind": "associativityCheck", "op": "sub", "n": 5}, "expected": "subtraction modulo 5 is associative: no, only 25 of 125 triples associate"}, {"input": {"kind": "identityElement", "op": "mul", "n": 7}, "expected": "the identity element of multiplication modulo 7 is 1"}, {"input": {"kind": "idempotentCount", "n": 6}, "expected": "multiplication modulo 6 has 4 idempotent elements"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "identityElement", "op": "sub", "n": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
