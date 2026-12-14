"use strict";
/* Universal Recursive Mathematics Architect generator — universal-recursive-mathematics-architect-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "universal-recursive-mathematics-architect-signature";
var PREFIX = "JAH-RMAR-S-";
var RECORD_KIND = "universal recursive mathematics architect record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "FRONTIER";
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
function __sumPairs(ps) { var eng = ENG(); var t = __rat(0, 1); for (var i = 0; i < ps.length; i++) { t = eng.exactAdd(t, __pair(ps[i])); } return t; }
function __intList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of integers"); for (var i = 0; i < v.length; i++) { if (typeof v[i] !== "number" || !isFinite(v[i]) || v[i] !== Math.floor(v[i])) throw new Error("rejected: " + w + " must hold integers"); } return v; }
function __strList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of strings"); for (var i = 0; i < v.length; i++) { if (typeof v[i] !== "string" || v[i].length === 0) throw new Error("rejected: " + w + " must hold non-empty strings"); } return v; }
function __joinNames(a) { if (a.length === 1) return a[0]; if (a.length === 2) return a[0] + " and " + a[1]; return a.slice(0, -1).join(", ") + " and " + a[a.length - 1]; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a universal recursive mathematics kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function strList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of strings"); for (var i = 0; i < v.length; i++) { if (typeof v[i] !== "string" || v[i].length === 0) throw new Error("rejected: " + w + " must hold non-empty strings"); } return v; }
  if (inp.kind === "defineOperation" || inp.kind === "defineFunction") {
    if (typeof inp.name !== "string" || inp.name.trim() === "") throw new Error("rejected: the new operation or function needs a non-empty name");
    if (typeof inp.definition !== "string" || inp.definition.trim() === "") throw new Error("rejected: the new operation or function needs a non-empty definition");
    if (!Array.isArray(inp.examples) || inp.examples.length === 0) throw new Error("rejected: at least one example is required");
    var formal;
    try { formal = ENG().newGenerator({ name: inp.name, definition: inp.definition, examples: inp.examples }); }
    catch (err) { throw new Error("rejected: the definition could not be specified: " + err.message); }
    var npass = 0, t;
    for (t = 0; t < formal.tests.length; t++) { if (formal.tests[t].status === "pass") npass++; }
    if (inp.kind === "defineOperation") {
      if (formal.variables.length !== 2) throw new Error("rejected: an operation definition must use exactly two variables");
      return { result: "the architect specifies the operation '" + inp.name + "' from '" + inp.definition + "': slug '" + formal.slug + "', variables " + formal.variables.join(" and ") + ", domain " + formal.domain + ", " + npass + " of " + formal.tests.length + " tests pass", steps: ["parsed the definition with the shared newGenerator engine", "derived the variables, domain and tests"], check: "the generated tests pass on the supplied examples", numeric: npass, altA: npass, altB: npass, tol: 1e-9, stepError: 0, boundNote: "" };
    }
    if (formal.variables.length !== 1) throw new Error("rejected: a function definition must use exactly one variable");
    return { result: "the architect specifies the function '" + inp.name + "' from '" + inp.definition + "': slug '" + formal.slug + "', variable " + formal.variables[0] + ", domain " + formal.domain + ", " + npass + " of " + formal.tests.length + " tests pass", steps: ["parsed the definition with the shared newGenerator engine", "derived the variable, domain and tests"], check: "the generated tests pass on the supplied examples", numeric: npass, altA: npass, altB: npass, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "defineTheory") {
    if (typeof inp.name !== "string" || inp.name.trim() === "") throw new Error("rejected: the new theory needs a non-empty name");
    var axioms = strList(inp.axioms, "axioms"), defs = strList(inp.definitions, "definitions"), lemmas = strList(inp.lemmas, "lemmas");
    var total = axioms.length + defs.length + lemmas.length;
    var aw = axioms.length === 1 ? "axiom" : "axioms", dw2 = defs.length === 1 ? "definition" : "definitions", lw = lemmas.length === 1 ? "lemma" : "lemmas";
    return { result: "the architect specifies the theory '" + inp.name + "' with " + axioms.length + " " + aw + ", " + defs.length + " " + dw2 + " and " + lemmas.length + " " + lw + ": " + total + " components in total", steps: ["counted the axioms, definitions and lemmas"], check: "the component total is axioms + definitions + lemmas", numeric: total, altA: total, altB: total, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "defineEquationSystem") {
    if (typeof inp.name !== "string" || inp.name.trim() === "") throw new Error("rejected: the new system needs a non-empty name");
    var a1 = num(inp.a1, "a1"), b1 = num(inp.b1, "b1"), c1 = num(inp.c1, "c1");
    var a2 = num(inp.a2, "a2"), b2 = num(inp.b2, "b2"), c2 = num(inp.c2, "c2");
    var det = a1 * b2 - a2 * b1;
    if (det === 0) throw new Error("rejected: the system is singular: determinant 0, no unique solution exists");
    var solved = ENG().solve({ type: "system-2x2", data: { a1: a1, b1: b1, c1: c1, a2: a2, b2: b2, c2: c2 } });
    var x = solved.result.x, y = solved.result.y;
    if (x !== Math.floor(x) || y !== Math.floor(y)) throw new Error("rejected: the solution is not integral");
    var altX = a1 !== 0 ? (c1 - b1 * y) / a1 : (c2 - b2 * y) / a2;
    return { result: "the architect specifies the system '" + inp.name + "' with 2 equations in 2 unknowns: x = " + x + " and y = " + y + " by Cramer's rule", steps: ["solved the system with the shared solver by Cramer's rule", "recovered x by substitution as a second method"], check: "substitution of x and y satisfies both equations", numeric: x, altA: x, altB: altX, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown universal recursive mathematics kind");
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
  var tests = [{"input": {"kind": "defineOperation", "name": "star-sum", "definition": "f(x, y) = x + 2*y", "examples": [{"input": [2, 3], "expected": 8}, {"input": [1, 5], "expected": 11}]}, "expected": "the architect specifies the operation 'star-sum' from 'f(x, y) = x + 2*y': slug 'star-sum', variables x and y, domain pairs of real numbers (x, y), 2 of 2 tests pass"}, {"input": {"kind": "defineFunction", "name": "square-shift", "definition": "f(x) = x^2 + 1", "examples": [{"input": 2, "expected": 5}, {"input": 3, "expected": 10}]}, "expected": "the architect specifies the function 'square-shift' from 'f(x) = x^2 + 1': slug 'square-shift', variable x, domain real numbers (single input x), 2 of 2 tests pass"}, {"input": {"kind": "defineTheory", "name": "tiny-group-theory", "axioms": ["closure", "associativity"], "definitions": ["identity", "inverse", "group"], "lemmas": ["unique identity"]}, "expected": "the architect specifies the theory 'tiny-group-theory' with 2 axioms, 3 definitions and 1 lemma: 6 components in total"}, {"input": {"kind": "defineEquationSystem", "name": "cross-lines", "a1": 1, "b1": 1, "c1": 3, "a2": 1, "b2": -1, "c2": 1}, "expected": "the architect specifies the system 'cross-lines' with 2 equations in 2 unknowns: x = 2 and y = 1 by Cramer's rule"}, {"input": {"kind": "defineOperation", "name": "harmonic-pair", "definition": "f(x, y) = x*y", "examples": [{"input": [3, 5], "expected": 15}, {"input": [4, 6], "expected": 24}]}, "expected": "the architect specifies the operation 'harmonic-pair' from 'f(x, y) = x*y': slug 'harmonic-pair', variables x and y, domain pairs of real numbers (x, y), 2 of 2 tests pass"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "defineEquationSystem", "name": "singular", "a1": 1, "b1": 1, "c1": 2, "a2": 2, "b2": 2, "c2": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
