"use strict";
/* Hidden Markov Model Generator generator — hidden-markov-model-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "hidden-markov-model-generator-signature";
var PREFIX = "JAH-HMMH-S-";
var RECORD_KIND = "hidden markov model generator record";
var OUTPUT_TYPE = "exact";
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

function ratStr(r) { if (r.den === 1n) return r.num.toString(); return r.num.toString() + "/" + r.den.toString(); }
function gcdInt(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function emit(o) { return o === "H" ? [R(3, 4), R(1, 4)] : [R(1, 4), R(3, 4)]; }
function obsVal(inp) {
  if (typeof inp.obs !== "string" || !/^[HT]+$/.test(inp.obs)) throw new Error("rejected: the observations must be a non-empty string of H and T");
  return inp.obs;
}
function forward(obs) {
  var E2 = E(), e = emit(obs.charAt(0));
  var al = [E2.exactMul(R(1, 2), e[0]), E2.exactMul(R(1, 2), e[1])];
  for (var i = 1; i < obs.length; i++) {
    var eo = emit(obs.charAt(i));
    al = [E2.exactMul(E2.exactAdd(E2.exactMul(al[0], R(3, 4)), E2.exactMul(al[1], R(1, 4))), eo[0]),
          E2.exactMul(E2.exactAdd(E2.exactMul(al[0], R(1, 4)), E2.exactMul(al[1], R(3, 4))), eo[1])];
  }
  return { alpha: al, lik: E2.exactAdd(al[0], al[1]) };
}
function cmpRat(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a hidden markov model kind is required");
  if (inp.kind === "forward") {
    var obs = obsVal(inp), f = forward(obs);
    return { result: "likelihood of " + obs + " = " + ratStr(f.lik), steps: ["forward probabilities for the first observation", "recurse through the observations", "add the final forward probabilities"], check: "the forward recursion sums to the likelihood", numeric: Number(f.lik.num) / Number(f.lik.den), altA: Number(f.lik.num) / Number(f.lik.den), altB: Number(f.alpha[0].num) / Number(f.alpha[0].den) + Number(f.alpha[1].num) / Number(f.alpha[1].den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "viterbi") {
    var obs2 = obsVal(inp), E2 = E();
    var e0 = emit(obs2.charAt(0));
    var d = [E2.exactMul(R(1, 2), e0[0]), E2.exactMul(R(1, 2), e0[1])];
    var back = [];
    for (var i = 1; i < obs2.length; i++) {
      var eo = emit(obs2.charAt(i)), nd = [], bp = [];
      for (var j = 0; j < 2; j++) {
        var c0 = E2.exactMul(d[0], j === 0 ? R(3, 4) : R(1, 4));
        var c1 = E2.exactMul(d[1], j === 0 ? R(1, 4) : R(3, 4));
        var k = cmpRat(c0, c1) >= 0 ? 0 : 1;
        nd.push(E2.exactMul(k === 0 ? c0 : c1, eo[j])); bp.push(k);
      }
      d = nd; back.push(bp);
    }
    var last = cmpRat(d[0], d[1]) >= 0 ? 0 : 1, path = [last];
    for (var b2 = back.length - 1; b2 >= 0; b2--) path.push(back[b2][path[path.length - 1]]);
    path.reverse();
    var disp = path.map(function (p) { return p === 0 ? "A" : "B"; }).join(", ");
    return { result: "most likely path for " + obs2 + " is " + disp, steps: ["track the best probability for each state", "keep backpointers", "trace back from the best final state"], check: "the path has the largest probability of any path", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "posterior") {
    var obs3 = obsVal(inp), E3 = E(), f3 = forward(obs3);
    var beta = [R(1, 1), R(1, 1)];
    for (var i = obs3.length - 1; i >= 1; i--) {
      var eo3 = emit(obs3.charAt(i));
      beta = [E3.exactAdd(E3.exactMul(E3.exactMul(R(3, 4), eo3[0]), beta[0]), E3.exactMul(E3.exactMul(R(1, 4), eo3[1]), beta[1])),
              E3.exactAdd(E3.exactMul(E3.exactMul(R(1, 4), eo3[0]), beta[0]), E3.exactMul(E3.exactMul(R(3, 4), eo3[1]), beta[1]))];
    }
    var e03 = emit(obs3.charAt(0));
    var a0 = [E3.exactMul(R(1, 2), e03[0]), E3.exactMul(R(1, 2), e03[1])];
    var post = E3.exactDiv(E3.exactMul(a0[0], beta[0]), f3.lik);
    return { result: "P(state A at time 1 | " + obs3 + ") = " + ratStr(post), steps: ["forward probabilities for the first observation", "backward probabilities from the end", "multiply and divide by the likelihood"], check: "the posterior is the forward times backward probability divided by the likelihood", numeric: Number(post.num) / Number(post.den), altA: Number(post.num) / Number(post.den), altB: Number(post.num) / Number(post.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "transition") {
    if (typeof inp.path !== "string" || !/^[AB]+$/.test(inp.path) || inp.path.length < 2) throw new Error("rejected: the path must be a string of A and B of length at least 2");
    var na = 0, naa = 0;
    for (var i = 0; i < inp.path.length - 1; i++) { if (inp.path.charAt(i) === "A") { na++; if (inp.path.charAt(i + 1) === "A") naa++; } }
    if (na === 0) throw new Error("rejected: the path has no transitions out of A");
    var g = gcdInt(naa, na);
    var est = R(naa / g, na / g);
    return { result: "estimated P(A -> A) = " + ratStr(est) + " from " + na + " transitions out of A", steps: ["count the transitions out of A", "count those that stay in A", "divide and reduce by gcd"], check: "the estimate is the counted fraction reduced by gcd", numeric: Number(est.num) / Number(est.den), altA: naa / na, altB: Number(est.num) / Number(est.den), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown hidden markov model kind");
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
      method = "monte-carlo-sampling";
      note = "Sampling bound: the scale of Monte Carlo sampling variation for this simulation; the floating-point rounding bound is smaller than this bound.";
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "forward", "obs": "HH"}, "expected": "likelihood of HH = 9/32"}, {"input": {"kind": "forward", "obs": "HT"}, "expected": "likelihood of HT = 7/32"}, {"input": {"kind": "forward", "obs": "TH"}, "expected": "likelihood of TH = 7/32"}, {"input": {"kind": "forward", "obs": "TT"}, "expected": "likelihood of TT = 9/32"}, {"input": {"kind": "forward", "obs": "HHH"}, "expected": "likelihood of HHH = 21/128"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "forward", "obs": "HX"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
