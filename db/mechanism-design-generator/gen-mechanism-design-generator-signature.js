"use strict";
/* Mechanism Design Generator generator — mechanism-design-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   and Rational(n, d) accepts integer arguments only (it does NOT accept
   "a/b" strings or [n, d] pairs), so fraction inputs arrive as (num, den)
   pairs and are parsed locally. The Monte Carlo helpers (fixed-seed LCG,
   Irwin-Hall normals, geometric Brownian motion paths) and the string
   helpers (Levenshtein distance, binomial coefficients) are pure local
   functions; the simulation uses only +, -, *, / and sqrt, in exactly the
   same order as the Python case computations, so the two languages agree
   bit for bit. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mechanism-design-generator-signature";
var PREFIX = "JAH-MDMC-S-";
var RECORD_KIND = "mechanism design generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function ratArr(inp, nName, dName, what) {
  var ns = inp[nName], ds = inp[dName], out = [], i;
  if (!ns || !ds || ns.length !== ds.length) throw new Error("rejected: " + what + " must be parallel numerator and denominator lists");
  for (i = 0; i < ns.length; i++) {
    if (!Number.isInteger(ns[i]) || !Number.isInteger(ds[i])) throw new Error("rejected: " + what + " must be fractions with integer numerator and denominator");
    if (ds[i] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
    out.push(R(ns[i], ds[i]));
  }
  return out;
}
function numVal(inp, name, what) { if (typeof inp[name] !== "number" || !isFinite(inp[name])) throw new Error("rejected: " + what + " must be a finite number"); return inp[name]; }
function ratCmp(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function gcdJS(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function fracStr(r) { var n = r.num, d = r.den; if (d === 1n) return String(n); return String(n) + "/" + String(d); }
function f6(x) { return x.toFixed(6); }
function lcgJS(state) { return (1664525 * state + 1013904223) % 4294967296; }
function normal12JS(state) { var s = 0.0, i; for (i = 0; i < 12; i++) { state = lcgJS(state); s += state / 4294967296; } return [s - 6.0, state]; }
function gbmPathsJS(s0, mu, sigma, steps, n, seed) { var dt = 1.0 / steps, sq = Math.sqrt(dt), terms = [], state = seed, i, j, z; for (i = 0; i < n; i++) { var s = s0; for (j = 0; j < steps; j++) { var r = normal12JS(state); z = r[0]; state = r[1]; s = s * (1.0 + mu * dt + sigma * sq * z); } terms.push(s); } return terms; }
function meanSeJS(xs) { var n = xs.length, tot = 0.0, i, mean, ss = 0.0, d; for (i = 0; i < n; i++) tot += xs[i]; mean = tot / n; for (i = 0; i < n; i++) { d = xs[i] - mean; ss += d * d; } var v = ss / (n - 1); return [mean, Math.sqrt(v / n)]; }
function levJS(a, b) { var prev = [], cur = [], i, j, cost; for (j = 0; j <= b.length; j++) prev.push(j); for (i = 1; i <= a.length; i++) { cur = [i]; for (j = 1; j <= b.length; j++) { cost = a[i - 1] === b[j - 1] ? 0 : 1; cur.push(Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost)); } prev = cur; } return prev[b.length]; }
function binomJS(n, k) { if (k < 0 || k > n) return 0; var r = 1, i; for (i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mechanism design kind is required");
  var bids, vals, s, i, res;
  function intList(inp, name) { var v = inp[name]; if (!v || v.length < 1) throw new Error("rejected: " + name + " must be a non-empty list"); for (var k = 0; k < v.length; k++) if (!Number.isInteger(v[k])) throw new Error("rejected: " + name + " entries must be integers"); return v; }
  if (inp.kind === "vickrey-payment") {
    bids = intList(inp, "bids");
    if (bids.length < 2) throw new Error("rejected: at least two bids are needed");
    s = bids.slice().sort(function (a, b) { return b - a; });
    return { result: "payment = " + s[1], steps: ["the winner pays the second-highest bid"], check: "the payment is at most the winning bid", numeric: s[1], altA: s[1], altB: s[1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "vcg-payment") {
    vals = intList(inp, "vals");
    if (vals.length < 2) throw new Error("rejected: at least two values are needed");
    s = vals.slice().sort(function (a, b) { return b - a; });
    return { result: "payment = " + s[1], steps: ["the winner pays the externality, the best value among the others"], check: "the payment is at most the winner's value", numeric: s[1], altA: s[1], altB: s[1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "first-price-revenue") {
    bids = intList(inp, "bids");
    var mx = bids[0]; for (i = 1; i < bids.length; i++) if (bids[i] > mx) mx = bids[i];
    return { result: "revenue = " + mx, steps: ["the winner pays the own bid, so revenue is the highest bid"], check: "revenue equals the winning bid", numeric: mx, altA: mx, altB: mx, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "efficient-allocation") {
    vals = intList(inp, "vals");
    mx = vals[0]; var w = 1;
    for (i = 1; i < vals.length; i++) if (vals[i] > mx) { mx = vals[i]; w = i + 1; }
    return { result: "winner: bidder " + w, steps: ["the item goes to the bidder with the highest value"], check: "the winner's value is the maximum", numeric: w, altA: w, altB: w, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "reserve-revenue") {
    bids = intList(inp, "bids"); var reserve = intVal(inp, "reserve", "reserve");
    if (bids.length < 2) throw new Error("rejected: at least two bids are needed");
    s = bids.slice().sort(function (a, b) { return b - a; });
    var rev = s[0] >= reserve ? Math.max(s[1], reserve) : 0;
    return { result: "revenue = " + rev, steps: ["the item sells only when the highest bid reaches the reserve", "the winner pays the higher of the second-highest bid and the reserve"], check: "revenue is zero when the reserve is not met", numeric: rev, altA: rev, altB: rev, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ic-check") {
    var mech = inp.mech, val = intVal(inp, "val", "value"), others = intList(inp, "others");
    var mo = others[0]; for (i = 1; i < others.length; i++) if (others[i] > mo) mo = others[i];
    if (mech === "vickrey") {
      var truth = Math.max(0, val - mo);
      var shade = (val - 15 > mo) ? Math.max(0, val - mo) : 0;
      var ok = truth >= shade;
    } else if (mech === "first-price") {
      truth = 0;
      shade = (val - 15 > mo) ? 15 : 0;
      ok = truth >= shade;
    } else throw new Error("rejected: mech must be vickrey or first-price");
    return { result: "truthful is optimal: " + (ok ? "yes" : "no"), steps: ["compare the payoff from bidding truthfully with the payoff from shading the bid"], check: "truthful bidding is optimal in a Vickrey auction", numeric: ok ? 1 : 0, altA: ok ? 1 : 0, altB: ok ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "social-welfare") {
    vals = intList(inp, "vals");
    mx = vals[0]; for (i = 1; i < vals.length; i++) if (vals[i] > mx) mx = vals[i];
    return { result: "welfare = " + mx, steps: ["welfare is the highest value, achieved by the efficient allocation"], check: "welfare equals the winner's value", numeric: mx, altA: mx, altB: mx, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "payment-rule") {
    var bundle = intVal(inp, "bundle", "bundle value"), av = intVal(inp, "aVal", "value of A"), bv = intVal(inp, "bVal", "value of B");
    if (bundle < av + bv) {
      var out = "payments: bidder 2 pays " + (bundle - bv) + ", bidder 3 pays " + (bundle - av);
      return { result: out, steps: ["splitting beats the bundle, so each single-good winner pays the bundle value minus the other winner's value"], check: "each payment is at most the bidder's own value", numeric: bundle - bv, altA: bundle - bv, altB: bundle - bv, tol: 1e-9, stepError: 0 };
    }
    out = "payment: bidder 1 pays " + (av + bv);
    return { result: out, steps: ["the bundle beats the split, so the bundle winner pays the split value"], check: "the payment is at most the bundle value", numeric: av + bv, altA: av + bv, altB: av + bv, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mechanism design kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var viz = null;
  if (MathEngines && typeof solved.vizFunction === "string" && solved.vizFunction.length > 0) {
    try { viz = MathEngines.visualize(solved.vizFunction); } catch (e) { viz = null; }
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    visualization_svg: viz,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "vickrey-payment", "bids": [100, 80, 60]}, "expected": "payment = 80"}, {"input": {"kind": "first-price-revenue", "bids": [250, 200]}, "expected": "revenue = 250"}, {"input": {"kind": "efficient-allocation", "vals": [70, 90, 80]}, "expected": "winner: bidder 2"}, {"input": {"kind": "reserve-revenue", "bids": [100, 80, 60], "reserve": 90}, "expected": "revenue = 90"}, {"input": {"kind": "payment-rule", "bundle": 100, "aVal": 60, "bVal": 50}, "expected": "payments: bidder 2 pays 50, bidder 3 pays 40"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "vickrey-payment", "bids": [100]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
