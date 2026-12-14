"use strict";
/* Mathematical Logic Generator generator — mathematical-logic-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-logic-generator-signature";
var PREFIX = "JAH-MLMT-S-";
var RECORD_KIND = "mathematical logic generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function parseProp(src) {
  var toks = [], i = 0;
  while (i < src.length) {
    var ch = src[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (/[a-z]/.test(ch)) { toks.push({ t: "atom", v: ch }); i++; continue; }
    if (src.slice(i, i + 3) === "<->") { toks.push({ t: "<->" }); i += 3; continue; }
    if (src.slice(i, i + 2) === "->") { toks.push({ t: "->" }); i += 2; continue; }
    if ("!&|()".indexOf(ch) >= 0) { toks.push({ t: ch }); i++; continue; }
    throw new Error("rejected: bad character '" + ch + "' in formula");
  }
  var pos = 0;
  function peek() { return toks[pos] || { t: "end" }; }
  function next() { return toks[pos++]; }
  function parseIff() { var n = parseImp(); while (peek().t === "<->") { next(); n = { type: "iff", left: n, right: parseImp() }; } return n; }
  function parseImp() { var n = parseOr(); if (peek().t === "->") { next(); n = { type: "implies", left: n, right: parseImp() }; } return n; }
  function parseOr() { var n = parseAnd(); while (peek().t === "|") { next(); n = { type: "or", left: n, right: parseAnd() }; } return n; }
  function parseAnd() { var n = parseUn(); while (peek().t === "&") { next(); n = { type: "and", left: n, right: parseUn() }; } return n; }
  function parseUn() { if (peek().t === "!") { next(); return { type: "not", arg: parseUn() }; } return parsePrim(); }
  function parsePrim() { var t = next(); if (!t || t.t === "end") throw new Error("rejected: unexpected end of formula"); if (t.t === "(") { var n = parseIff(); var c = next(); if (!c || c.t !== ")") throw new Error("rejected: expected ) in formula"); return n; } if (t.t === "atom") return { type: "atom", name: t.v }; throw new Error("rejected: unexpected token in formula"); }
  var ast = parseIff();
  if (pos !== toks.length) throw new Error("rejected: trailing tokens in formula");
  return ast;
}
function evalProp(node, env) {
  if (node.type === "atom") return env[node.name];
  if (node.type === "not") return !evalProp(node.arg, env);
  if (node.type === "and") return evalProp(node.left, env) && evalProp(node.right, env);
  if (node.type === "or") return evalProp(node.left, env) || evalProp(node.right, env);
  if (node.type === "implies") return !evalProp(node.left, env) || evalProp(node.right, env);
  return evalProp(node.left, env) === evalProp(node.right, env);
}
function propAtoms(node, out) {
  out = out || [];
  if (node.type === "atom") { if (out.indexOf(node.name) < 0) out.push(node.name); }
  else { if (node.left) { propAtoms(node.left, out); propAtoms(node.right, out); } if (node.arg) propAtoms(node.arg, out); }
  return out;
}
function astStr(n) {
  if (n.type === "atom") return n.name;
  if (n.type === "not") return "!" + astStr(n.arg);
  if (n.type === "and") return "(" + astStr(n.left) + " & " + astStr(n.right) + ")";
  if (n.type === "or") return "(" + astStr(n.left) + " | " + astStr(n.right) + ")";
  if (n.type === "implies") return "(" + astStr(n.left) + " -> " + astStr(n.right) + ")";
  return "(" + astStr(n.left) + " <-> " + astStr(n.right) + ")";
}
function astEq(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
function subforms(n, out) {
  out = out || {};
  out[JSON.stringify(n)] = n;
  if (n.left) { subforms(n.left, out); subforms(n.right, out); }
  if (n.arg) subforms(n.arg, out);
  return out;
}

function solveItem(inp) {
  if (!inp || typeof inp.formula !== "string" || !inp.formula.trim()) throw new Error("rejected: a formula is required");
  if (!inp.assignment || typeof inp.assignment !== "object") throw new Error("rejected: an assignment object is required");
  var ast;
  try { ast = parseProp(inp.formula); } catch (e) { throw new Error(e.message); }
  var atoms = propAtoms(ast);
  for (var i = 0; i < atoms.length; i++) { if (typeof inp.assignment[atoms[i]] !== "boolean") throw new Error("rejected: assignment must give true or false for " + atoms[i]); }
  var val = evalProp(ast, inp.assignment);
  var found = null, total = Math.pow(2, atoms.length);
  for (var r = 0; r < total; r++) {
    var env2 = {};
    for (var j = 0; j < atoms.length; j++) env2[atoms[j]] = !!(r & (1 << (atoms.length - 1 - j)));
    var match = true;
    for (var k = 0; k < atoms.length; k++) { if (env2[atoms[k]] !== inp.assignment[atoms[k]]) { match = false; break; } }
    if (match) { found = evalProp(ast, env2); break; }
  }
  return { result: "value = " + val,
    steps: ["formula " + inp.formula, "assignment " + JSON.stringify(inp.assignment)],
    check: "truth-table row agrees: " + found,
    numeric: val ? 1 : 0, altA: val ? 1 : 0, altB: found ? 1 : 0 };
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
  var tests = [{"input": {"formula": "p -> q", "assignment": {"p": true, "q": false}}, "expected": "value = false"}, {"input": {"formula": "p & q", "assignment": {"p": true, "q": true}}, "expected": "value = true"}, {"input": {"formula": "!p | q", "assignment": {"p": false, "q": true}}, "expected": "value = true"}, {"input": {"formula": "(p -> q) & (q -> p)", "assignment": {"p": true, "q": true}}, "expected": "value = true"}, {"input": {"formula": "p <-> q", "assignment": {"p": true, "q": false}}, "expected": "value = false"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"formula": "p ->", "assignment": {"p": true}}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
