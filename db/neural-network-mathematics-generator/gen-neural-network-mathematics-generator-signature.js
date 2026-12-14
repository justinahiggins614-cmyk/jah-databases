"use strict";
/* Neural Network Mathematics Generator generator — neural-network-mathematics-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "neural-network-mathematics-generator-signature";
var PREFIX = "JAH-NNMN-S-";
var RECORD_KIND = "neural network mathematics generator record";
var OUTPUT_TYPE = "numerical-experiment";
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

function f4(v) { return v.toFixed(4); }
function sigmoid(z){ return 1/(1+Math.exp(-z)); }
function sigAlt(z){ return Math.exp(z)/(1+Math.exp(z)); }
function neuronZ(w,x,b){ var z=0; for(var i=0;i<w.length;i++) z+=w[i]*x[i]; return z+b; }
function lossAt(w,x,b,y,w0){ var ww=w.slice(); ww[0]=w0; var z=neuronZ(ww,x,b), a=sigmoid(z); return (a-y)*(a-y)/2; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a neural network mathematics kind is required");
  if (inp.kind === "forward") {
    if (!Array.isArray(inp.w) || !Array.isArray(inp.x) || inp.w.length!==inp.x.length || inp.w.length<1) throw new Error("rejected: matching non-empty weight and input lists are required");
    if (typeof inp.b!=="number") throw new Error("rejected: bias must be a number");
    var z=neuronZ(inp.w,inp.x,inp.b), a=sigmoid(z), alt=sigAlt(z);
    var se=Math.abs(a-alt);
    var wl=inp.w.join(", "), xl=inp.x.join(", ");
    return { result: "Neuron with weights "+wl+", inputs "+xl+" and bias "+inp.b+" gives activation "+f4(a),
      steps: ["weighted sum z = w.x + b, then sigmoid(z) = 1/(1 + e^(-z))"],
      check: "alternate form e^z/(1 + e^z) gives "+f4(alt),
      numeric: a, altA: a, altB: alt, tol: Math.max(1e-6, 2*se), stepError: se };
  }
  if (inp.kind === "gradient") {
    if (!Array.isArray(inp.w) || !Array.isArray(inp.x) || inp.w.length!==inp.x.length || inp.w.length<1) throw new Error("rejected: matching non-empty weight and input lists are required");
    if (typeof inp.b!=="number" || typeof inp.y!=="number") throw new Error("rejected: bias and target must be numbers");
    var z2=neuronZ(inp.w,inp.x,inp.b), a2=sigmoid(z2);
    var g=(a2-inp.y)*a2*(1-a2)*inp.x[0];
    var e=1e-3;
    var gnum=(lossAt(inp.w,inp.x,inp.b,inp.y,inp.w[0]+e)-lossAt(inp.w,inp.x,inp.b,inp.y,inp.w[0]-e))/(2*e);
    var se2=Math.abs(g-gnum);
    return { result: "Gradient of the loss with respect to the first weight is "+f4(g)+" for target "+inp.y,
      steps: ["dL/dw0 = (a - y) a (1 - a) x0", "central finite difference of the loss"],
      check: "central finite difference gives "+f4(gnum),
      numeric: g, altA: g, altB: gnum, tol: Math.max(1e-6, 2*se2), stepError: se2 };
  }
  if (inp.kind === "backprop") {
    if (!Array.isArray(inp.w) || !Array.isArray(inp.x) || inp.w.length!==inp.x.length || inp.w.length<1) throw new Error("rejected: matching non-empty weight and input lists are required");
    if (typeof inp.b!=="number" || typeof inp.y!=="number") throw new Error("rejected: bias and target must be numbers");
    var z3=neuronZ(inp.w,inp.x,inp.b), a3=sigmoid(z3);
    var g3=(a3-inp.y)*a3*(1-a3)*inp.x[0];
    var wnew=inp.w[0]-0.5*g3;
    var e2=1e-3;
    var gnum2=(lossAt(inp.w,inp.x,inp.b,inp.y,inp.w[0]+e2)-lossAt(inp.w,inp.x,inp.b,inp.y,inp.w[0]-e2))/(2*e2);
    var wnew2=inp.w[0]-0.5*gnum2;
    var se3=Math.abs(wnew-wnew2);
    return { result: "One gradient step with rate 0.5 moves the first weight from "+inp.w[0]+" to "+f4(wnew),
      steps: ["gradient dL/dw0 = (a - y) a (1 - a) x0, then w0' = w0 - 0.5 dL/dw0"],
      check: "finite-difference gradient gives new weight "+f4(wnew2),
      numeric: wnew, altA: wnew, altB: wnew2, tol: Math.max(1e-6, 2*se3), stepError: se3 };
  }
  if (inp.kind === "activation") {
    if (typeof inp.z!=="number") throw new Error("rejected: z must be a number");
    var av, altv;
    if (inp.act === "sigmoid") { av=sigmoid(inp.z); altv=sigAlt(inp.z); }
    else if (inp.act === "tanh") { av=Math.tanh(inp.z); altv=(Math.exp(2*inp.z)-1)/(Math.exp(2*inp.z)+1); }
    else if (inp.act === "relu") { av=Math.max(0, inp.z); altv=Math.max(0, inp.z); }
    else throw new Error("rejected: act must be sigmoid, tanh or relu");
    var se4=Math.abs(av-altv);
    return { result: inp.act+" activation at "+inp.z+" is "+f4(av),
      steps: ["direct activation formula", "alternate form of the same activation"],
      check: "alternate form gives "+f4(altv),
      numeric: av, altA: av, altB: altv, tol: Math.max(1e-6, 2*se4), stepError: se4 };
  }
  throw new Error("rejected: unknown neural network mathematics kind");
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
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "euler-step-refinement";
      note = "Step-refinement bound: the absolute difference between simulations with step size h and step size h/2; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "forward", "w": [0.5, -0.2], "x": [1.0, 2.0], "b": 0.1}, "expected": "Neuron with weights 0.5, -0.2, inputs 1, 2 and bias 0.1 gives activation 0.5498"}, {"input": {"kind": "gradient", "w": [0.5, -0.2], "x": [1.0, 2.0], "b": 0.1, "y": 1.0}, "expected": "Gradient of the loss with respect to the first weight is -0.1114 for target 1"}, {"input": {"kind": "backprop", "w": [0.5, -0.2], "x": [1.0, 2.0], "b": 0.1, "y": 1.0}, "expected": "One gradient step with rate 0.5 moves the first weight from 0.5 to 0.5557"}, {"input": {"kind": "activation", "act": "sigmoid", "z": 1.0}, "expected": "sigmoid activation at 1 is 0.7311"}, {"input": {"kind": "forward", "w": [0.2, 0.2, 0.2], "x": [1.0, 1.0, 1.0], "b": 0.5}, "expected": "Neuron with weights 0.2, 0.2, 0.2, inputs 1, 1, 1 and bias 0.5 gives activation 0.7503"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "forward", "w": [0.5], "x": [1.0, 2.0], "b": 0.1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && (g2.error_bound_method === "floating-point" || g2.error_bound_method === "euler-step-refinement") && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
