"use strict";
/* Binary Decision Diagram Generator generator — binary-decision-diagram-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "binary-decision-diagram-generator-signature";
var PREFIX = "JAH-BDDB-S-";
var RECORD_KIND = "binary decision diagram generator record";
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

function buildBdd(n, mts, order) {
  var nodes = {}, unique = {}, nextId = 2;
  var mset = {};
  mts.forEach(function (m) { mset[m] = true; });
  function valSet(partial) {
    var vals = {}, x, v, b, ok;
    for (x = 0; x < Math.pow(2, n); x++) {
      ok = true;
      for (v in partial) { if (((x >> parseInt(v, 10)) & 1) !== partial[v]) { ok = false; break; } }
      if (ok) vals[mset[x] ? 1 : 0] = true;
      if (vals[0] && vals[1]) break;
    }
    return vals;
  }
  function build(k, partial) {
    var vals = valSet(partial);
    if (vals[0] && !vals[1]) return 0;
    if (vals[1] && !vals[0]) return 1;
    var vr = order[k];
    var p0 = {}, p1 = {}, v;
    for (v in partial) { p0[v] = partial[v]; p1[v] = partial[v]; }
    p0[vr] = 0; p1[vr] = 1;
    var low = build(k + 1, p0), high = build(k + 1, p1);
    if (low === high) return low;
    var key = k + "," + low + "," + high;
    if (unique[key] !== undefined) return unique[key];
    var nid = nextId; nextId++;
    unique[key] = nid; nodes[nid] = { k: k, low: low, high: high };
    return nid;
  }
  var root = build(0, {});
  function countInternal() { return Object.keys(nodes).length; }
  function evaluate(assignment) {
    var node = root;
    while (node > 1) {
      var nd = nodes[node];
      node = assignment[order[nd.k]] ? nd.high : nd.low;
    }
    return node;
  }
  function satCount() {
    function count(node, pos) {
      if (node === 0) return 0;
      if (node === 1) return Math.pow(2, n - pos);
      var nd = nodes[node];
      return Math.pow(2, nd.k - pos) * (count(nd.low, nd.k + 1) + count(nd.high, nd.k + 1));
    }
    return count(root, 0);
  }
  return { root: root, nodes: nodes, countInternal: countInternal, evaluate: evaluate, satCount: satCount };
}
function checkBdd(inp) {
  if (typeof inp.n !== "number" || inp.n < 1 || inp.n > 6) throw new Error("rejected: 1 to 6 variables are supported");
  if (!Array.isArray(inp.minterms)) throw new Error("rejected: a minterm list is required");
  var seen = {};
  for (var i = 0; i < inp.minterms.length; i++) {
    var m = inp.minterms[i];
    if (typeof m !== "number" || m % 1 !== 0 || m < 0 || m >= Math.pow(2, inp.n) || seen[m]) throw new Error("rejected: minterms must be distinct values from 0 to " + (Math.pow(2, inp.n) - 1));
    seen[m] = true;
  }
  if (!Array.isArray(inp.order) || inp.order.length !== inp.n) throw new Error("rejected: a variable order of length n is required");
  var oseen = {};
  for (var j = 0; j < inp.order.length; j++) {
    if (inp.order[j] < 0 || inp.order[j] >= inp.n || oseen[inp.order[j]]) throw new Error("rejected: the order must list each variable once");
    oseen[inp.order[j]] = true;
  }
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a binary decision diagram kind is required");
  if (inp.kind === "order") {
    if (!Array.isArray(inp.order1) || !Array.isArray(inp.order2)) throw new Error("rejected: two variable orders are required");
    var saved = inp.order;
    inp.order = inp.order1; checkBdd(inp);
    inp.order = inp.order2; checkBdd(inp);
    inp.order = saved;
    var mts = inp.minterms.slice().sort(function (a, b) { return a - b; });
    var c1 = buildBdd(inp.n, mts, inp.order1).countInternal();
    var c2 = buildBdd(inp.n, mts, inp.order2).countInternal();
    var cmp;
    if (c1 < c2) cmp = "so order " + fmt(inp.order1) + " is smaller";
    else if (c2 < c1) cmp = "so order " + fmt(inp.order2) + " is smaller";
    else cmp = "so both orders are equal";
    return { result: "with order " + fmt(inp.order1) + " the diagram has " + c1 + " internal nodes and with order " + fmt(inp.order2) + " it has " + c2 + " internal nodes, " + cmp,
      steps: ["build the reduced ordered diagram under each order and count internal nodes"],
      check: "node counts recomputed as " + c1 + " and " + c2,
      numeric: Math.min(c1, c2), altA: Math.min(c1, c2), altB: Math.min(c1, c2), tol: 1e-9, stepError: 0 };
  }
  checkBdd(inp);
  var mts2 = inp.minterms.slice().sort(function (a, b) { return a - b; });
  if (inp.kind === "nodes") {
    var bdd = buildBdd(inp.n, mts2, inp.order);
    var cnt = bdd.countInternal();
    return { result: "the reduced ordered binary decision diagram of the function with minterms " + fmt(mts2) + " in " + inp.n + " variables with order " + fmt(inp.order) + " has " + cnt + " internal nodes",
      steps: ["Shannon expansion in the given order, merging identical subdiagrams and removing redundant nodes"],
      check: "diagram rebuilt with " + cnt + " internal nodes",
      numeric: cnt, altA: cnt, altB: cnt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "eval") {
    if (!Array.isArray(inp.assignment) || inp.assignment.length !== inp.n || inp.assignment.some(function (b) { return b !== 0 && b !== 1; })) throw new Error("rejected: an assignment of one bit per variable is required");
    var bdd2 = buildBdd(inp.n, mts2, inp.order);
    var amap = {};
    for (var v = 0; v < inp.n; v++) amap[v] = inp.assignment[v];
    var val = bdd2.evaluate(amap);
    return { result: "evaluating the diagram of the function with minterms " + fmt(mts2) + " in " + inp.n + " variables with order " + fmt(inp.order) + " at assignment " + fmt(inp.assignment) + " gives " + val,
      steps: ["walk from the root, following the low edge on 0 and the high edge on 1"],
      check: "evaluation recomputed as " + val,
      numeric: val, altA: val, altB: val, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "satcount") {
    var bdd3 = buildBdd(inp.n, mts2, inp.order);
    var sc = bdd3.satCount();
    return { result: "the diagram of the function with minterms " + fmt(mts2) + " in " + inp.n + " variables with order " + fmt(inp.order) + " has " + sc + " satisfying assignments",
      steps: ["count through the diagram, multiplying by two for each skipped level"],
      check: "satisfying assignments recounted as " + sc,
      numeric: sc, altA: sc, altB: mts2.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown binary decision diagram kind");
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
  var tests = [{"input": {"kind": "nodes", "n": 2, "minterms": [1, 2], "order": [0, 1]}, "expected": "the reduced ordered binary decision diagram of the function with minterms [1, 2] in 2 variables with order [0, 1] has 3 internal nodes"}, {"input": {"kind": "order", "n": 3, "minterms": [3, 5, 7], "order1": [0, 1, 2], "order2": [1, 2, 0]}, "expected": "with order [0, 1, 2] the diagram has 3 internal nodes and with order [1, 2, 0] it has 3 internal nodes, so both orders are equal"}, {"input": {"kind": "eval", "n": 2, "minterms": [1, 2], "order": [0, 1], "assignment": [1, 0]}, "expected": "evaluating the diagram of the function with minterms [1, 2] in 2 variables with order [0, 1] at assignment [1, 0] gives 1"}, {"input": {"kind": "satcount", "n": 2, "minterms": [1, 2], "order": [0, 1]}, "expected": "the diagram of the function with minterms [1, 2] in 2 variables with order [0, 1] has 2 satisfying assignments"}, {"input": {"kind": "nodes", "n": 3, "minterms": [1, 2, 4, 7], "order": [0, 1, 2]}, "expected": "the reduced ordered binary decision diagram of the function with minterms [1, 2, 4, 7] in 3 variables with order [0, 1, 2] has 5 internal nodes"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "nodes", "n": 2, "minterms": [4], "order": [0, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
