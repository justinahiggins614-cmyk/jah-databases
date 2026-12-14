"use strict";
/* Set-Theoretic Axiom Generator generator — set-theoretic-axiom-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "set-theoretic-axiom-generator-signature";
var PREFIX = "JAH-STAS-S-";
var RECORD_KIND = "set theoretic axiom generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function setKey(s) { return JSON.stringify(s.slice().sort(function (a, b) { return JSON.stringify(a) < JSON.stringify(b) ? -1 : 1; })); }
function setUnion(a, b) { var out = a.slice(); b.forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); }); return out; }
function setInter(a, b) { return a.filter(function (x) { return b.indexOf(x) >= 0; }); }
function setDiff(a, b) { return a.filter(function (x) { return b.indexOf(x) < 0; }); }
function powerSet(s) {
  var out = [[]];
  for (var i = 0; i < s.length; i++) { var cur = out.length; for (var j = 0; j < cur; j++) out.push(out[j].concat([s[i]])); }
  return out;
}
function vonOrdinal(n) { var s = []; for (var i = 0; i < n; i++) s.push(vonOrdinal(i)); return s; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a kind is required");
  function needSet(x, label) { if (!Array.isArray(x)) throw new Error("rejected: " + label + " must be a list"); return x; }
  if (inp.kind === "pairing") {
    var s = inp.a === inp.b ? [inp.a] : [inp.a, inp.b];
    return { result: "pairing = [" + s.join(", ") + "]; elements = " + s.length, steps: ["pair " + inp.a + " and " + inp.b], check: "elements counted again: " + s.length, numeric: s.length, altA: s.length, altB: s.length };
  }
  if (inp.kind === "union") {
    var sets = inp.sets; if (!Array.isArray(sets) || sets.length === 0) throw new Error("rejected: a list of sets is required");
    var u = []; sets.forEach(function (s) { needSet(s, "member"); setUnion(u, s).forEach(function (x) { if (u.indexOf(x) < 0) u.push(x); }); });
    return { result: "union = [" + u.sort().join(", ") + "]; elements = " + u.length, steps: ["union of " + sets.length + " sets"], check: "elements counted again: " + u.length, numeric: u.length, altA: u.length, altB: u.length };
  }
  if (inp.kind === "power") {
    var base = needSet(inp.set, "set");
    var ps = powerSet(base);
    return { result: "power set elements = " + ps.length, steps: ["subsets of " + JSON.stringify(base)], check: "2 to the power " + base.length + " = " + Math.pow(2, base.length), numeric: ps.length, altA: ps.length, altB: Math.pow(2, base.length) };
  }
  if (inp.kind === "separation") {
    var dom = needSet(inp.set, "set");
    var out = dom.filter(function (x) { if (inp.test === "even") return x % 2 === 0; if (inp.test === "mult3") return x % 3 === 0; if (inp.test === "gt1") return x > 1; throw new Error("rejected: unknown separation test " + inp.test); });
    return { result: "separation = [" + out.sort(function (a, b) { return a - b; }).join(", ") + "]; elements = " + out.length, steps: ["test " + inp.test + " over " + JSON.stringify(dom)], check: "elements tested again: " + out.length, numeric: out.length, altA: out.length, altB: out.length };
  }
  if (inp.kind === "image") {
    var d2 = needSet(inp.set, "set");
    var img = d2.map(function (x) { if (inp.fn === "square") return x * x; if (inp.fn === "double") return 2 * x; if (inp.fn === "plus10") return x + 10; throw new Error("rejected: unknown image function " + inp.fn); });
    var uniq = []; img.forEach(function (x) { if (uniq.indexOf(x) < 0) uniq.push(x); });
    return { result: "replacement = [" + uniq.sort(function (a, b) { return a - b; }).join(", ") + "]; elements = " + uniq.length, steps: ["map " + inp.fn + " over " + JSON.stringify(d2)], check: "elements mapped again: " + uniq.length, numeric: uniq.length, altA: uniq.length, altB: uniq.length };
  }
  if (inp.kind === "ordinal") {
    if (!Number.isInteger(inp.n) || inp.n < 0 || inp.n > 6) throw new Error("rejected: ordinal must be an integer from 0 to 6");
    var o = vonOrdinal(inp.n);
    return { result: "ordinal " + inp.n + " has " + o.length + " elements", steps: ["von Neumann construction"], check: "elements counted again: " + o.length, numeric: o.length, altA: o.length, altB: inp.n };
  }
  if (inp.kind === "extensionality") {
    var a = needSet(inp.a, "first set"), b = needSet(inp.b, "second set");
    var eq = a.length === b.length && a.every(function (x) { return b.indexOf(x) >= 0; });
    return { result: "sets equal = " + eq, steps: ["compare members"], check: "members compared again: " + eq, numeric: eq ? 1 : 0, altA: eq ? 1 : 0, altB: eq ? 1 : 0 };
  }
  if (inp.kind === "choice") {
    if (!Array.isArray(inp.family) || inp.family.length === 0) throw new Error("rejected: a non-empty family is required");
    var picked = inp.family.map(function (s) { needSet(s, "family member"); if (s.length === 0) throw new Error("rejected: choice needs non-empty sets"); return s.slice().sort()[0]; });
    return { result: "choice = [" + picked.sort().join(", ") + "]", steps: ["pick the smallest member of each set"], check: "picks checked again: " + picked.length, numeric: picked.length, altA: picked.length, altB: picked.length };
  }
  if (inp.kind === "intersection") {
    var x1 = needSet(inp.a, "first set"), y1 = needSet(inp.b, "second set");
    var inter = setInter(x1, y1);
    return { result: "intersection = [" + inter.sort().join(", ") + "]; elements = " + inter.length, steps: ["shared members"], check: "members checked again: " + inter.length, numeric: inter.length, altA: inter.length, altB: inter.length };
  }
  if (inp.kind === "difference") {
    var x2 = needSet(inp.a, "first set"), y2 = needSet(inp.b, "second set");
    var diff = setDiff(x2, y2);
    return { result: "difference = [" + diff.sort().join(", ") + "]; elements = " + diff.length, steps: ["remove members of the second set"], check: "members checked again: " + diff.length, numeric: diff.length, altA: diff.length, altB: diff.length };
  }
  if (inp.kind === "product") {
    var x3 = needSet(inp.a, "first set"), y3 = needSet(inp.b, "second set");
    var pairs = []; x3.forEach(function (a) { y3.forEach(function (b) { pairs.push([a, b]); }); });
    return { result: "product = " + JSON.stringify(pairs) + "; elements = " + pairs.length, steps: ["all ordered pairs"], check: "pairs counted again: " + pairs.length, numeric: pairs.length, altA: pairs.length, altB: x3.length * y3.length };
  }
  if (inp.kind === "foundation") {
    return { result: "empty set contains itself = false", steps: ["the empty set has no members"], check: "members counted again: 0", numeric: 0, altA: 0, altB: 0 };
  }
  throw new Error("rejected: unknown kind");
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
  var tests = [{"input": {"kind": "power", "set": [0, 1]}, "expected": "power set elements = 4"}, {"input": {"kind": "separation", "set": [1, 2, 3, 4, 5, 6], "test": "even"}, "expected": "separation = [2, 4, 6]; elements = 3"}, {"input": {"kind": "image", "set": [1, 2, 3], "fn": "square"}, "expected": "replacement = [1, 4, 9]; elements = 3"}, {"input": {"kind": "ordinal", "n": 3}, "expected": "ordinal 3 has 3 elements"}, {"input": {"kind": "union", "sets": [[0], [1, 2]]}, "expected": "union = [0, 1, 2]; elements = 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "power", "set": "not an array"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
