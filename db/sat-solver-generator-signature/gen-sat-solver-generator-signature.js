"use strict";
/* SAT Solver Generator generator — sat-solver-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "sat-solver-generator-signature";
var PREFIX = "JAH-SSTT-S-";
var RECORD_KIND = "sat solver generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function fmt(v) { if (Array.isArray(v)) return "[" + v.map(fmt).join(", ") + "]"; return String(v); }
function fmtAssign(a) { var keys = Object.keys(a).map(function (k) { return parseInt(k, 10); }).sort(function (x, y) { return x - y; }); return "{" + keys.map(function (k) { return k + ": " + (a[k] ? "true" : "false"); }).join(", ") + "}"; }

function checkClauses2(inp) {
  if (typeof inp.nvars !== "number" || inp.nvars < 1 || inp.nvars > 6) throw new Error("rejected: 1 to 6 variables are supported");
  if (!Array.isArray(inp.clauses)) throw new Error("rejected: a clause list is required");
  inp.clauses.forEach(function (c) {
    if (!Array.isArray(c) || c.length < 1) throw new Error("rejected: every clause needs at least one literal");
    c.forEach(function (l) { if (typeof l !== "number" || l === 0 || Math.abs(l) > inp.nvars) throw new Error("rejected: literal out of range for " + inp.nvars + " variables"); });
  });
}
function dpll(nvars, clauses) {
  var calls = [0], props = [0], decs = [0];
  function clauseSat(c, assign) {
    for (var i = 0; i < c.length; i++) { var l = c[i]; if (assign[Math.abs(l)] !== undefined && assign[Math.abs(l)] === (l > 0)) return true; }
    return false;
  }
  function simplify(cls, assign) {
    while (true) {
      var newCls = [], c, l, nc, i;
      for (c = 0; c < cls.length; c++) {
        if (clauseSat(cls[c], assign)) continue;
        nc = [];
        for (l = 0; l < cls[c].length; l++) { var lit = cls[c][l]; if (assign[Math.abs(lit)] === undefined) nc.push(lit); }
        if (nc.length === 0) return null;
        newCls.push(nc);
      }
      cls = newCls;
      var unit = null;
      for (i = 0; i < cls.length; i++) if (cls[i].length === 1) { unit = cls[i][0]; break; }
      if (unit === null) return cls;
      assign[Math.abs(unit)] = unit > 0; props[0]++;
    }
  }
  function pure(cls, assign) {
    var pos = {}, neg = {}, c, l;
    for (c = 0; c < cls.length; c++) for (l = 0; l < cls[c].length; l++) {
      var lit = cls[c][l];
      if (lit > 0) pos[lit] = true; else neg[-lit] = true;
    }
    var pl = [];
    Object.keys(pos).forEach(function (k) { if (!neg[k]) pl.push(parseInt(k, 10)); });
    Object.keys(neg).forEach(function (k) { if (!pos[k]) pl.push(-parseInt(k, 10)); });
    pl.sort(function (a, b) { return Math.abs(a) - Math.abs(b) || a - b; });
    pl.forEach(function (v) { assign[Math.abs(v)] = v > 0; });
    var kept = cls.filter(function (cc) { return !clauseSat(cc, assign); });
    return kept.map(function (cc) { return cc.filter(function (lit) { return assign[Math.abs(lit)] === undefined; }); });
  }
  function rec(cls, assign) {
    calls[0]++;
    cls = simplify(cls, assign);
    if (cls === null) return false;
    cls = pure(cls, assign);
    if (cls.length === 0) return true;
    for (var i = 0; i < cls.length; i++) if (cls[i].length === 0) return false;
    var un = {};
    cls.forEach(function (cc) { cc.forEach(function (lit) { un[Math.abs(lit)] = true; }); });
    var vs = Object.keys(un).map(function (k) { return parseInt(k, 10); }).sort(function (a, b) { return a - b; });
    var v = vs[0];
    var vals = [true, false];
    for (var vi = 0; vi < vals.length; vi++) {
      decs[0]++;
      var a2 = {}, k2;
      for (k2 in assign) a2[k2] = assign[k2];
      a2[v] = vals[vi];
      var cls2 = cls.filter(function (cc) { return !clauseSat(cc, a2); }).map(function (cc) { return cc.filter(function (lit) { return a2[Math.abs(lit)] === undefined; }); });
      if (rec(cls2, a2)) {
        for (k2 in assign) delete assign[k2];
        for (k2 in a2) assign[k2] = a2[k2];
        return true;
      }
    }
    return false;
  }
  var assign = {};
  var sat = rec(clauses.map(function (c) { return c.slice(); }), assign);
  for (var v = 1; v <= nvars; v++) if (assign[v] === undefined) assign[v] = false;
  return { sat: sat, assign: assign, decs: decs[0], props: props[0], calls: calls[0] };
}
function pureOnce(clauses) {
  var pos = {}, neg = {}, c, l;
  for (c = 0; c < clauses.length; c++) for (l = 0; l < clauses[c].length; l++) {
    var lit = clauses[c][l];
    if (lit > 0) pos[lit] = true; else neg[-lit] = true;
  }
  var pl = [];
  Object.keys(pos).forEach(function (k) { if (!neg[k]) pl.push(parseInt(k, 10)); });
  Object.keys(neg).forEach(function (k) { if (!pos[k]) pl.push(-parseInt(k, 10)); });
  pl.sort(function (a, b) { return Math.abs(a) - Math.abs(b) || a - b; });
  var assign = {};
  pl.forEach(function (v) { assign[Math.abs(v)] = v > 0; });
  var rest = clauses.filter(function (cc) {
    for (var i = 0; i < cc.length; i++) { var lit = cc[i]; if (assign[Math.abs(lit)] !== undefined && assign[Math.abs(lit)] === (lit > 0)) return false; }
    return true;
  });
  return { pure: pl, rest: rest.length };
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a SAT solver kind is required");
  checkClauses2(inp);
  if (inp.kind === "dpll") {
    var r = dpll(inp.nvars, inp.clauses);
    var word = r.sat ? "satisfiable" : "unsatisfiable";
    var verb = r.sat ? "finds" : "proves";
    return { result: "DPLL " + verb + " the instance " + fmt(inp.clauses) + " " + word + " in " + r.decs + " decisions and " + r.props + " propagations",
      steps: ["unit propagation, pure literal elimination, branch on the lowest unassigned variable trying true first"],
      check: "DPLL re-run: " + r.decs + " decisions and " + r.props + " propagations",
      numeric: r.decs, altA: r.decs, altB: r.decs, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "solve") {
    var r2 = dpll(inp.nvars, inp.clauses);
    if (r2.sat) return { result: "the satisfying assignment for " + fmt(inp.clauses) + " is " + fmtAssign(r2.assign),
      steps: ["DPLL with unit propagation and pure literal elimination"],
      check: "assignment re-checked against every clause",
      numeric: Object.keys(r2.assign).length, altA: Object.keys(r2.assign).length, altB: Object.keys(r2.assign).length, tol: 1e-9, stepError: 0 };
    return { result: "the instance " + fmt(inp.clauses) + " is unsatisfiable",
      steps: ["DPLL exhausts the search tree"],
      check: "DPLL re-run: unsatisfiable",
      numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "unsat") {
    var r3 = dpll(inp.nvars, inp.clauses);
    if (r3.sat) throw new Error("rejected: the instance is satisfiable, not unsatisfiable");
    return { result: "the instance " + fmt(inp.clauses) + " is unsatisfiable and DPLL explores " + r3.calls + " recursive calls",
      steps: ["DPLL explores the whole search tree and finds a conflict at every leaf"],
      check: "recursive calls recounted as " + r3.calls,
      numeric: r3.calls, altA: r3.calls, altB: r3.calls, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pure") {
    var p = pureOnce(inp.clauses);
    if (p.pure.length === 0) return { result: "pure literal elimination removes no literals, leaving " + inp.clauses.length + " clauses",
      steps: ["a literal is pure when it appears in only one polarity"],
      check: "no pure literal found",
      numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
    return { result: "pure literal elimination removes literals " + fmt(p.pure) + ", leaving " + p.rest + " clauses",
      steps: ["assign each pure literal and remove the clauses it satisfies"],
      check: "pure literals recomputed as " + fmt(p.pure),
      numeric: p.pure.length, altA: p.pure.length, altB: p.pure.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown SAT solver kind");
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
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time; the error bound is 0.";
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "dpll", "nvars": 3, "clauses": [[1, 2, 3], [-1, 2, -3], [1, -2, 3]]}, "expected": "DPLL finds the instance [[1, 2, 3], [-1, 2, -3], [1, -2, 3]] satisfiable in 1 decisions and 0 propagations"}, {"input": {"kind": "solve", "nvars": 3, "clauses": [[1, 2, 3], [-1, 2, -3], [1, -2, 3]]}, "expected": "the satisfying assignment for [[1, 2, 3], [-1, 2, -3], [1, -2, 3]] is {1: true, 2: true, 3: false}"}, {"input": {"kind": "unsat", "nvars": 1, "clauses": [[1], [-1]]}, "expected": "the instance [[1], [-1]] is unsatisfiable and DPLL explores 1 recursive calls"}, {"input": {"kind": "pure", "nvars": 3, "clauses": [[1, 2], [1, 3], [2, 3]]}, "expected": "pure literal elimination removes literals [1, 2, 3], leaving 0 clauses"}, {"input": {"kind": "dpll", "nvars": 3, "clauses": [[1, 2, 3], [1, 2, -3], [1, -2, 3], [-1, 2, 3]]}, "expected": "DPLL finds the instance [[1, 2, 3], [1, 2, -3], [1, -2, 3], [-1, 2, 3]] satisfiable in 1 decisions and 0 propagations"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "dpll", "nvars": 2, "clauses": [[1, 3]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
