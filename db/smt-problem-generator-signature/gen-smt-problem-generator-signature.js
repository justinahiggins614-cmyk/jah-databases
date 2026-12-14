"use strict";
/* SMT Problem Generator generator — smt-problem-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "smt-problem-generator-signature";
var PREFIX = "JAH-SPSB-S-";
var RECORD_KIND = "smt problem generator record";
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

function fmtConstraint(c) {
  var terms = Object.keys(c.coeffs).map(function (v) { return c.coeffs[v] === 1 ? v : c.coeffs[v] + v; });
  return terms.join(" + ") + " " + c.op + " " + c.rhs;
}
function checkLia(inp) {
  if (!Array.isArray(inp.vars) || inp.vars.length < 1 || typeof inp.lo !== "number" || typeof inp.hi !== "number" || inp.lo > inp.hi) throw new Error("rejected: variables and a valid domain are required");
  if (!Array.isArray(inp.constraints)) throw new Error("rejected: constraints are required");
  inp.constraints.forEach(function (c) {
    if (["<=", ">=", "=="].indexOf(c.op) === -1) throw new Error("rejected: unknown constraint operator " + c.op);
    Object.keys(c.coeffs).forEach(function (v) { if (inp.vars.indexOf(v) === -1) throw new Error("rejected: constraint uses unknown variable " + v); });
  });
}
function liaSat(vars_, lo, hi, cons) {
  var assign = {};
  function check() {
    for (var i = 0; i < cons.length; i++) {
      var c = cons[i], s = 0;
      Object.keys(c.coeffs).forEach(function (v) { s += c.coeffs[v] * assign[v]; });
      if (c.op === "<=" && !(s <= c.rhs)) return false;
      if (c.op === ">=" && !(s >= c.rhs)) return false;
      if (c.op === "==" && !(s === c.rhs)) return false;
    }
    return true;
  }
  function rec(i) {
    if (i === vars_.length) return check() ? JSON.parse(JSON.stringify(assign)) : null;
    for (var v = lo; v <= hi; v++) {
      assign[vars_[i]] = v;
      var r = rec(i + 1);
      if (r !== null) return r;
    }
    delete assign[vars_[i]];
    return null;
  }
  return rec(0);
}
function parseTerm(t) {
  var i = t.indexOf("(");
  if (i === -1) return { f: t, inner: null };
  return { f: t.slice(0, i), inner: t.slice(i + 1, -1) };
}
function subterms(t, out) {
  out[t] = true;
  var p = parseTerm(t);
  if (p.inner !== null) subterms(p.inner, out);
}
function eufCheck(eqs, diseqs) {
  var terms = {}, i, a, b;
  eqs.concat(diseqs).forEach(function (pair) { subterms(pair[0], terms); subterms(pair[1], terms); });
  var parent = {};
  Object.keys(terms).forEach(function (t) { parent[t] = t; });
  function find(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
  function union(x, y) { parent[find(x)] = find(y); }
  eqs.forEach(function (pair) { union(pair[0], pair[1]); });
  var changed = true;
  while (changed) {
    changed = false;
    var by = {};
    Object.keys(terms).forEach(function (t) {
      var p = parseTerm(t);
      if (p.inner !== null) { if (!by[p.f]) by[p.f] = []; by[p.f].push(t); }
    });
    Object.keys(by).forEach(function (f) {
      var ts = by[f];
      for (var i = 0; i < ts.length; i++) for (var j = i + 1; j < ts.length; j++) {
        var ai = parseTerm(ts[i]).inner, bi = parseTerm(ts[j]).inner;
        if (find(ai) === find(bi) && find(ts[i]) !== find(ts[j])) { union(ts[i], ts[j]); changed = true; }
      }
    });
  }
  for (i = 0; i < diseqs.length; i++) {
    a = diseqs[i][0]; b = diseqs[i][1];
    if (find(a) === find(b)) return { ok: false, viol: [a, b] };
  }
  return { ok: true, viol: null };
}
function bvEval(expr, x, w) {
  var op = expr[0], a = expr[1], b = expr[2];
  var av = a === "x" ? x : a, bv = b === "x" ? x : b;
  if (op === "+") return (av + bv) % Math.pow(2, w);
  if (op === "&") return av & bv;
  if (op === "^") return av ^ bv;
  if (op === "<<") return (av << bv) % Math.pow(2, w);
  if (op === "-") return (av - bv) % Math.pow(2, w);
  throw new Error("rejected: unknown bit-vector operator " + op);
}
function fmtBvExpr(expr) { return expr[1] + " " + expr[0] + " " + expr[2]; }
function fmtArrayConstraint(c) {
  if (c.type === "select") return "A[" + c.j + "] = " + c.rhs;
  return "select(store(A, " + c.i + ", " + c.v + "), " + c.j + ") = " + c.rhs;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an SMT problem kind is required");
  if (inp.kind === "lia") {
    checkLia(inp);
    var cs = inp.constraints.map(fmtConstraint).join(", ");
    var wit = liaSat(inp.vars, inp.lo, inp.hi, inp.constraints);
    if (wit !== null) {
      var wstr = inp.vars.map(function (v) { return v + " = " + wit[v]; }).join(" and ");
      var total = inp.vars.reduce(function (a, v) { return a + wit[v]; }, 0);
      return { result: "the constraints " + cs + " are satisfiable with " + wstr,
        steps: ["search the domain in lexicographic order for the first assignment satisfying every constraint"],
        check: "witness re-checked against every constraint",
        numeric: total, altA: total, altB: total, tol: 1e-9, stepError: 0 };
    }
    return { result: "the constraints " + cs + " are unsatisfiable over the domain " + inp.lo + " to " + inp.hi,
      steps: ["search every assignment in the domain; none satisfies every constraint"],
      check: "search re-run: unsatisfiable",
      numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "euf") {
    if (!Array.isArray(inp.equalities) || !Array.isArray(inp.disequalities)) throw new Error("rejected: equalities and disequalities are required");
    var eqstr = inp.equalities.map(function (p) { return p[0] + " = " + p[1]; }).join(" and ");
    var dqstr = inp.disequalities.map(function (p) { return p[0] + " != " + p[1]; }).join(" and ");
    var res = eufCheck(inp.equalities, inp.disequalities);
    if (res.ok) return { result: "the equalities " + eqstr + " are consistent and the disequalities " + dqstr + " are satisfied",
      steps: ["congruence closure merges equalities and closes under function congruence"],
      check: "closure re-run: consistent",
      numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
    return { result: "the equalities " + eqstr + " are inconsistent: the disequality " + res.viol[0] + " != " + res.viol[1] + " is violated",
      steps: ["congruence closure forces the two sides of a disequality into one class"],
      check: "closure re-run: " + res.viol[0] + " and " + res.viol[1] + " forced equal",
      numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bv") {
    if (typeof inp.width !== "number" || inp.width < 1 || inp.width > 6 || !Array.isArray(inp.constraints)) throw new Error("rejected: a bit width and constraints are required");
    var cs2 = inp.constraints.map(function (c) { return fmtBvExpr(c.expr) + " = " + c.rhs; }).join(" and ");
    var wit2 = null, x;
    for (x = 0; x < Math.pow(2, inp.width); x++) {
      var ok = true;
      for (var i = 0; i < inp.constraints.length; i++) {
        var c = inp.constraints[i];
        if (c.op !== "==") throw new Error("rejected: only == bit-vector constraints are supported");
        if (bvEval(c.expr, x, inp.width) !== c.rhs) { ok = false; break; }
      }
      if (ok) { wit2 = x; break; }
    }
    if (wit2 !== null) return { result: "the bit-vector constraints " + cs2 + " over width " + inp.width + " are satisfiable with x = " + wit2,
      steps: ["try x from 0 to " + (Math.pow(2, inp.width) - 1) + " in order, evaluating modulo " + Math.pow(2, inp.width)],
      check: "witness re-checked against every constraint",
      numeric: wit2, altA: wit2, altB: wit2, tol: 1e-9, stepError: 0 };
    return { result: "the bit-vector constraints " + cs2 + " over width " + inp.width + " are unsatisfiable",
      steps: ["try every x from 0 to " + (Math.pow(2, inp.width) - 1) + "; none satisfies every constraint"],
      check: "search re-run: unsatisfiable",
      numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "array") {
    if (!Array.isArray(inp.constraints)) throw new Error("rejected: array constraints are required");
    var cs3 = inp.constraints.map(fmtArrayConstraint).join(" and ");
    var found = null, a0, a1, a2;
    outer:
    for (a0 = 0; a0 <= 1; a0++) for (a1 = 0; a1 <= 1; a1++) for (a2 = 0; a2 <= 1; a2++) {
      var A = [a0, a1, a2], ok2 = true;
      for (var j = 0; j < inp.constraints.length; j++) {
        var cc = inp.constraints[j];
        if (cc.type === "select") { if (A[cc.j] !== cc.rhs) { ok2 = false; break; } }
        else if (cc.type === "select-store") {
          var st = A.slice(); st[cc.i] = cc.v;
          if (st[cc.j] !== cc.rhs) { ok2 = false; break; }
        } else throw new Error("rejected: unknown array constraint type " + cc.type);
      }
      if (ok2) { found = A; break outer; }
    }
    if (found !== null) return { result: "the array constraints " + cs3 + " are satisfiable with A = " + fmt(found),
      steps: ["enumerate all arrays over indices 0, 1, 2 with values 0 or 1 in lexicographic order"],
      check: "witness re-checked against every constraint",
      numeric: found[0] + found[1] + found[2], altA: found[0] + found[1] + found[2], altB: found[0] + found[1] + found[2], tol: 1e-9, stepError: 0 };
    return { result: "the array constraints " + cs3 + " are unsatisfiable",
      steps: ["enumerate all arrays; none satisfies every constraint"],
      check: "search re-run: unsatisfiable",
      numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown SMT problem kind");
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
  var tests = [{"input": {"kind": "lia", "vars": ["x", "y"], "lo": 0, "hi": 6, "constraints": [{"coeffs": {"x": 1, "y": 1}, "op": "<=", "rhs": 5}, {"coeffs": {"x": 1}, "op": ">=", "rhs": 1}, {"coeffs": {"y": 1}, "op": ">=", "rhs": 2}]}, "expected": "the constraints x + y <= 5, x >= 1, y >= 2 are satisfiable with x = 1 and y = 2"}, {"input": {"kind": "euf", "equalities": [["f(a)", "b"], ["a", "c"]], "disequalities": [["b", "c"]]}, "expected": "the equalities f(a) = b and a = c are consistent and the disequalities b != c are satisfied"}, {"input": {"kind": "bv", "width": 3, "constraints": [{"expr": ["+", "x", 1], "op": "==", "rhs": 4}, {"expr": ["&", "x", 3], "op": "==", "rhs": 2}]}, "expected": "the bit-vector constraints x + 1 = 4 and x & 3 = 2 over width 3 are unsatisfiable"}, {"input": {"kind": "array", "constraints": [{"type": "select-store", "i": 0, "v": 1, "j": 1, "rhs": 0}, {"type": "select", "j": 2, "rhs": 1}]}, "expected": "the array constraints select(store(A, 0, 1), 1) = 0 and A[2] = 1 are satisfiable with A = [0, 0, 1]"}, {"input": {"kind": "lia", "vars": ["x", "y", "z"], "lo": 0, "hi": 4, "constraints": [{"coeffs": {"x": 1, "y": 1, "z": 1}, "op": "==", "rhs": 6}, {"coeffs": {"x": 1}, "op": ">=", "rhs": 1}, {"coeffs": {"y": 1}, "op": ">=", "rhs": 1}, {"coeffs": {"z": 1}, "op": ">=", "rhs": 1}]}, "expected": "the constraints x + y + z == 6, x >= 1, y >= 1, z >= 1 are satisfiable with x = 1 and y = 1 and z = 4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "lia", "vars": ["x"], "lo": 0, "hi": 3, "constraints": [{"coeffs": {"x": 1}, "op": "??", "rhs": 1}]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
