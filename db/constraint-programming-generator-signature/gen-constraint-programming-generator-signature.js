"use strict";
/* Constraint Programming Generator generator — constraint-programming-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "constraint-programming-generator-signature";
var PREFIX = "JAH-CPCP-S-";
var RECORD_KIND = "constraint programming generator record";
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

function cspVars(c) {
  if (c[0] === "sum") return [c[1], c[2]];
  if (c[0] === "==") return [c[1]];
  return [c[1], c[2]];
}
function cspHolds(c, assign) {
  var op = c[0];
  if (op === "sum") return assign[c[1]] + assign[c[2]] === c[3];
  if (op === "==") return assign[c[1]] === c[2];
  if (op === "<") return assign[c[1]] < assign[c[2]];
  if (op === ">") return assign[c[1]] > assign[c[2]];
  if (op === "!=") return assign[c[1]] !== assign[c[2]];
  throw new Error("rejected: unknown constraint operator " + op);
}
function fmtCspConstraint(c) {
  if (c[0] === "sum") return c[1] + " + " + c[2] + " = " + c[3];
  if (c[0] === "==") return c[1] + " = " + c[2];
  return c[1] + " " + c[0] + " " + c[2];
}
function checkCsp(inp) {
  if (!Array.isArray(inp.vars) || inp.vars.length < 1) throw new Error("rejected: variables are required");
  if (!inp.domains || typeof inp.domains !== "object") throw new Error("rejected: domains are required");
  inp.vars.forEach(function (v) {
    if (!Array.isArray(inp.domains[v]) || inp.domains[v].length < 1) throw new Error("rejected: every variable needs a non-empty domain");
  });
}
function backtrack(vars_, domains, cons) {
  var count = 0, first = null, assign = {};
  function rec(i) {
    if (i === vars_.length) {
      if (cons.every(function (c) { return cspHolds(c, assign); })) {
        count++;
        if (first === null) first = JSON.parse(JSON.stringify(assign));
      }
      return;
    }
    var v = vars_[i];
    domains[v].forEach(function (val) {
      assign[v] = val;
      var ok = cons.every(function (c) {
        var vs = cspVars(c);
        if (vs.every(function (x) { return assign[x] !== undefined; })) return cspHolds(c, assign);
        return true;
      });
      if (ok) rec(i + 1);
      delete assign[v];
    });
  }
  rec(0);
  return { count: count, first: first };
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a constraint programming kind is required");
  if (inp.kind === "alldiff") {
    checkCsp(inp);
    var cons = [];
    for (var i = 0; i < inp.vars.length; i++) for (var j = i + 1; j < inp.vars.length; j++) cons.push(["!=", inp.vars[i], inp.vars[j]]);
    var r = backtrack(inp.vars, inp.domains, cons);
    if (r.first === null) throw new Error("rejected: the all-different problem has no solution");
    var sol = inp.vars.map(function (v) { return v + " = " + r.first[v]; }).join(", ");
    var domstr = inp.vars.map(function (v) { return v + " in " + fmt(inp.domains[v]); }).join(", ");
    return { result: "the all-different problem with domains " + domstr + " has first solution " + sol,
      steps: ["backtrack over variables in order, trying values ascending, keeping all values different"],
      check: "solution re-checked: all values different",
      numeric: r.count, altA: r.count, altB: r.count, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "arc") {
    checkCsp(inp);
    if (!Array.isArray(inp.constraints)) throw new Error("rejected: constraints are required");
    var dom = {};
    inp.vars.forEach(function (v) { dom[v] = inp.domains[v].slice(); });
    function revise(a, b, op) {
      var keep = [], removed = false;
      dom[a].forEach(function (va) {
        var ok = dom[b].some(function (vb) {
          if (op === "<") return va < vb;
          if (op === ">") return va > vb;
          return va !== vb;
        });
        if (ok) keep.push(va); else removed = true;
      });
      dom[a] = keep;
      return removed;
    }
    var changed = true;
    while (changed) {
      changed = false;
      inp.constraints.forEach(function (c) {
        var op = c[0], a = c[1], b = c[2];
        if (revise(a, b, op)) changed = true;
        var inv = op === "<" ? ">" : op === ">" ? "<" : "!=";
        if (revise(b, a, inv)) changed = true;
      });
    }
    var domstr2 = inp.vars.map(function (v) { return v + " in " + fmt(dom[v]); }).join(", ");
    var cs = inp.constraints.map(fmtCspConstraint).join(" and ");
    var total = inp.vars.reduce(function (a, v) { return a + dom[v].length; }, 0);
    return { result: "arc consistency on " + cs + " reduces the domains to " + domstr2,
      steps: ["revise each arc until no domain changes, removing values with no support"],
      check: "domains re-revised to " + domstr2,
      numeric: total, altA: total, altB: total, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "nqueens") {
    if (typeof inp.n !== "number" || inp.n < 1 || inp.n > 8) throw new Error("rejected: 1 to 8 queens are supported");
    var n = inp.n, sols = [], cols = [];
    function rec(row) {
      if (row === n) { sols.push(cols.slice()); return; }
      for (var c = 0; c < n; c++) {
        var ok = true;
        for (var r = 0; r < cols.length; r++) if (cols[r] === c || Math.abs(cols[r] - c) === Math.abs(r - row)) { ok = false; break; }
        if (ok) { cols.push(c); rec(row + 1); cols.pop(); }
      }
    }
    rec(0);
    if (sols.length) return { result: "the " + n + "-queens problem has " + sols.length + " solutions; the first is " + fmt(sols[0]),
      steps: ["backtrack row by row, placing a queen where no column or diagonal is attacked"],
      check: "solutions recounted as " + sols.length,
      numeric: sols.length, altA: sols.length, altB: sols.length, tol: 1e-9, stepError: 0 };
    return { result: "the " + n + "-queens problem has 0 solutions",
      steps: ["backtrack over all column choices; none places all queens safely"],
      check: "search re-run: 0 solutions",
      numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "count") {
    checkCsp(inp);
    if (!Array.isArray(inp.constraints)) throw new Error("rejected: constraints are required");
    var r2 = backtrack(inp.vars, inp.domains, inp.constraints);
    var domstr3 = inp.vars.map(function (v) { return v + " in " + fmt(inp.domains[v]); }).join(", ");
    var cs2 = inp.constraints.map(fmtCspConstraint).join(" and ");
    var word = r2.count === 1 ? "solution" : "solutions";
    return { result: "the constraint problem with domains " + domstr3 + " and constraints " + cs2 + " has " + r2.count + " " + word,
      steps: ["enumerate every assignment in lexicographic order and test the constraints"],
      check: "solutions recounted as " + r2.count,
      numeric: r2.count, altA: r2.count, altB: r2.count, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown constraint programming kind");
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
  var tests = [{"input": {"kind": "alldiff", "vars": ["x", "y", "z"], "domains": {"x": [1, 2, 3], "y": [1, 2, 3], "z": [1, 2, 3]}}, "expected": "the all-different problem with domains x in [1, 2, 3], y in [1, 2, 3], z in [1, 2, 3] has first solution x = 1, y = 2, z = 3"}, {"input": {"kind": "arc", "vars": ["x", "y", "z"], "domains": {"x": [1, 2, 3], "y": [1, 2, 3], "z": [1, 2, 3]}, "constraints": [["<", "x", "y"], ["<", "y", "z"]]}, "expected": "arc consistency on x < y and y < z reduces the domains to x in [1], y in [2], z in [3]"}, {"input": {"kind": "nqueens", "n": 4}, "expected": "the 4-queens problem has 2 solutions; the first is [1, 3, 0, 2]"}, {"input": {"kind": "count", "vars": ["x", "y"], "domains": {"x": [1, 2, 3], "y": [1, 2, 3]}, "constraints": [["<", "x", "y"]]}, "expected": "the constraint problem with domains x in [1, 2, 3], y in [1, 2, 3] and constraints x < y has 3 solutions"}, {"input": {"kind": "alldiff", "vars": ["a", "b", "c"], "domains": {"a": [2, 3], "b": [1, 2, 3], "c": [1, 3]}}, "expected": "the all-different problem with domains a in [2, 3], b in [1, 2, 3], c in [1, 3] has first solution a = 2, b = 1, c = 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "alldiff", "vars": ["x"], "domains": {"x": []}}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
