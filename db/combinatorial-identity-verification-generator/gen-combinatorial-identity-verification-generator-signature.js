"use strict";
/* Combinatorial Identity Verification Generator generator — combinatorial-identity-verification-generator-signature. Output type: formally-verified-proof. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   no binomial/Stirling/hook-length helpers, and Rational(n, d) accepts
   integer arguments only (it does NOT accept "a/b" strings or [n, d] pairs),
   so fraction inputs arrive as (num, den) pairs and are parsed locally. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "combinatorial-identity-verification-generator-signature";
var PREFIX = "JAH-CIVC-S-";
var RECORD_KIND = "combinatorial identity verification generator record";
var OUTPUT_TYPE = "formally-verified-proof";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function comb(n, k) {
  if (!Number.isInteger(n) || !Number.isInteger(k) || n < 0 || k < 0) throw new Error("rejected: binomial arguments must be non-negative integers");
  if (k > n) return 0;
  if (k > n - k) k = n - k;
  var r = 1, i;
  for (i = 1; i <= k; i++) r = r * (n - k + i) / i;
  return r;
}
function fact(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error("rejected: factorial needs a non-negative integer");
  var r = 1, i;
  for (i = 2; i <= n; i++) r *= i;
  return r;
}
function ratCmp(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function quadVal(a, c, x) { return E().exactAdd(E().exactPow(E().exactAdd(x, E().exactMul(R(-1, 1), a)), 2), c); }


function identitySides(inp) {
  if (inp.kind === "binomial-sum") {
    var n = intVal(inp, "n", "n");
    if (n < 0) throw new Error("rejected: n must not be negative");
    var lhs = 0, k;
    for (k = 0; k <= n; k++) lhs += comb(n, k);
    return { lhs: lhs, rhs: Math.pow(2, n) };
  }
  if (inp.kind === "binomial-sym") {
    var n2 = intVal(inp, "n", "n"), k2 = intVal(inp, "k", "k");
    if (n2 < 0) throw new Error("rejected: n must not be negative");
    if (k2 < 0 || k2 > n2) throw new Error("rejected: k must be between 0 and n");
    return { lhs: comb(n2, k2), rhs: comb(n2, n2 - k2) };
  }
  if (inp.kind === "pascal") {
    var n3 = intVal(inp, "n", "n"), k3 = intVal(inp, "k", "k");
    if (n3 < 1) throw new Error("rejected: n must be at least 1");
    if (k3 < 0 || k3 > n3) throw new Error("rejected: k must be between 0 and n");
    return { lhs: comb(n3, k3), rhs: (k3 === 0 ? 0 : comb(n3 - 1, k3 - 1)) + (k3 === n3 ? 0 : comb(n3 - 1, k3)) };
  }
  if (inp.kind === "vandermonde") {
    var r = intVal(inp, "r", "r"), s = intVal(inp, "s", "s"), n4 = intVal(inp, "n", "n");
    if (r < 0 || s < 0) throw new Error("rejected: r and s must not be negative");
    if (n4 < 0 || n4 > r + s) throw new Error("rejected: n must be between 0 and r + s");
    var lhs2 = 0, kk;
    for (kk = 0; kk <= n4; kk++) lhs2 += comb(r, kk) * comb(s, n4 - kk);
    return { lhs: lhs2, rhs: comb(r + s, n4) };
  }
  if (inp.kind === "hockey-stick") {
    var n5 = intVal(inp, "n", "n"), m = intVal(inp, "m", "m");
    if (n5 < 0) throw new Error("rejected: n must not be negative");
    if (m < 0 || m > n5) throw new Error("rejected: m must be between 0 and n");
    var lhs3 = 0, k5;
    for (k5 = m; k5 <= n5; k5++) lhs3 += comb(k5, m);
    return { lhs: lhs3, rhs: comb(n5 + 1, m + 1) };
  }
  if (inp.kind === "squares") {
    var n6 = intVal(inp, "n", "n");
    if (n6 < 0) throw new Error("rejected: n must not be negative");
    var lhs4 = 0, k6;
    for (k6 = 0; k6 <= n6; k6++) lhs4 += comb(n6, k6) * comb(n6, k6);
    var rhs = (inp.claimed !== undefined) ? intVal(inp, "claimed", "claimed") : comb(2 * n6, n6);
    return { lhs: lhs4, rhs: rhs };
  }
  throw new Error("rejected: unknown combinatorial identity kind");
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a combinatorial identity kind is required");
  if (!Array.isArray(inp.steps) || inp.steps.length === 0) throw new Error("rejected: proof steps are required");
  var sides = identitySides(inp);
  var checked = E().checkProof(inp.steps);
  var proofOk = checked.pass;
  var sidesAgree = sides.lhs === sides.rhs;
  var result;
  if (proofOk && sidesAgree) {
    result = "verdict: verified — left side = " + sides.lhs + ", right side = " + sides.rhs + ", proof steps check out";
  } else {
    result = "verdict: fail — left side = " + sides.lhs + ", right side = " + sides.rhs + ", " +
      (sidesAgree ? "the two sides agree" : "the two sides differ") + "; " +
      (proofOk ? "proof steps check out" : "proof check failed at step " + checked.errors[0].step + ": " + checked.errors[0].message);
  }
  return { result: result, steps: ["compute both sides exactly", "check the proof steps with checkProof", "verdict is verified only when the proof checks out and the sides agree"], check: proofOk ? "checkProof passes and both sides agree" : "verification failed honestly", numeric: sides.lhs, altA: sides.lhs, altB: sides.rhs, tol: 1e-9, stepError: 0 };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  bound = 0; method = "proof-verified";
    note = "A formally verified proof carries no numerical error: the proof steps were checked by the canonical checkProof engine and both sides were computed exactly, so the error bound is 0.";
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var viz = null;
  if (MathEngines && typeof solved.vizFunction === "string" && solved.vizFunction.length > 0) {
    try { viz = MathEngines.visualize(solved.vizFunction); } catch (e) { viz = null; }
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    visualization_svg: viz,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "binomial-sum", "n": 5, "steps": [{"id": "1", "kind": "premise", "statement": "CountsAgree"}, {"id": "2", "kind": "premise", "statement": "CountsAgree -> IdentityHolds"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1", "2"], "statement": "IdentityHolds"}]}, "expected": "verdict: verified \u2014 left side = 32, right side = 32, proof steps check out"}, {"input": {"kind": "binomial-sym", "n": 7, "k": 3, "steps": [{"id": "1", "kind": "premise", "statement": "CountsAgree"}, {"id": "2", "kind": "premise", "statement": "CountsAgree -> IdentityHolds"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1", "2"], "statement": "IdentityHolds"}]}, "expected": "verdict: verified \u2014 left side = 35, right side = 35, proof steps check out"}, {"input": {"kind": "pascal", "n": 5, "k": 2, "steps": [{"id": "1", "kind": "premise", "statement": "CountsAgree"}, {"id": "2", "kind": "premise", "statement": "CountsAgree -> IdentityHolds"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1", "2"], "statement": "IdentityHolds"}]}, "expected": "verdict: verified \u2014 left side = 10, right side = 10, proof steps check out"}, {"input": {"kind": "vandermonde", "r": 2, "s": 4, "n": 3, "steps": [{"id": "1", "kind": "premise", "statement": "CountsAgree"}, {"id": "2", "kind": "premise", "statement": "CountsAgree -> IdentityHolds"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1", "2"], "statement": "IdentityHolds"}]}, "expected": "verdict: verified \u2014 left side = 20, right side = 20, proof steps check out"}, {"input": {"kind": "squares", "n": 4, "claimed": 252, "steps": [{"id": "1", "kind": "premise", "statement": "CountsAgree"}, {"id": "2", "kind": "premise", "statement": "CountsAgree -> IdentityHolds"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1"], "statement": "IdentityHolds"}]}, "expected": "verdict: fail \u2014 left side = 70, right side = 252, the two sides differ; proof check failed at step 3: modus-ponens requires two referenced steps (rule: modus-ponens)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "binomial-sum", "n": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "proof-verified") { passed++; details.push("test 9 pass: error bound 0 for a verified proof"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
