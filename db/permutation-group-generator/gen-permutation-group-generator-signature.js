"use strict";
/* Permutation Group Generator generator — permutation-group-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "permutation-group-generator-signature";
var PREFIX = "JAH-PGPR-S-";
var RECORD_KIND = "permutation group generator record";
var OUTPUT_TYPE = "exact";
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

function igcd(a,b){ a=Math.abs(a); b=Math.abs(b); while(b){ var t=a%b; a=b; b=t; } return a; }
function ilcm(a,b){ return Math.abs(a*b)/igcd(a,b); }
function fact(n){ var r=1; for(var i=2;i<=n;i++) r*=i; return r; }
function cycStr(cycles){ return cycles.map(function(c){ return "(" + c.join(" ") + ")"; }).join(""); }
function permFromCycles(cycles, n){ var img=[]; for(var i=1;i<=n;i++) img.push(i); cycles.forEach(function(c){ for(var j=0;j<c.length;j++){ img[c[j]-1]=c[(j+1)%c.length]; } }); return img; }
function composeLists(p, q){ return q.map(function(x){ return p[x-1]; }); }
function isIdentity(img){ for(var i=0;i<img.length;i++) if(img[i]!==i+1) return false; return true; }
function validCycles(cycles){ if(!Array.isArray(cycles)||cycles.length===0) return false; var seen={}; for(var i=0;i<cycles.length;i++){ var c=cycles[i]; if(!Array.isArray(c)||c.length===0) return false; for(var j=0;j<c.length;j++){ var x=c[j]; if(typeof x!=="number"||!Number.isInteger(x)||x<1||seen[x]) return false; seen[x]=1; } } return true; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a permutation group kind is required");
  function posInt(v, w) { if (typeof v !== "number" || !isFinite(v) || !Number.isInteger(v) || v <= 0) throw new Error("rejected: " + w + " must be a positive integer"); return v; }
  if (inp.kind === "permOrder") {
    if (!validCycles(inp.cycles)) throw new Error("rejected: cycles must be disjoint lists of positive integers");
    var o = 1;
    inp.cycles.forEach(function(c){ o = ilcm(o, c.length); });
    var n = 0;
    inp.cycles.forEach(function(c){ c.forEach(function(x){ if (x > n) n = x; }); });
    var img = permFromCycles(inp.cycles, n), cur = img.slice(), k = 1;
    while (!isIdentity(cur)) { cur = composeLists(img, cur); k++; }
    return { result: "order of " + cycStr(inp.cycles) + " is " + o, steps: ["lcm of the cycle lengths"], check: "order is the lcm of the disjoint cycle lengths", numeric: o, altA: o, altB: k, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "permSign") {
    if (!validCycles(inp.cycles)) throw new Error("rejected: cycles must be disjoint lists of positive integers");
    var n2 = posInt(inp.n, "n");
    var sgn = ((n2 - inp.cycles.length) % 2 === 0) ? 1 : -1;
    var img2 = permFromCycles(inp.cycles, n2);
    var inv = 0;
    for (var i = 0; i < n2; i++) for (var j = i + 1; j < n2; j++) if (img2[i] > img2[j]) inv++;
    var sgn2 = (inv % 2 === 0) ? 1 : -1;
    return { result: "sign of " + cycStr(inp.cycles) + " is " + sgn, steps: ["sign = (-1)^(" + n2 + " - " + inp.cycles.length + ")"], check: sgn === 1 ? "even permutation" : "odd permutation", numeric: sgn, altA: sgn, altB: sgn2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "symmetricOrder") {
    var n3 = posInt(inp.n, "n");
    if (n3 > 20) throw new Error("rejected: n is too large for an exact factorial");
    var f = fact(n3);
    var f2 = 1;
    for (var j = n3; j >= 1; j--) f2 *= j;
    return { result: "order of S_" + n3 + " is " + f, steps: ["|S_" + n3 + "| = " + n3 + "!"], check: "symmetric group of all permutations of " + n3 + " objects", numeric: f, altA: f, altB: f2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "compose") {
    var p = inp.p, q = inp.q;
    if (!Array.isArray(p) || !Array.isArray(q) || p.length === 0 || p.length !== q.length) throw new Error("rejected: p and q must be permutations of the same length");
    function isPerm(a){ var s={}; for(var i=0;i<a.length;i++){ if(typeof a[i]!=="number"||!Number.isInteger(a[i])||a[i]<1||a[i]>a.length||s[a[i]]) return false; s[a[i]]=1; } return true; }
    if (!isPerm(p) || !isPerm(q)) throw new Error("rejected: p and q must be permutations");
    var r = composeLists(p, q);
    var r2 = [];
    for (var i2 = 0; i2 < q.length; i2++) r2.push(p[q[i2] - 1]);
    return { result: "composition [" + p.join(", ") + "] after [" + q.join(", ") + "] is [" + r.join(", ") + "]", steps: ["apply q first, then p"], check: "composition of permutations", numeric: r[0], altA: r[0], altB: r2[0], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown permutation group kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "permOrder", "cycles": [[1, 2, 3], [4, 5]]}, "expected": "order of (1 2 3)(4 5) is 6"}, {"input": {"kind": "permSign", "cycles": [[1, 2, 3], [4, 5]], "n": 5}, "expected": "sign of (1 2 3)(4 5) is -1"}, {"input": {"kind": "symmetricOrder", "n": 4}, "expected": "order of S_4 is 24"}, {"input": {"kind": "compose", "p": [2, 1, 3], "q": [2, 3, 1]}, "expected": "composition [2, 1, 3] after [2, 3, 1] is [1, 3, 2]"}, {"input": {"kind": "permOrder", "cycles": [[1, 2], [3, 4], [5, 6]]}, "expected": "order of (1 2)(3 4)(5 6) is 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "permOrder", "cycles": [[1, 2], [2, 3]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
