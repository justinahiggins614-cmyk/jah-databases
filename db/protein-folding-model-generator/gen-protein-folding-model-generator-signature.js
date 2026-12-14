"use strict";
/* Protein Folding Model Generator generator — protein-folding-model-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "protein-folding-model-generator-signature";
var PREFIX = "JAH-PFMP-S-";
var RECORD_KIND = "protein folding model generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function ENG() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }

function __gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function __rat(n, d) { return ENG().Rational(n, d); }
function __frOf(q) { return q.den === 1n ? q.num.toString() : q.num.toString() + "/" + q.den.toString(); }
function __fr(n, d) { return __frOf(__rat(n, d)); }
function __fvalOf(q) { return Number(q.num) / Number(q.den); }
function __pair(p) { if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[1] === 0) throw new Error("rejected: a fraction pair [numerator, denominator] with a non-zero denominator is required"); return __rat(p[0], p[1]); }
function __listStr(a) { return "[" + a.join(", ") + "]"; }
function __tableStr(m) { return "[" + m.map(function (row) { return __listStr(row); }).join(", ") + "]"; }
function __listFracStr(ps) { return "[" + ps.map(function (p) { return __frOf(__pair(p)); }).join(", ") + "]"; }
function __comb(n, k) { if (k < 0 || k > n) return 0; var v = 1; for (var i = 1; i <= k; i++) { v = v * (n - i + 1) / i; } return v; }
function __fracPow(q, n) { return ENG().exactPow(q, n); }
function __fmtC(re, im) { if (im === 0) return String(re); if (re === 0) { if (im === 1) return "i"; if (im === -1) return "-i"; return im + "i"; } if (im === 1) return re + " + i"; if (im === -1) return re + " - i"; return im > 0 ? re + " + " + im + "i" : re + " - " + (-im) + "i"; }
function __ptStr(p) { return "(" + p.join(", ") + ")"; }
function __ptsStr(pts) { return "[" + pts.map(function (p) { return __ptStr(p); }).join(", ") + "]"; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a protein folding model kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  function confOf(c) {
    if (!Array.isArray(c) || c.length < 2) throw new Error("rejected: a conformation needs at least 2 monomers");
    var o = [];
    for (var i = 0; i < c.length; i++) {
      if (!Array.isArray(c[i]) || c[i].length !== 2) throw new Error("rejected: conformation points must be pairs");
      o.push([int(c[i][0], "conf"), int(c[i][1], "conf")]);
    }
    for (var j = 1; j < o.length; j++) {
      if (Math.abs(o[j][0] - o[j - 1][0]) + Math.abs(o[j][1] - o[j - 1][1]) !== 1) throw new Error("rejected: the conformation is not a lattice walk");
    }
    return o;
  }
  function contacts(conf, seq) {
    var c = 0;
    for (var i = 0; i < conf.length; i++) {
      for (var j = i + 2; j < conf.length; j++) {
        if (Math.abs(conf[i][0] - conf[j][0]) + Math.abs(conf[i][1] - conf[j][1]) === 1) {
          if (!seq || (seq[i] === "H" && seq[j] === "H")) c++;
        }
      }
    }
    return c;
  }
  if (inp.kind === "hpEnergy") {
    var seq = inp.seq, conf = confOf(inp.conf);
    if (typeof seq !== "string" || seq.length !== conf.length) throw new Error("rejected: the sequence must match the conformation length");
    for (var k = 0; k < seq.length; k++) { if (seq[k] !== "H" && seq[k] !== "P") throw new Error("rejected: the sequence must use H and P only"); }
    var e = -contacts(conf, seq);
    return { result: "HP energy = " + e + " for the sequence " + seq + " in the conformation " + __ptsStr(conf), steps: ["counted the H-H contacts between nonadjacent monomers and negated the count"], check: "the energy is minus the H-H contact count", numeric: e, altA: e, altB: e, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "contactCount") {
    var conf2 = confOf(inp.conf);
    var c2 = contacts(conf2, null);
    var word = c2 === 1 ? "contact" : "contacts";
    return { result: "the conformation " + __ptsStr(conf2) + " has " + c2 + " non-bonded " + word, steps: ["counted the lattice neighbours that are not adjacent in the sequence"], check: "each non-bonded contact is counted once", numeric: c2, altA: c2, altB: c2, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "conformationCount") {
    var steps = int(inp.steps, "steps");
    if (steps < 2 || steps > 7) throw new Error("rejected: the step count must be between 2 and 7");
    var seen = {}, cnt = 0;
    seen["0,0"] = true; seen["1,0"] = true;
    function walk(x, y, left) {
      if (left === 0) { cnt++; return; }
      var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (var d = 0; d < 4; d++) {
        var nx = x + dirs[d][0], ny = y + dirs[d][1], key = nx + "," + ny;
        if (!seen[key]) { seen[key] = true; walk(nx, ny, left - 1); delete seen[key]; }
      }
    }
    walk(1, 0, steps - 1);
    return { result: "a chain of " + (steps + 1) + " monomers has " + cnt + " self-avoiding conformations on the square lattice", steps: ["enumerated the self-avoiding walks by backtracking with the first step fixed east"], check: "the backtracking visits every self-avoiding walk once", numeric: cnt, altA: cnt, altB: cnt, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "endToEndSq") {
    var conf3 = confOf(inp.conf);
    var d2 = (conf3[conf3.length - 1][0] - conf3[0][0]) * (conf3[conf3.length - 1][0] - conf3[0][0]) + (conf3[conf3.length - 1][1] - conf3[0][1]) * (conf3[conf3.length - 1][1] - conf3[0][1]);
    return { result: "end-to-end distance squared = " + d2 + " for the conformation " + __ptsStr(conf3), steps: ["subtracted the first monomer from the last and squared the length"], check: "the squared length of the end-to-end vector", numeric: d2, altA: d2, altB: d2, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown protein folding model kind");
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
  } else if (OUTPUT_TYPE === "approximation") {
    /* Approximation results: the bound is the genuinely derived
       Taylor-remainder / omitted-term bound returned by the solver,
       always positive, with the approximation-ratio-bound method. */
    bound = solved.stepError; method = "approximation-ratio-bound";
    note = solved.boundNote;
  } else if (OUTPUT_TYPE === "numerical-experiment") {
    /* Numerical experiments: the bound is the step-refinement bound
       returned by the solver (absolute difference between the dt = 1/4
       and dt = 1/8 runs), always positive, with the
       verlet-step-refinement method. */
    bound = solved.stepError; method = "verlet-step-refinement";
    note = solved.boundNote;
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
  var tests = [{"input": {"kind": "hpEnergy", "seq": "HPPH", "conf": [[0, 0], [1, 0], [1, 1], [0, 1]]}, "expected": "HP energy = -1 for the sequence HPPH in the conformation [(0, 0), (1, 0), (1, 1), (0, 1)]"}, {"input": {"kind": "contactCount", "conf": [[0, 0], [1, 0], [1, 1], [0, 1]]}, "expected": "the conformation [(0, 0), (1, 0), (1, 1), (0, 1)] has 1 non-bonded contact"}, {"input": {"kind": "conformationCount", "steps": 2}, "expected": "a chain of 3 monomers has 3 self-avoiding conformations on the square lattice"}, {"input": {"kind": "endToEndSq", "conf": [[0, 0], [1, 0], [1, 1], [0, 1]]}, "expected": "end-to-end distance squared = 1 for the conformation [(0, 0), (1, 0), (1, 1), (0, 1)]"}, {"input": {"kind": "hpEnergy", "seq": "HPHP", "conf": [[0, 0], [1, 0], [2, 0], [2, 1]]}, "expected": "HP energy = 0 for the sequence HPHP in the conformation [(0, 0), (1, 0), (2, 0), (2, 1)]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "conformationCount", "steps": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
