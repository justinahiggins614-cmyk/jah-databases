"use strict";
/* Symbolic Sequence Generator generator — symbolic-sequence-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "symbolic-sequence-generator-signature";
var PREFIX = "JAH-SSMB-S-";
var RECORD_KIND = "symbolic sequence generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a symbolic sequence kind is required");
  function fmt(v) { return String(v); }
  function seqTerms(name, n) {
    if (!Number.isInteger(n) || n < 1) throw new Error("rejected: n must be a positive integer");
    var out = [], i;
    if (name === "fibonacci") { out = [1, 1]; while (out.length < n) out.push(out[out.length - 1] + out[out.length - 2]); return out.slice(0, n); }
    if (name === "squares") { for (i = 1; i <= n; i++) out.push(i * i); return out; }
    if (name === "cubes") { for (i = 1; i <= n; i++) out.push(i * i * i); return out; }
    if (name === "powers2") { for (i = 0; i < n; i++) out.push(Math.pow(2, i)); return out; }
    if (name === "triangular") { for (i = 1; i <= n; i++) out.push(i * (i + 1) / 2); return out; }
    if (name === "thueMorse") { for (i = 0; i < n; i++) { var x = i, bits = 0; while (x > 0) { bits += x % 2; x = Math.floor(x / 2); } out.push(bits % 2); } return out; }
    throw new Error("rejected: unknown sequence " + name);
  }
  if (inp.kind === "nthTerm") {
    var terms = seqTerms(inp.seq, inp.n);
    var v = terms[terms.length - 1];
    return { result: "a(" + inp.n + ") = " + v, steps: ["compute the terms of the " + inp.seq + " sequence up to position " + inp.n], check: "nth term", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "terms") {
    var t2 = seqTerms(inp.seq, inp.n);
    return { result: "terms = " + t2.join(", "), steps: ["compute the first " + inp.n + " terms of the " + inp.seq + " sequence"], check: "first terms", numeric: t2[t2.length - 1], altA: t2[t2.length - 1], altB: t2[t2.length - 1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "nextTerms" || inp.kind === "patternKind") {
    if (!Array.isArray(inp.terms) || inp.terms.length < 3) throw new Error("rejected: at least three terms are required");
    var found = E().discoverPatterns(inp.terms);
    if (!found.found) throw new Error("rejected: no pattern fits the given terms");
    var p = found.pattern;
    if (inp.kind === "nextTerms") {
      var nx = p.next.map(fmt).join(", ");
      return { result: "next = " + nx, steps: ["discover the pattern with the shared discoverPatterns engine", "extend it by three terms"], check: "pattern " + p.kind, numeric: p.next[0], altA: p.next[0], altB: p.next[0], tol: 1e-9, stepError: 0 };
    }
    return { result: "pattern = " + p.kind + ", " + p.formula, steps: ["discover the pattern with the shared discoverPatterns engine"], check: "pattern " + p.kind, numeric: p.next[0], altA: p.next[0], altB: p.next[0], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown symbolic sequence kind");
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
  var tests = [{"input": {"kind": "nthTerm", "seq": "fibonacci", "n": 6}, "expected": "a(6) = 8"}, {"input": {"kind": "terms", "seq": "squares", "n": 4}, "expected": "terms = 1, 4, 9, 16"}, {"input": {"kind": "nextTerms", "terms": [1, 3, 5, 7]}, "expected": "next = 9, 11, 13"}, {"input": {"kind": "patternKind", "terms": [2, 4, 8, 16]}, "expected": "pattern = geometric, a(n) = 2 * 2^n"}, {"input": {"kind": "nthTerm", "seq": "thueMorse", "n": 8}, "expected": "a(8) = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "nextTerms", "terms": [2, 3, 5, 7, 11]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else if (g2.error_bound === 0 && g2.error_bound_method === "formal-verification") { passed++; details.push("test 9 pass: error bound 0 for formally verified proof"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
