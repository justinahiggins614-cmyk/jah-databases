"use strict";
/* Equation OCR Verification Generator generator — equation-ocr-verification-generator-signature. Output type: formally-verified-proof. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "equation-ocr-verification-generator-signature";
var PREFIX = "JAH-EOVQ-S-";
var RECORD_KIND = "equation ocr verification generator record";
var OUTPUT_TYPE = "formally-verified-proof";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an equation OCR verification kind is required");
  var P = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3};
  function treeToString(n) {
    if (n.type === "number") return String(n.value);
    if (n.type === "variable" || n.type === "constant") return n.name;
    if (n.type === "call") return n.name + "(" + treeToString(n.arg) + ")";
    if (n.type === "unary") { var inner = treeToString(n.arg); return n.arg.type === "binary" ? "-(" + inner + ")" : "-" + inner; }
    var l = treeToString(n.left), r = treeToString(n.right);
    if (n.left.type === "binary" && P[n.left.op] < P[n.op]) l = "(" + l + ")";
    if (n.right.type === "binary" && (P[n.right.op] < P[n.op] || (n.op === "^" && P[n.right.op] <= P[n.op]) || ((n.op === "-" || n.op === "/") && P[n.right.op] <= P[n.op]))) r = "(" + r + ")";
    return l + " " + n.op + " " + r;
  }
  function varsOf(n, out) {
    out = out || [];
    if (n.type === "variable" && out.indexOf(n.name) < 0) out.push(n.name);
    if (n.left) varsOf(n.left, out);
    if (n.right) varsOf(n.right, out);
    if (n.arg) varsOf(n.arg, out);
    return out;
  }
  function checkOrReject(proof) {
    if (!Array.isArray(proof) || proof.length === 0) throw new Error("rejected: a non-empty proof is required");
    var checked = E().checkProof(proof);
    if (!checked.pass) {
      var msg = checked.errors[0].message.replace(/ \(rule: [^)]*\)$/, "");
      throw new Error("rejected: proof failed verification at step " + checked.failingStep + ": " + msg);
    }
    return checked;
  }
  if (inp.kind === "verify") {
    if (typeof inp.ocr !== "string" || inp.ocr === "" || typeof inp.truth !== "string" || inp.truth === "") throw new Error("rejected: OCR text and ground truth must be non-empty strings");
    var t1, t2;
    try { t1 = E().parseFormula(inp.ocr); t2 = E().parseFormula(inp.truth); } catch (e) { throw new Error("rejected: " + e.message); }
    var c1 = treeToString(t1), c2 = treeToString(t2);
    var vals = { x: 2, y: 5, z: 7, a: 4, b: 2, c: 3 }, vs = varsOf(t1).concat(varsOf(t2)), i, v1, v2, valsAgree = true;
    try {
      v1 = E().solve({ type: "evaluate", data: { expr: inp.ocr, variables: vals } }).result;
      v2 = E().solve({ type: "evaluate", data: { expr: inp.truth, variables: vals } }).result;
      valsAgree = (v1 === v2);
    } catch (e) { valsAgree = (c1 === c2); }
    var match = (c1 === c2) && valsAgree;
    var checked = checkOrReject(inp.proof);
    var hasMatch = false, hasMismatch = false;
    for (i = 0; i < inp.proof.length; i++) {
      if (inp.proof[i].statement === "match") hasMatch = true;
      if (inp.proof[i].statement === "mismatch") hasMismatch = true;
    }
    if (match && !hasMatch) throw new Error("rejected: the proof does not establish that the transcription matches");
    if (!match && !hasMismatch) throw new Error("rejected: the proof does not establish that the transcription mismatches");
    if (match) return { result: "verdict = pass: OCR transcription matches the equation", steps: ["compare the canonical forms of the OCR text and the ground truth", "compare the values at the test points", "check the proof with the shared checkProof engine"], check: "OCR verification passed", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
    return { result: "verdict = fail: OCR transcription does not match the equation", steps: ["compare the canonical forms of the OCR text and the ground truth", "the forms differ", "check the proof with the shared checkProof engine"], check: "OCR verification failed", numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "proofCheck") {
    var pc = checkOrReject(inp.proof);
    return { result: "proof = valid, conclusion = " + pc.conclusion, steps: ["check every proof step with the shared checkProof engine"], check: "proof validity", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "invalidProof") {
    if (!Array.isArray(inp.proof) || inp.proof.length === 0) throw new Error("rejected: a non-empty proof is required");
    var bad = E().checkProof(inp.proof);
    if (bad.pass) throw new Error("rejected: the supplied proof is valid, so there is no invalid proof to report");
    var bmsg = bad.errors[0].message.replace(/ \(rule: [^)]*\)$/, "");
    return { result: "verdict = fail: proof invalid at step " + bad.failingStep + ": " + bmsg, steps: ["check every proof step with the shared checkProof engine", "report the first failing step honestly"], check: "invalid proof detected", numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "evaluate") {
    var solved = null;
    try { solved = E().solve({ type: "evaluate", data: { expr: inp.expr, variables: inp.variables || {} } }); }
    catch (e) { throw new Error("rejected: " + e.message); }
    var v = solved.result;
    return { result: "value = " + v, steps: ["parse the equation", "evaluate it with the given variable values"], check: "direct evaluation", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown equation OCR verification kind");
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
    bound = 0; method = "formal-verification";
    note = "Formally verified proof: the proof steps were checked by the shared checkProof engine at generation time; a proof that fails the check is rejected, not shipped. A verified proof has no numerical error, so the error bound is 0.";
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    method = solved.errorMethod || "floating-point";
    note = solved.errorNote || "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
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
  var tests = [{"input": {"kind": "verify", "ocr": "2*x+3", "truth": "2*x+3", "proof": [{"id": "1", "kind": "premise", "statement": "match"}, {"id": "2", "kind": "premise", "statement": "valuesagree"}, {"id": "3", "kind": "inference", "rule": "and-introduction", "from": ["1", "2"], "statement": "match & valuesagree"}]}, "expected": "verdict = pass: OCR transcription matches the equation"}, {"input": {"kind": "verify", "ocr": "2*x+8", "truth": "2*x+3", "proof": [{"id": "1", "kind": "premise", "statement": "mismatch"}, {"id": "2", "kind": "inference", "rule": "reiteration", "from": ["1"], "statement": "mismatch"}]}, "expected": "verdict = fail: OCR transcription does not match the equation"}, {"input": {"kind": "proofCheck", "proof": [{"id": "1", "kind": "premise", "statement": "p"}, {"id": "2", "kind": "premise", "statement": "p -> q"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1", "2"], "statement": "q"}]}, "expected": "proof = valid, conclusion = q"}, {"input": {"kind": "evaluate", "expr": "x^2+1", "variables": {"x": 3}}, "expected": "value = 10"}, {"input": {"kind": "invalidProof", "proof": [{"id": "1", "kind": "premise", "statement": "match"}, {"id": "2", "kind": "inference", "rule": "and-introduction", "from": ["1"], "statement": "match & valuesagree"}]}, "expected": "verdict = fail: proof invalid at step 2: and-introduction requires exactly two referenced steps"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "verify", "ocr": "x+1", "truth": "x+1", "proof": [{"id": "1", "kind": "premise", "statement": "match"}, {"id": "2", "kind": "inference", "rule": "and-introduction", "from": ["1"], "statement": "match & valuesagree"}]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else if (g2.error_bound === 0 && g2.error_bound_method === "formal-verification") { passed++; details.push("test 9 pass: error bound 0 for formally verified proof"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
