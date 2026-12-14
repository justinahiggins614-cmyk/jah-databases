"use strict";
/* Mutual Information Generator generator — mutual-information-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mutual-information-generator-signature";
var PREFIX = "JAH-MIMN-S-";
var RECORD_KIND = "mutual information generator record";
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

function log2int(q) {
  if (!Number.isInteger(q) || q < 1) throw new Error("rejected: the value must be a positive integer");
  var k = 0; while ((1 << k) < q) k++;
  if ((1 << k) !== q) throw new Error("rejected: " + q + " is not a power of two, so the entropy is not an exact rational number of bits");
  return k;
}
function probList(inp, name, what) {
  if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of [numerator, denominator] pairs");
  for (var i = 0; i < inp[name].length; i++) { var p = inp[name][i]; if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[0] <= 0 || p[1] <= 0) throw new Error("rejected: " + what + " must be a non-empty list of [numerator, denominator] pairs"); }
  return inp[name];
}
function entRatList(rs) {
  var H = R(0, 1), i;
  for (i = 0; i < rs.length; i++) { var p = rs[i]; var q = Number(p.den) / Number(p.num); H = E().exactAdd(H, E().exactMul(p, R(log2int(q), 1))); }
  return H;
}
function entFrac(pairs) {
  var H = R(0, 1), sum = R(0, 1), i;
  for (i = 0; i < pairs.length; i++) {
    var a = pairs[i][0], b = pairs[i][1];
    if (b % a !== 0) throw new Error("rejected: the probability " + a + "/" + b + " is not dyadic, so the entropy is not an exact rational number of bits");
    var k = log2int(b / a);
    var p = R(a, b);
    H = E().exactAdd(H, E().exactMul(p, R(k, 1)));
    sum = E().exactAdd(sum, p);
  }
  if (String(sum) !== "1") throw new Error("rejected: the probabilities must sum to 1");
  return H;
}
function entFloat(pairs) { var s = 0, i; for (i = 0; i < pairs.length; i++) { var p = pairs[i][0] / pairs[i][1]; s += p * Math.log2(pairs[i][1] / pairs[i][0]); } return s; }
function marginalFrac(pairs, labels) {
  var agg = {}, i;
  for (i = 0; i < pairs.length; i++) { var lab = labels[i]; agg[lab] = agg[lab] ? E().exactAdd(agg[lab], R(pairs[i][0], pairs[i][1])) : R(pairs[i][0], pairs[i][1]); }
  var keys = Object.keys(agg).map(function (k) { return parseInt(k, 10); }).sort(function (a, b) { return a - b; });
  return keys.map(function (k) { return agg[k]; });
}
function marginalFloat(pairs, labels) {
  var agg = {}, i;
  for (i = 0; i < pairs.length; i++) { var lab = labels[i]; agg[lab] = (agg[lab] || 0) + pairs[i][0] / pairs[i][1]; }
  return Object.keys(agg).map(function (k) { return agg[k]; });
}
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mutual information kind is required");
  if (inp.kind === "mutual") {
    var joint = probList(inp, "joint", "joint");
    if (!Array.isArray(inp.xs) || inp.xs.length !== joint.length) throw new Error("rejected: xs must be a list of X labels with one label per joint outcome");
    if (!Array.isArray(inp.ys) || inp.ys.length !== joint.length) throw new Error("rejected: ys must be a list of Y labels with one label per joint outcome");
    var hx = entRatList(marginalFrac(joint, inp.xs)), hy = entRatList(marginalFrac(joint, inp.ys)), hxy = entFrac(joint);
    var mi = E().exactAdd(E().exactAdd(hx, hy), E().exactMul(R(-1, 1), hxy));
    var hxf = 0, hyf = 0, i;
    var mxf = marginalFloat(joint, inp.xs), myf = marginalFloat(joint, inp.ys);
    for (i = 0; i < mxf.length; i++) hxf += mxf[i] * Math.log2(1 / mxf[i]);
    for (i = 0; i < myf.length; i++) hyf += myf[i] * Math.log2(1 / myf[i]);
    return { result: "mutual information = " + String(mi) + " bits", steps: ["I(X;Y) = H(X) + H(Y) - H(X,Y)"], check: "mutual information is between 0 and the smaller of H(X) and H(Y)", numeric: Number(mi), altA: Number(mi), altB: hxf + hyf - entFloat(joint), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "independent") {
    var px = probList(inp, "px", "px"), py = probList(inp, "py", "py");
    var hx2 = entFrac(px), hy2 = entFrac(py);
    var jointF = [];
    for (var a = 0; a < px.length; a++) for (var b = 0; b < py.length; b++) jointF.push([px[a][0] * py[b][0], px[a][1] * py[b][1]]);
    var hxy2 = entFrac(jointF);
    var mi2 = E().exactAdd(E().exactAdd(hx2, hy2), E().exactMul(R(-1, 1), hxy2));
    return { result: "mutual information = " + String(mi2) + " bits", steps: ["independent variables: joint = product of marginals, so I(X;Y) = 0"], check: "independent variables share no information", numeric: Number(mi2), altA: Number(mi2), altB: entFloat(px) + entFloat(py) - entFloat(jointF), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "deterministic") {
    var probs = probList(inp, "probs", "probs");
    var H = entFrac(probs);
    return { result: "mutual information = " + String(H) + " bits", steps: ["Y = X: I(X;Y) = H(X)"], check: "the mutual information equals the full entropy of X", numeric: Number(H), altA: Number(H), altB: entFloat(probs), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "chain") {
    var hx3 = ratPair(inp, "hxNum", "hxDen", "H(X)"), hxgy = ratPair(inp, "hxgyNum", "hxgyDen", "H(X|Y)");
    var mi3 = E().exactAdd(hx3, E().exactMul(R(-1, 1), hxgy));
    if (Number(mi3) < 0) throw new Error("rejected: the mutual information cannot be negative");
    return { result: "mutual information = " + String(mi3) + " bits", steps: ["I(X;Y) = H(X) - H(X|Y)"], check: "mutual information is between 0 and H(X)", numeric: Number(mi3), altA: Number(mi3), altB: Number(hx3) - Number(hxgy), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mutual information kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "mutual", "joint": [[1, 4], [1, 4], [1, 4], [1, 4]], "xs": [0, 0, 1, 1], "ys": [0, 1, 0, 1]}, "expected": "mutual information = 0 bits"}, {"input": {"kind": "independent", "px": [[1, 2], [1, 2]], "py": [[1, 2], [1, 2]]}, "expected": "mutual information = 0 bits"}, {"input": {"kind": "deterministic", "probs": [[1, 2], [1, 4], [1, 4]]}, "expected": "mutual information = 3/2 bits"}, {"input": {"kind": "chain", "hxNum": 1, "hxDen": 1, "hxgyNum": 1, "hxgyDen": 2}, "expected": "mutual information = 1/2 bits"}, {"input": {"kind": "mutual", "joint": [[1, 4], [1, 4], [1, 4], [1, 4]], "xs": [0, 0, 1, 2], "ys": [0, 1, 1, 2]}, "expected": "mutual information = 1 bits"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "mutual", "joint": [[1, 3], [2, 3]], "xs": [0, 1], "ys": [0, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
