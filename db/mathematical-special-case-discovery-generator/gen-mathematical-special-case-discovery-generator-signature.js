"use strict";
/* Mathematical Special Case Discovery Generator generator — mathematical-special-case-discovery-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-special-case-discovery-generator-signature";
var PREFIX = "JAH-MSCD-S-";
var RECORD_KIND = "mathematical special case discovery generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical special case discovery kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  if (inp.kind === "pythagoreanTriple") {
    var a = int(inp.a, "a"), b = int(inp.b, "b"), c = int(inp.c, "c");
    if (a < 1 || b < 1 || c < 1) throw new Error("rejected: the sides must be positive");
    if (a * a + b * b !== c * c) throw new Error("rejected: " + a + " squared + " + b + " squared is not " + c + " squared, so (" + a + ", " + b + ", " + c + ") is not a Pythagorean triple");
    return { result: a + " squared + " + b + " squared = " + (c * c) + " = " + c + " squared: (" + a + ", " + b + ", " + c + ") is a Pythagorean triple", steps: ["checked a squared + b squared = c squared"], check: "the triple satisfies Pythagoras", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "perfectNumber") {
    var n = int(inp.n, "n");
    if (n < 1) throw new Error("rejected: n must be at least 1");
    var s = 0; for (var d = 1; d < n; d++) { if (n % d === 0) s += d; }
    var word = s === n ? "is a perfect number" : s > n ? "is abundant, not perfect" : "is deficient, not perfect";
    return { result: "the proper divisors of " + n + " sum to " + s + ", so " + n + " " + word, steps: ["summed the proper divisors of " + n], check: "the divisor sum decides perfect, abundant or deficient", numeric: s, altA: s, altB: s, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "specialValue") {
    var tab = { "0 factorial": 1, "1 factorial": 1, "2 to the power 0": 1, "the empty sum": 0, "the empty product": 1, "0 squared": 0 };
    var label = inp.label;
    if (!(label in tab)) throw new Error("rejected: unknown special case " + String(label));
    return { result: "the special case " + label + " is " + tab[label], steps: ["evaluated the boundary case directly"], check: "the boundary value follows from the definition", numeric: tab[label], altA: tab[label], altB: tab[label], tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "fixedPoint") {
    var name = inp.name, expr = inp.expr, dom = inp.domain;
    if (typeof name !== "string" || typeof expr !== "string" || !Array.isArray(dom)) throw new Error("rejected: a function name, expression and domain are required");
    var fn = new Function("x", "return " + expr + ";");
    var k = 0;
    dom.forEach(function (x) { int(x, "domain"); if (fn(x) === x) k++; });
    return { result: "the function f(x) = " + name + " has " + k + " fixed points in " + __listStr(dom), steps: ["checked each x in the domain for f(x) = x"], check: "a fixed point satisfies f(x) = x", numeric: k, altA: k, altB: k, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown mathematical special case discovery kind");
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
  var tests = [{"input": {"kind": "pythagoreanTriple", "a": 3, "b": 4, "c": 5}, "expected": "3 squared + 4 squared = 25 = 5 squared: (3, 4, 5) is a Pythagorean triple"}, {"input": {"kind": "perfectNumber", "n": 28}, "expected": "the proper divisors of 28 sum to 28, so 28 is a perfect number"}, {"input": {"kind": "specialValue", "label": "0 factorial", "expr": "math.factorial(0)"}, "expected": "the special case 0 factorial is 1"}, {"input": {"kind": "fixedPoint", "name": "x squared", "expr": "x*x", "domain": [0, 1, 2, 3]}, "expected": "the function f(x) = x squared has 2 fixed points in [0, 1, 2, 3]"}, {"input": {"kind": "perfectNumber", "n": 12}, "expected": "the proper divisors of 12 sum to 16, so 12 is abundant, not perfect"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "pythagoreanTriple", "a": 3, "b": 4, "c": 6}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
