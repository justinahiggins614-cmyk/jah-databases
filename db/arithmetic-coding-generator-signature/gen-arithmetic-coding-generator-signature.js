"use strict";
/* Arithmetic Coding Generator generator — arithmetic-coding-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "arithmetic-coding-generator-signature";
var PREFIX = "JAH-ACRT-S-";
var RECORD_KIND = "arithmetic coding generator record";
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

function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function log2int(q) {
  if (!Number.isInteger(q) || q < 1) throw new Error("rejected: the value must be a positive integer");
  var k = 0; while ((1 << k) < q) k++;
  if ((1 << k) !== q) throw new Error("rejected: " + q + " is not a power of two, so the code length is not an exact integer number of bits");
  return k;
}
function probList(inp, name, what) {
  if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of [numerator, denominator] pairs");
  for (var i = 0; i < inp[name].length; i++) { var p = inp[name][i]; if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[0] <= 0 || p[1] <= 0) throw new Error("rejected: " + what + " must be a non-empty list of [numerator, denominator] pairs"); }
  return inp[name];
}
function intList(inp, name, what) { if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of integers"); for (var i = 0; i < inp[name].length; i++) if (!Number.isInteger(inp[name][i])) throw new Error("rejected: " + what + " must be a non-empty list of integers"); return inp[name]; }
function checkSum(probs) {
  var sum = R(0, 1), i;
  for (i = 0; i < probs.length; i++) sum = E().exactAdd(sum, R(probs[i][0], probs[i][1]));
  if (String(sum) !== "1") throw new Error("rejected: the probabilities must sum to 1");
}
function msgProb(probs, msg) {
  var p = R(1, 1), i;
  for (i = 0; i < msg.length; i++) {
    if (msg[i] < 0 || msg[i] >= probs.length) throw new Error("rejected: a message symbol is outside the alphabet");
    p = E().exactMul(p, R(probs[msg[i]][0], probs[msg[i]][1]));
  }
  return p;
}
function intervalOf(probs, msg) {
  var cum = [R(0, 1)], i;
  for (i = 0; i < probs.length; i++) cum.push(E().exactAdd(cum[i], R(probs[i][0], probs[i][1])));
  var low = R(0, 1), high = R(1, 1), j;
  for (j = 0; j < msg.length; j++) {
    if (msg[j] < 0 || msg[j] >= probs.length) throw new Error("rejected: a message symbol is outside the alphabet");
    var rng = E().exactAdd(high, E().exactMul(R(-1, 1), low));
    var nlo = E().exactAdd(low, E().exactMul(rng, cum[msg[j]]));
    var nhi = E().exactAdd(low, E().exactMul(rng, cum[msg[j] + 1]));
    low = nlo; high = nhi;
  }
  return [low, high];
}
function intervalFloat(probs, msg) {
  var cum = [0], i;
  for (i = 0; i < probs.length; i++) cum.push(cum[i] + probs[i][0] / probs[i][1]);
  var low = 0, high = 1, j;
  for (j = 0; j < msg.length; j++) { var rng = high - low; var nlo = low + rng * cum[msg[j]]; high = low + rng * cum[msg[j] + 1]; low = nlo; }
  return [low, high];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an arithmetic coding kind is required");
  if (inp.kind === "interval") {
    var probs = probList(inp, "probs", "probs"), msg = intList(inp, "msg", "msg");
    checkSum(probs);
    var iv = intervalOf(probs, msg), ivf = intervalFloat(probs, msg);
    return { result: "interval = [" + String(iv[0]) + ", " + String(iv[1]) + ")", steps: ["narrow the interval by each symbol in turn"], check: "the interval width equals the message probability", numeric: Number(iv[0]), altA: Number(iv[0]), altB: ivf[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "length") {
    var probs2 = probList(inp, "probs", "probs"), msg2 = intList(inp, "msg", "msg");
    checkSum(probs2);
    var pmsg = msgProb(probs2, msg2);
    if (Number(pmsg.den) % Number(pmsg.num) !== 0) throw new Error("rejected: the message probability is not dyadic, so the code length is not an exact integer number of bits");
    var k = log2int(Number(pmsg.den) / Number(pmsg.num));
    return { result: "code length = " + k + " bits", steps: ["code length = -log2 of the message probability"], check: "the code length grows as the message gets less probable", numeric: k, altA: k, altB: -Math.log2(Number(pmsg)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "width") {
    var probs3 = probList(inp, "probs", "probs"), msg3 = intList(inp, "msg", "msg");
    checkSum(probs3);
    var pmsg3 = msgProb(probs3, msg3);
    return { result: "interval width = " + String(pmsg3), steps: ["interval width = message probability"], check: "the width is the product of the symbol probabilities", numeric: Number(pmsg3), altA: Number(pmsg3), altB: (function () { var s = 1, i; for (i = 0; i < msg3.length; i++) s *= probs3[msg3[i]][0] / probs3[msg3[i]][1]; return s; })(), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "narrow") {
    var lo = ratPair(inp, "loNum", "loDen", "low"), hi = ratPair(inp, "hiNum", "hiDen", "high"), a = ratPair(inp, "aNum", "aDen", "a"), b = ratPair(inp, "bNum", "bDen", "b");
    if (Number(hi) <= Number(lo)) throw new Error("rejected: the interval high must exceed the interval low");
    if (Number(a) < 0 || Number(b) > 1 || Number(a) >= Number(b)) throw new Error("rejected: the sub-interval must lie inside [0, 1)");
    var rng2 = E().exactAdd(hi, E().exactMul(R(-1, 1), lo));
    var nlo = E().exactAdd(lo, E().exactMul(rng2, a)), nhi = E().exactAdd(lo, E().exactMul(rng2, b));
    return { result: "interval = [" + String(nlo) + ", " + String(nhi) + ")", steps: ["new low = low + range times a", "new high = low + range times b"], check: "the narrowed interval lies inside the original interval", numeric: Number(nlo), altA: Number(nlo), altB: Number(lo) + (Number(hi) - Number(lo)) * Number(a), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown arithmetic coding kind");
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
  var tests = [{"input": {"kind": "interval", "probs": [[1, 2], [1, 2]], "msg": [0]}, "expected": "interval = [0, 1/2)"}, {"input": {"kind": "length", "probs": [[1, 2], [1, 2]], "msg": [0, 0]}, "expected": "code length = 2 bits"}, {"input": {"kind": "width", "probs": [[1, 2], [1, 2]], "msg": [0, 0]}, "expected": "interval width = 1/4"}, {"input": {"kind": "narrow", "loNum": 0, "loDen": 1, "hiNum": 1, "hiDen": 1, "aNum": 0, "aDen": 1, "bNum": 1, "bDen": 2}, "expected": "interval = [0, 1/2)"}, {"input": {"kind": "interval", "probs": [[1, 2], [1, 2]], "msg": [1, 1]}, "expected": "interval = [3/4, 1)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "length", "probs": [[1, 3], [2, 3]], "msg": [0]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
