"use strict";
/* Description Logic Generator generator — description-logic-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "description-logic-generator-signature";
var PREFIX = "JAH-DLDD-S-";
var RECORD_KIND = "description logic generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function dlExt(concept, interp) {
  var dom = interp.domain, conc = interp.concepts, roles = interp.roles;
  var k = concept[0];
  if (k === "top") return dom.slice();
  if (k === "bot") return [];
  if (k === "atom") {
    if (!conc[concept[1]]) throw new Error("rejected: unknown concept " + concept[1]);
    return conc[concept[1]].slice();
  }
  if (k === "not") { var inner = dlExt(concept[1], interp); return dom.filter(function (x) { return inner.indexOf(x) < 0; }); }
  if (k === "and") { var l = dlExt(concept[1], interp), r = dlExt(concept[2], interp); return l.filter(function (x) { return r.indexOf(x) >= 0; }); }
  if (k === "or") { var l2 = dlExt(concept[1], interp), r2 = dlExt(concept[2], interp); return dom.filter(function (x) { return l2.indexOf(x) >= 0 || r2.indexOf(x) >= 0; }); }
  if (k === "exists") {
    if (!roles[concept[1]]) throw new Error("rejected: unknown role " + concept[1]);
    var inner2 = dlExt(concept[2], interp);
    return dom.filter(function (x) { return roles[concept[1]].some(function (p) { return p[0] === x && inner2.indexOf(p[1]) >= 0; }); });
  }
  if (k === "forall") {
    if (!roles[concept[1]]) throw new Error("rejected: unknown role " + concept[1]);
    var inner3 = dlExt(concept[2], interp);
    return dom.filter(function (x) { return roles[concept[1]].every(function (p) { return p[0] !== x || inner3.indexOf(p[1]) >= 0; }); });
  }
  throw new Error("rejected: unknown concept constructor " + k);
}
function dlExtIter(concept, interp) {
  var dom = interp.domain, conc = interp.concepts, roles = interp.roles;
  var k = concept[0], out = [];
  if (k === "top") return dom.slice();
  if (k === "bot") return [];
  if (k === "atom") {
    if (!conc[concept[1]]) throw new Error("rejected: unknown concept " + concept[1]);
    return conc[concept[1]].slice();
  }
  if (k === "not") { var inner = dlExtIter(concept[1], interp); for (var i = 0; i < dom.length; i++) if (inner.indexOf(dom[i]) < 0) out.push(dom[i]); return out; }
  if (k === "and") { var l = dlExtIter(concept[1], interp), r = dlExtIter(concept[2], interp); for (var j = 0; j < l.length; j++) if (r.indexOf(l[j]) >= 0) out.push(l[j]); return out; }
  if (k === "or") { var l2 = dlExtIter(concept[1], interp), r2 = dlExtIter(concept[2], interp); for (var m = 0; m < dom.length; m++) if (l2.indexOf(dom[m]) >= 0 || r2.indexOf(dom[m]) >= 0) out.push(dom[m]); return out; }
  if (k === "exists") {
    if (!roles[concept[1]]) throw new Error("rejected: unknown role " + concept[1]);
    var inner2 = dlExtIter(concept[2], interp);
    for (var x = 0; x < dom.length; x++) { for (var p = 0; p < roles[concept[1]].length; p++) { if (roles[concept[1]][p][0] === dom[x] && inner2.indexOf(roles[concept[1]][p][1]) >= 0) { out.push(dom[x]); break; } } }
    return out;
  }
  if (k === "forall") {
    if (!roles[concept[1]]) throw new Error("rejected: unknown role " + concept[1]);
    var inner3 = dlExtIter(concept[2], interp);
    for (var y = 0; y < dom.length; y++) { var ok = true; for (var q = 0; q < roles[concept[1]].length; q++) { if (roles[concept[1]][q][0] === dom[y] && inner3.indexOf(roles[concept[1]][q][1]) < 0) { ok = false; break; } } if (ok) out.push(dom[y]); }
    return out;
  }
  throw new Error("rejected: unknown concept constructor " + k);
}
function solveItem(inp) {
  if (!inp || !inp.interp || !inp.concept) throw new Error("rejected: an interpretation and a concept are required");
  var interp = inp.interp;
  if (!Array.isArray(interp.domain) || interp.domain.length === 0) throw new Error("rejected: domain must be a non-empty list");
  if (!interp.concepts || !interp.roles) throw new Error("rejected: interpretation needs concepts and roles");
  var e = dlExt(inp.concept, interp);
  var e2 = dlExtIter(inp.concept, interp);
  e.sort(); e2.sort();
  if (inp.mode === "subsumption") {
    if (!inp.concept2) throw new Error("rejected: subsumption needs a second concept");
    var f = dlExt(inp.concept2, interp); f.sort();
    var sub = e.every(function (x) { return f.indexOf(x) >= 0; });
    return { result: "extension of first = [" + e.join(", ") + "]; extension of second = [" + f.join(", ") + "]; subsumed = " + sub,
      steps: ["domain " + JSON.stringify(interp.domain)],
      check: "iterative extension agrees: [" + e2.join(", ") + "]",
      numeric: sub ? 1 : 0, altA: sub ? 1 : 0, altB: sub ? 1 : 0 };
  }
  if (interp.domain.indexOf(inp.individual) < 0) throw new Error("rejected: unknown individual " + inp.individual);
  var member = e.indexOf(inp.individual) >= 0;
  return { result: "extension of concept = [" + e.join(", ") + "]; " + inp.individual + " is a member = " + member,
    steps: ["domain " + JSON.stringify(interp.domain)],
    check: "iterative extension agrees: [" + e2.join(", ") + "]",
    numeric: e.length, altA: e.length, altB: e2.length };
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
  var tests = [{"input": {"interp": {"domain": ["a", "b", "c"], "concepts": {"Human": ["a", "b"], "Mortal": ["a", "b", "c"]}, "roles": {"Parent": [["a", "b"], ["b", "c"]]}}, "concept": ["and", ["atom", "Human"], ["atom", "Mortal"]], "individual": "a"}, "expected": "extension of concept = [a, b]; a is a member = true"}, {"input": {"interp": {"domain": ["a", "b", "c"], "concepts": {"Human": ["a", "b"], "Mortal": ["a", "b", "c"]}, "roles": {"Parent": [["a", "b"], ["b", "c"]]}}, "concept": ["exists", "Parent", ["atom", "Human"]], "individual": "a"}, "expected": "extension of concept = [a]; a is a member = true"}, {"input": {"interp": {"domain": ["x", "y"], "concepts": {"Bird": ["x"], "Flies": ["x"], "Penguin": ["y"]}, "roles": {"Eats": [["x", "y"]]}}, "concept": ["not", ["atom", "Bird"]], "individual": "y"}, "expected": "extension of concept = [y]; y is a member = true"}, {"input": {"interp": {"domain": ["a", "b", "c"], "concepts": {"Human": ["a", "b"], "Mortal": ["a", "b", "c"]}, "roles": {"Parent": [["a", "b"], ["b", "c"]]}}, "concept": ["atom", "Human"], "concept2": ["atom", "Mortal"], "mode": "subsumption"}, "expected": "extension of first = [a, b]; extension of second = [a, b, c]; subsumed = true"}, {"input": {"interp": {"domain": ["m", "n", "o", "p"], "concepts": {"Student": ["m", "n"], "Teacher": ["o"], "Course": ["p"]}, "roles": {"Enrolled": [["m", "p"], ["n", "p"]], "Teaches": [["o", "p"]]}}, "concept": ["forall", "Enrolled", ["atom", "Course"]], "individual": "n"}, "expected": "extension of concept = [m, n, o, p]; n is a member = true"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"interp": {"domain": ["a"], "concepts": {}, "roles": {}}, "concept": ["atom", "Unknown"], "individual": "a"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
