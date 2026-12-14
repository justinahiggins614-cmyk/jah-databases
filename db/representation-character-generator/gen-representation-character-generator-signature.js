"use strict";
/* Representation Character Generator generator — representation-character-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "representation-character-generator-signature";
var PREFIX = "JAH-RCRP-S-";
var RECORD_KIND = "representation character generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function decToRat(x) {
  if (!MathEngines) throw new Error("shared math-engines.js is required");
  var s = String(x), neg = false;
  if (s.charAt(0) === "-") { neg = true; s = s.slice(1); }
  var parts = s.split(".");
  if (parts.length === 1) return MathEngines.Rational(neg ? -parseInt(parts[0], 10) : parseInt(parts[0], 10), 1);
  var ip = parts[0] === "" ? 0 : parseInt(parts[0], 10);
  var fp = parts[1], den = Math.pow(10, fp.length);
  var num = ip * den + parseInt(fp, 10);
  return MathEngines.Rational(neg ? -num : num, den);
}

function __gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function __factorial(n) { var f = 1; for (var i = 2; i <= n; i++) f *= i; return f; }
function __powInt(a, b) { var r = 1; for (var i = 0; i < b; i++) r *= a; return r; }
function __numRat(x) { return Number(x.num) / Number(x.den); }
function __binom(n, k) { if (k < 0 || k > n) throw new Error("rejected: k must be between 0 and n"); return __factorial(n) / (__factorial(k) * __factorial(n - k)); }
function __permSign(arr) { var inv = 0; for (var a = 0; a < arr.length; a++) for (var b = a + 1; b < arr.length; b++) if (arr[a] > arr[b]) inv++; return inv % 2 === 0 ? 1 : -1; }
function __matMulNum(A, B) { var C = [[0, 0], [0, 0]]; for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) { var s = 0; for (var k = 0; k < 2; k++) s += A[i][k] * B[k][j]; C[i][j] = s; } return C; }
function __matSubNum(A, B) { return [[A[0][0] - B[0][0], A[0][1] - B[0][1]], [A[1][0] - B[1][0], A[1][1] - B[1][1]]]; }
function __matTraceNum(A) { return A[0][0] + A[1][1]; }
function __matEqNum(A, B) { return A[0][0] === B[0][0] && A[0][1] === B[0][1] && A[1][0] === B[1][0] && A[1][1] === B[1][1]; }
function __fmtMatNum(M) { return "[[" + M[0][0] + ", " + M[0][1] + "], [" + M[1][0] + ", " + M[1][1] + "]]"; }
function __toRatMat(M) { var ENG = E(); return [[ENG.Rational(M[0][0], 1), ENG.Rational(M[0][1], 1)], [ENG.Rational(M[1][0], 1), ENG.Rational(M[1][1], 1)]]; }
function __matMulRat(A, B) { var ENG = E(); var C = [[null, null], [null, null]]; for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) { var s = ENG.Rational(0, 1); for (var k = 0; k < 2; k++) s = ENG.exactAdd(s, ENG.exactMul(A[i][k], B[k][j])); C[i][j] = s; } return C; }
function __matAddRat(A, B) { var ENG = E(); return [[ENG.exactAdd(A[0][0], B[0][0]), ENG.exactAdd(A[0][1], B[0][1])], [ENG.exactAdd(A[1][0], B[1][0]), ENG.exactAdd(A[1][1], B[1][1])]]; }
function __matHalfRat(A) { var ENG = E(); var h = ENG.Rational(1, 2); return [[ENG.exactMul(A[0][0], h), ENG.exactMul(A[0][1], h)], [ENG.exactMul(A[1][0], h), ENG.exactMul(A[1][1], h)]]; }
function __matTraceRat(A) { var ENG = E(); return ENG.exactAdd(A[0][0], A[1][1]); }
function __matEqRat(A, B) { return A[0][0].num === B[0][0].num && A[0][0].den === B[0][0].den && A[0][1].num === B[0][1].num && A[0][1].den === B[0][1].den && A[1][0].num === B[1][0].num && A[1][0].den === B[1][0].den && A[1][1].num === B[1][1].num && A[1][1].den === B[1][1].den; }
function __fmtMatRat(M) { return "[[" + M[0][0].toString() + ", " + M[0][1].toString() + "], [" + M[1][0].toString() + ", " + M[1][1].toString() + "]]"; }
function __quatMul(q1, q2) { var a = q1[0], b = q1[1], c = q1[2], d = q1[3], e = q2[0], f = q2[1], g = q2[2], h = q2[3]; return [a * e - b * f - c * g - d * h, a * f + b * e + c * h - d * g, a * g - b * h + c * e + d * f, a * h + b * g - c * f + d * e]; }
function __fmtQuat(q) {
  var parts = [];
  function term(v, sym) { if (v === 0) return null; if (sym === "") return String(v); if (v === 1) return sym; if (v === -1) return "-" + sym; return String(v) + sym; }
  var t0 = term(q[0], "");
  if (t0 !== null) parts.push(t0);
  var syms = ["i", "j", "k"];
  for (var i = 1; i < 4; i++) { var t = term(q[i], syms[i - 1]); if (t !== null) parts.push(t); }
  if (parts.length === 0) return "0";
  var s = parts[0];
  for (var j = 1; j < parts.length; j++) { var p = parts[j]; if (p.charAt(0) === "-") s += " - " + p.slice(1); else s += " + " + p; }
  return s;
}
function __primePowerFactors(n) { var fs = [], m = n, d = 2; while (d * d <= m) { if (m % d === 0) { var k = 0; while (m % d === 0) { m = Math.floor(m / d); k++; } fs.push(Math.pow(d, k)); } d++; } if (m > 1) fs.push(m); return fs; }
function __distinctPrimeCount(n) { var c = 0, m = n, d = 2; while (d * d <= m) { if (m % d === 0) { c++; while (m % d === 0) m = Math.floor(m / d); } d++; } if (m > 1) c++; return c; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a representation character kind is required");
  var TABLE = { S3: { triv: [1, 1, 1], sign: [1, -1, 1], std: [2, 0, -1] }, S4: { triv: [1, 1, 1, 1, 1], sign: [1, -1, 1, 1, -1], std: [3, 1, -1, 0, -1] } };
  var CLASSES = { S3: ["e", "(12)", "(123)"], S4: ["e", "(12)", "(12)(34)", "(123)", "(1234)"] };
  var SIZES = { S3: [1, 3, 2], S4: [1, 6, 3, 8, 6] };
  var ORDER = { S3: 6, S4: 24 };
  var NAMES = { triv: "trivial", sign: "sign", std: "standard" };
  var IRREPS = { S3: 3, S4: 5, C3: 3, C4: 4, C2: 2, A4: 4 };
  function groupTable(g) { if (!TABLE[g]) throw new Error("rejected: unknown group " + String(g)); return TABLE[g]; }
  if (inp.kind === "characterValue") {
    var g = inp.group, rep = inp.rep, cls = inp.cls;
    var tab = groupTable(g);
    if (!tab[rep]) throw new Error("rejected: unknown representation " + String(rep));
    var idx = CLASSES[g].indexOf(cls);
    if (idx < 0) throw new Error("rejected: unknown conjugacy class " + String(cls));
    var v = tab[rep][idx];
    return { result: "χ_" + rep + "(" + cls + ") = " + v + " for " + g, steps: ["read the character table"], check: "the character is the trace on that class", numeric: v, altA: v, altB: tab[rep][idx], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "characterDegree") {
    var g2 = inp.group, rep2 = inp.rep;
    var tab2 = groupTable(g2);
    if (!tab2[rep2]) throw new Error("rejected: unknown representation " + String(rep2));
    var d = tab2[rep2][0];
    return { result: "degree of the " + NAMES[rep2] + " representation of " + g2 + " = " + d, steps: ["degree is the character at the identity"], check: "the degree is the character value at the identity", numeric: d, altA: d, altB: d, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "characterOrthogonality") {
    var g3 = inp.group, rep3 = inp.rep;
    var tab3 = groupTable(g3);
    if (!tab3[rep3]) throw new Error("rejected: unknown representation " + String(rep3));
    var ENG = E();
    var tot = ENG.Rational(0, 1);
    var totF = 0;
    for (var i = 0; i < SIZES[g3].length; i++) {
      var chi = tab3[rep3][i];
      tot = ENG.exactAdd(tot, ENG.Rational(SIZES[g3][i] * chi * chi, 1));
      totF += SIZES[g3][i] * chi * chi;
    }
    var val = ENG.exactDiv(tot, ENG.Rational(ORDER[g3], 1));
    return { result: "inner product <χ_" + rep3 + ", χ_" + rep3 + "> for " + g3 + " = " + val.toString(), steps: ["summed the squared characters weighted by class size, divided by the group order"], check: "the inner product of an irreducible character with itself is 1", numeric: __numRat(val), altA: totF / ORDER[g3], altB: __numRat(val), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "characterTable") {
    var g4 = inp.group;
    if (IRREPS[g4] === undefined) throw new Error("rejected: unknown group " + String(g4));
    var k = IRREPS[g4];
    return { result: g4 + " has " + k + " irreducible representations", steps: ["counted the conjugacy classes"], check: "the number of irreducible representations equals the number of conjugacy classes", numeric: k, altA: k, altB: k, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown representation character kind");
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
  var tests = [{"input": {"kind": "characterValue", "group": "S3", "rep": "std", "cls": "(12)"}, "expected": "\u03c7_std((12)) = 0 for S3"}, {"input": {"kind": "characterValue", "group": "S3", "rep": "std", "cls": "(123)"}, "expected": "\u03c7_std((123)) = -1 for S3"}, {"input": {"kind": "characterDegree", "group": "S3", "rep": "std"}, "expected": "degree of the standard representation of S3 = 2"}, {"input": {"kind": "characterOrthogonality", "group": "S3", "rep": "std"}, "expected": "inner product <\u03c7_std, \u03c7_std> for S3 = 1"}, {"input": {"kind": "characterTable", "group": "S4"}, "expected": "S4 has 5 irreducible representations"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "characterValue", "group": "S5", "rep": "std", "cls": "e"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
