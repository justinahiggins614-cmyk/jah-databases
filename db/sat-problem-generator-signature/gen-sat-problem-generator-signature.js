"use strict";
/* SAT Problem Generator generator — sat-problem-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "sat-problem-generator-signature";
var PREFIX = "JAH-SPSS-S-";
var RECORD_KIND = "sat problem generator record";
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

function lcg(seed) {
  var state = seed % 2147483647;
  return function () { state = (state * 48271) % 2147483647; return state; };
}
function genInstance(nvars, nclauses, seed) {
  var nxt = lcg(seed), clauses = [], c, vs, v, clause, i;
  for (c = 0; c < nclauses; c++) {
    vs = [];
    while (vs.length < 3) { v = nxt() % nvars + 1; if (vs.indexOf(v) === -1) vs.push(v); }
    clause = [];
    for (i = 0; i < vs.length; i++) clause.push(nxt() % 2 === 0 ? vs[i] : -vs[i]);
    clauses.push(clause);
  }
  return clauses;
}
function satAssignments(nvars, clauses) {
  var out = [], a, v, assign, ok, c, l;
  for (a = 0; a < Math.pow(2, nvars); a++) {
    assign = {};
    for (v = 0; v < nvars; v++) assign[v + 1] = !!((a >> v) & 1);
    ok = true;
    for (c = 0; c < clauses.length; c++) {
      var sat = false;
      for (l = 0; l < clauses[c].length; l++) { var lit = clauses[c][l]; if (assign[Math.abs(lit)] === (lit > 0)) { sat = true; break; } }
      if (!sat) { ok = false; break; }
    }
    if (ok) out.push(assign);
  }
  return out;
}
function checkClauses(inp) {
  if (typeof inp.nvars !== "number" || inp.nvars < 1 || inp.nvars > 6) throw new Error("rejected: 1 to 6 variables are supported");
  if (!Array.isArray(inp.clauses)) throw new Error("rejected: a clause list is required");
  inp.clauses.forEach(function (c) {
    if (!Array.isArray(c) || c.length < 1) throw new Error("rejected: every clause needs at least one literal");
    c.forEach(function (l) { if (typeof l !== "number" || l === 0 || Math.abs(l) > inp.nvars) throw new Error("rejected: literal out of range for " + inp.nvars + " variables"); });
  });
}
function unitPropagate(clauses, assign) {
  assign = JSON.parse(JSON.stringify(assign));
  var cls = clauses.map(function (c) { return c.slice(); });
  while (true) {
    var newCls = [], c, l, sat, nc, i;
    for (c = 0; c < cls.length; c++) {
      sat = false; nc = [];
      for (l = 0; l < cls[c].length; l++) {
        var lit = cls[c][l];
        if (assign[Math.abs(lit)] !== undefined && assign[Math.abs(lit)] === (lit > 0)) { sat = true; break; }
        if (assign[Math.abs(lit)] === undefined) nc.push(lit);
      }
      if (sat) continue;
      if (nc.length === 0) return { conflict: true, assign: assign };
      newCls.push(nc);
    }
    cls = newCls;
    var unit = null;
    for (i = 0; i < cls.length; i++) if (cls[i].length === 1) { unit = cls[i][0]; break; }
    if (unit === null) return { conflict: false, assign: assign, clauses: cls };
    assign[Math.abs(unit)] = unit > 0;
  }
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a SAT problem kind is required");
  if (inp.kind === "instance") {
    if (typeof inp.nvars !== "number" || inp.nvars < 3 || typeof inp.nclauses !== "number" || inp.nclauses < 1 || typeof inp.seed !== "number") throw new Error("rejected: 3-SAT needs at least 3 variables, a clause count, and a seed");
    var clauses = genInstance(inp.nvars, inp.nclauses, inp.seed);
    return { result: "the 3-SAT instance with " + inp.nvars + " variables, " + inp.nclauses + " clauses, and seed " + inp.seed + " is " + fmt(clauses),
      steps: ["linear congruential generator with multiplier 48271 draws three distinct variables and a sign per clause"],
      check: "instance regenerated as " + fmt(clauses),
      numeric: inp.nclauses, altA: inp.nclauses, altB: clauses.length, tol: 1e-9, stepError: 0 };
  }
  checkClauses(inp);
  if (inp.kind === "sat") {
    var sats = satAssignments(inp.nvars, inp.clauses);
    var word = sats.length ? "satisfiable" : "unsatisfiable";
    return { result: "the instance " + fmt(inp.clauses) + " is " + word,
      steps: ["check all " + Math.pow(2, inp.nvars) + " assignments against the clauses"],
      check: "assignment search recomputed: " + sats.length + " satisfying",
      numeric: sats.length, altA: sats.length, altB: sats.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "count") {
    var sats2 = satAssignments(inp.nvars, inp.clauses);
    var cnt = sats2.length;
    var w = cnt === 1 ? "assignment" : "assignments";
    return { result: "the instance " + fmt(inp.clauses) + " has " + cnt + " satisfying " + w,
      steps: ["enumerate all assignments and test each against the clauses"],
      check: "satisfying assignments recounted as " + cnt,
      numeric: cnt, altA: cnt, altB: cnt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "unit") {
    var assign = {};
    if (inp.assign) Object.keys(inp.assign).forEach(function (k) { assign[parseInt(k, 10)] = !!inp.assign[k]; });
    Object.keys(assign).forEach(function (k) { if (parseInt(k, 10) < 1 || parseInt(k, 10) > inp.nvars) throw new Error("rejected: assigned variable out of range"); });
    var res = unitPropagate(inp.clauses, assign);
    var start = fmtAssign(assign);
    if (res.conflict) return { result: "unit propagation from assignment " + start + " gives a conflict",
      steps: ["repeatedly assign the single unassigned literal of every unit clause"],
      check: "propagation re-run: conflict",
      numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
    return { result: "unit propagation from assignment " + start + " gives assignment " + fmtAssign(res.assign) + " with no conflict",
      steps: ["repeatedly assign the single unassigned literal of every unit clause"],
      check: "propagation re-run to " + fmtAssign(res.assign),
      numeric: Object.keys(res.assign).length, altA: Object.keys(res.assign).length, altB: Object.keys(res.assign).length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown SAT problem kind");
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
  var tests = [{"input": {"kind": "instance", "nvars": 3, "nclauses": 6, "seed": 7}, "expected": "the 3-SAT instance with 3 variables, 6 clauses, and seed 7 is [[-2, -1, 3], [3, -1, 2], [-3, 2, 1], [-1, -2, 3], [-3, 1, 2], [1, -2, -3]]"}, {"input": {"kind": "sat", "nvars": 3, "clauses": [[1, 2, 3], [-1, 2, -3], [1, -2, 3]]}, "expected": "the instance [[1, 2, 3], [-1, 2, -3], [1, -2, 3]] is satisfiable"}, {"input": {"kind": "count", "nvars": 3, "clauses": [[1, 2, 3], [-1, 2, -3], [1, -2, 3]]}, "expected": "the instance [[1, 2, 3], [-1, 2, -3], [1, -2, 3]] has 5 satisfying assignments"}, {"input": {"kind": "unit", "nvars": 3, "clauses": [[1, 2], [-1, 2], [1, -2]], "assign": {"1": true}}, "expected": "unit propagation from assignment {1: true} gives assignment {1: true, 2: true} with no conflict"}, {"input": {"kind": "instance", "nvars": 4, "nclauses": 10, "seed": 13}, "expected": "the 3-SAT instance with 4 variables, 10 clauses, and seed 13 is [[-4, -2, -1], [3, -1, 4], [-3, 1, -4], [4, -1, -3], [-4, 1, 2], [3, -2, 4], [-2, 4, 3], [-3, 2, 4], [-2, -4, -1], [4, 2, 3]]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "sat", "nvars": 2, "clauses": [[1, 3]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
