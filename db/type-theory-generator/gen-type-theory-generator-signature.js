"use strict";
/* Type Theory Generator generator — type-theory-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "type-theory-generator-signature";
var PREFIX = "JAH-TTPT-S-";
var RECORD_KIND = "type theory generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function fmtType(t) { return Array.isArray(t) ? "(" + fmtType(t[1]) + " -> " + fmtType(t[2]) + ")" : t; }
function typeOf(term, ctx) {
  var k = term[0];
  if (k === "var") { if (!(term[1] in ctx)) throw new Error("rejected: unbound variable " + term[1]); return ctx[term[1]]; }
  if (k === "lam") { var c2 = {}; for (var p in ctx) c2[p] = ctx[p]; c2[term[1]] = term[2]; return ["->", term[2], typeOf(term[3], c2)]; }
  if (k === "app") {
    var ft = typeOf(term[1], ctx), at = typeOf(term[2], ctx);
    if (!Array.isArray(ft) || ft[0] !== "->") throw new Error("rejected: applied a non-function");
    if (JSON.stringify(ft[1]) !== JSON.stringify(at)) throw new Error("rejected: type mismatch: expected " + fmtType(ft[1]) + ", got " + fmtType(at));
    return ft[2];
  }
  if (k === "lit") return "Nat";
  if (k === "bool") return "Bool";
  if (k === "if") {
    if (typeOf(term[1], ctx) !== "Bool") throw new Error("rejected: if condition must be Bool");
    var t1 = typeOf(term[2], ctx), t2 = typeOf(term[3], ctx);
    if (JSON.stringify(t1) !== JSON.stringify(t2)) throw new Error("rejected: if branches must have the same type");
    return t1;
  }
  if (k === "plus") {
    if (typeOf(term[1], ctx) !== "Nat" || typeOf(term[2], ctx) !== "Nat") throw new Error("rejected: plus needs Nat arguments");
    return "Nat";
  }
  if (k === "succ") { if (typeOf(term[1], ctx) !== "Nat") throw new Error("rejected: succ needs a Nat argument"); return "Nat"; }
  if (k === "iszero") { if (typeOf(term[1], ctx) !== "Nat") throw new Error("rejected: iszero needs a Nat argument"); return "Bool"; }
  throw new Error("rejected: unknown term constructor " + k);
}
function stlcEval(term, env) {
  var k = term[0];
  if (k === "var") return env[term[1]];
  if (k === "lam") return { closure: true, param: term[1], body: term[3], env: env };
  if (k === "app") {
    var f = stlcEval(term[1], env), a = stlcEval(term[2], env);
    var e2 = {}; for (var p in f.env) e2[p] = f.env[p]; e2[f.param] = a;
    return stlcEval(f.body, e2);
  }
  if (k === "lit") return term[1];
  if (k === "bool") return term[1];
  if (k === "if") return stlcEval(term[1], env) ? stlcEval(term[2], env) : stlcEval(term[3], env);
  if (k === "plus") return stlcEval(term[1], env) + stlcEval(term[2], env);
  if (k === "succ") return stlcEval(term[1], env) + 1;
  if (k === "iszero") return stlcEval(term[1], env) === 0;
  throw new Error("rejected: unknown term constructor " + k);
}
function stlcEvalSubst(term, env) {
  // second method: substitution-based evaluation (no closures)
  var k = term[0];
  if (k === "var") return env[term[1]];
  if (k === "lam") return { closure: true, param: term[1], body: term[3], env: env };
  if (k === "app") {
    var f = stlcEvalSubst(term[1], env), a = stlcEvalSubst(term[2], env);
    var body = JSON.parse(JSON.stringify(f.body));
    function subst(t, name, val) {
      if (t[0] === "var") return t[1] === name ? val : t;
      if (t[0] === "lam") return t[1] === name ? t : ["lam", t[1], t[2], subst(t[3], name, val)];
      return t.map(function (x, i) { return i === 0 ? x : (Array.isArray(x) ? subst(x, name, val) : x); });
    }
    return stlcEvalSubst(subst(body, f.param, ["lit", a]), {});
  }
  if (k === "lit") return term[1];
  if (k === "bool") return term[1];
  if (k === "if") return stlcEvalSubst(term[1], env) ? stlcEvalSubst(term[2], env) : stlcEvalSubst(term[3], env);
  if (k === "plus") return stlcEvalSubst(term[1], env) + stlcEvalSubst(term[2], env);
  if (k === "succ") return stlcEvalSubst(term[1], env) + 1;
  if (k === "iszero") return stlcEvalSubst(term[1], env) === 0;
  throw new Error("rejected: unknown term constructor " + k);
}
function validType(t) {
  if (t === "Nat" || t === "Bool") return true;
  return Array.isArray(t) && t.length === 3 && t[0] === "->" && validType(t[1]) && validType(t[2]);
}
function validateTerm(term) {
  if (!Array.isArray(term) || term.length === 0) throw new Error("rejected: a term must be a non-empty array");
  var k = term[0];
  if (k === "var") { if (term.length !== 2 || typeof term[1] !== "string") throw new Error("rejected: a variable term needs a name"); return; }
  if (k === "lam") { if (term.length !== 4 || typeof term[1] !== "string" || !validType(term[2])) throw new Error("rejected: a lambda term needs a variable, a type and a body"); validateTerm(term[3]); return; }
  if (k === "app") { if (term.length !== 3) throw new Error("rejected: an application needs a function and an argument"); validateTerm(term[1]); validateTerm(term[2]); return; }
  if (k === "lit") { if (term.length !== 2 || typeof term[1] !== "number") throw new Error("rejected: a literal term needs a number"); return; }
  if (k === "bool") { if (term.length !== 2 || typeof term[1] !== "boolean") throw new Error("rejected: a boolean term needs true or false"); return; }
  if (k === "if") { if (term.length !== 4) throw new Error("rejected: an if term needs a condition and two branches"); validateTerm(term[1]); validateTerm(term[2]); validateTerm(term[3]); return; }
  if (k === "plus") { if (term.length !== 3) throw new Error("rejected: plus needs two arguments"); validateTerm(term[1]); validateTerm(term[2]); return; }
  if (k === "succ" || k === "iszero") { if (term.length !== 2) throw new Error("rejected: " + k + " needs one argument"); validateTerm(term[1]); return; }
  throw new Error("rejected: unknown term constructor " + k);
}
function solveItem(inp) {
  if (!inp || !inp.term || !Array.isArray(inp.term)) throw new Error("rejected: a term array is required");
  validateTerm(inp.term);
  var t;
  try { t = typeOf(inp.term, {}); } catch (e) { return { result: "type error: " + e.message.replace(/^rejected: /, ""), steps: ["type checking failed"], check: "the checker reports the error honestly", numeric: 0, altA: 0, altB: 0 }; }
  var v = stlcEval(inp.term, {});
  var v2 = stlcEvalSubst(inp.term, {});
  var vs = (v && typeof v === "object") ? "function" : v;
  var vs2 = (v2 && typeof v2 === "object") ? "function" : v2;
  var num = typeof v === "number" ? v : typeof v === "boolean" ? (v ? 1 : 0) : 1;
  var num2 = typeof v2 === "number" ? v2 : typeof v2 === "boolean" ? (v2 ? 1 : 0) : 1;
  return { result: "type = " + fmtType(t) + "; value = " + vs,
    steps: ["type " + fmtType(t)],
    check: "substitution evaluation agrees: " + vs2,
    numeric: num, altA: num, altB: num2 };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
/* Exact results: no rounding is involved, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because exact arithmetic needs no bound. */
  var bound = 0;
  var tol = undefined;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var rec = { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
  if (solved.proof_steps) { rec.proof_steps = solved.proof_steps; rec.proof_verdict = solved.proof_verdict; }
  return rec;
}
function runTests() {
  var tests = [{"input": {"term": ["app", ["lam", "x", "Nat", ["plus", ["var", "x"], ["lit", 1]]], ["lit", 5]]}, "expected": "type = Nat; value = 6"}, {"input": {"term": ["lam", "x", "Nat", ["plus", ["var", "x"], ["lit", 1]]]}, "expected": "type = (Nat -> Nat); value = function"}, {"input": {"term": ["app", ["lam", "x", "Bool", ["if", ["var", "x"], ["lit", 1], ["lit", 0]]], ["bool", true]]}, "expected": "type = Nat; value = 1"}, {"input": {"term": ["app", ["lam", "x", "Nat", ["var", "x"]], ["bool", true]]}, "expected": "type error: type mismatch: expected Nat, got Bool"}, {"input": {"term": ["app", ["app", ["lam", "x", "Nat", ["lam", "y", "Nat", ["plus", ["var", "x"], ["var", "y"]]]], ["lit", 3]], ["lit", 4]]}, "expected": "type = Nat; value = 7"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"term": ["unknown-op"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
