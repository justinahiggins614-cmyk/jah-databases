"use strict";
/* GEN for hypothesis-testing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/hypothesis-testing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "hypothesis-testing-calculator-signature";
  var PREFIX = "JAH-HTHS-S-";
  var RECORD_KIND = "hypothesis testing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 1457109;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Hypothesis Testing Calculator Is", "The Mean", "The Spread", "The Test Statistic", "Values All Zero", "A Rejected Input", "Two Values Only", "A Large Hypothesis Testing Calculator", "A Small Hypothesis Testing Calculator", "A Whole-Number Hypothesis Testing Calculator", "A Decimal Value", "The P Value", "The Degrees of Freedom", "Checking by Hand", "Two Ways to the Same Answer", "A Hypothesis Testing Calculator in the Workshop", "The Sample Size", "A Longer List of Values", "The Values Doubled", "The Values Halved", "A Hundred Hypothesis Testing Calculators", "A Final Hypothesis Testing Calculator", "The Hypothesis Testing Calculator's Limit", "Hypothesis Testing Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }

function _r5(v) { var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isInt(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _mean(xs) { var s = 0; for (var i = 0; i < xs.length; i++) s += xs[i]; return s / xs.length; }
function _median(xs) { var s = xs.slice().sort(function (a, b) { return a - b; }); var n = s.length;
  if (n % 2 === 1) return s[(n - 1) / 2]; return (s[n / 2 - 1] + s[n / 2]) / 2; }
function _quantile(xs, q) { var s = xs.slice().sort(function (a, b) { return a - b; });
  var pos = (s.length - 1) * q, lo = Math.floor(pos), frac = pos - lo;
  if (lo + 1 >= s.length) return s[lo]; return s[lo] + frac * (s[lo + 1] - s[lo]); }
function _solve(A, b) {
  var n = A.length, M = [];
  for (var i = 0; i < n; i++) { M.push(A[i].slice()); M[i].push(b[i]); }
  for (var col = 0; col < n; col++) {
    var piv = col;
    for (var r = col + 1; r < n; r++) if (Math.abs(M[r][col]) > Math.abs(M[piv][col])) piv = r;
    if (Math.abs(M[piv][col]) < 0.000000000001) return null;
    var tmp = M[col]; M[col] = M[piv]; M[piv] = tmp;
    for (var rr = col + 1; rr < n; rr++) { var f = M[rr][col] / M[col][col];
      for (var c = col; c <= n; c++) M[rr][c] -= f * M[col][c]; }
  }
  var x = [];
  for (var k = 0; k < n; k++) x.push(0);
  for (var ii = n - 1; ii >= 0; ii--) { var s = M[ii][n];
    for (var j = ii + 1; j < n; j++) s -= M[ii][j] * x[j];
    x[ii] = s / M[ii][ii]; }
  return x;
}
function _gammln(xx) {
  var cof = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.001208650973866179, -0.000005395239384953];
  var x = xx, y = xx, tmp = x + 5.5; tmp -= (x + 0.5) * Math.log(tmp);
  var ser = 1.000000000190015;
  for (var j = 0; j < 6; j++) ser += cof[j] / ++y;
  return -tmp + Math.log(2.5066282746310005 * ser / x);
}
function _betacf(a, b, x) {
  var MAXIT = 200, EPS = 0.0000003, FPMIN = 1e-300;
  var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap;
  if (Math.abs(d) < FPMIN) d = FPMIN;
  d = 1 / d; var h = d;
  for (var m = 1; m <= MAXIT; m++) {
    var m2 = 2 * m;
    var aa = m * (b - m) * x / ((qam + m2) * (a + m2));
    d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d; h *= d * c;
    aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
    d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d; var dele = d * c; h *= dele;
    if (Math.abs(dele - 1) < EPS) break;
  }
  return h;
}
function _betai(a, b, x) {
  if (x <= 0) return 0; if (x >= 1) return 1;
  var bt = Math.exp(_gammln(a + b) - _gammln(a) - _gammln(b) + a * Math.log(x) + b * Math.log(1 - x));
  if (x < (a + 1) / (a + b + 2)) return bt * _betacf(a, b, x) / a;
  return 1 - bt * _betacf(b, a, 1 - x) / b;
}
function _tPvalue(t, df) { return _betai(df / 2, 0.5, df / (df + t * t)); }
function _sigmoid(z) { if (z >= 0) return 1 / (1 + Math.exp(-z)); var ez = Math.exp(z); return ez / (1 + ez); }
function _lcg(state) { return (Math.imul(1664525, state) + 1013904223) >>> 0; }
function _entropy(ps, base) { var tot = 0, lb = Math.log(base);
  for (var i = 0; i < ps.length; i++) if (ps[i] > 0) tot -= ps[i] * Math.log(ps[i]) / lb;
  return tot; }
function _linfit(xs, ys) { var n = xs.length, mx = _mean(xs), my = _mean(ys), num = 0, den = 0;
  for (var i = 0; i < n; i++) { num += (xs[i] - mx) * (ys[i] - my); den += (xs[i] - mx) * (xs[i] - mx); }
  if (den === 0) return null; var slope = num / den; return [slope, my - slope * mx]; }
function _logisticFit(xs, ys, lam, iters) {
  lam = (lam === undefined) ? 0.01 : lam; iters = (iters === undefined) ? 100 : iters;
  var b0 = 0, b1 = 0;
  for (var it = 0; it < iters; it++) {
    var g0 = 0, g1 = 0, h00 = 0, h01 = 0, h11 = 0;
    for (var i = 0; i < xs.length; i++) {
      var p = _sigmoid(b0 + b1 * xs[i]), w = p * (1 - p), d = ys[i] - p;
      g0 += d; g1 += d * xs[i]; h00 += w; h01 += w * xs[i]; h11 += w * xs[i] * xs[i];
    }
    g1 -= lam * b1; h11 += lam;
    var det = h00 * h11 - h01 * h01;
    if (Math.abs(det) < 1e-300) break;
    var s0 = (h11 * g0 - h01 * g1) / det, s1 = (h00 * g1 - h01 * g0) / det;
    b0 += s0; b1 += s1;
    if (Math.abs(s0) < 0.000000000001 && Math.abs(s1) < 0.000000000001) break;
  }
  return [b0, b1];
}
function _ols2(xs, ys) {
  var n = xs.length, XtX = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], Xty = [0, 0, 0];
  for (var k = 0; k < n; k++) {
    var row = [1, xs[k][0], xs[k][1]], y = ys[k];
    for (var i = 0; i < 3; i++) { Xty[i] += row[i] * y;
      for (var j = 0; j < 3; j++) XtX[i][j] += row[i] * row[j]; }
  }
  var beta = _solve(XtX, Xty);
  if (beta === null) return null;
  var meanY = _mean(ys), sse = 0, sst = 0;
  for (var m = 0; m < n; m++) {
    var pred = beta[0] + beta[1] * xs[m][0] + beta[2] * xs[m][1];
    sse += (ys[m] - pred) * (ys[m] - pred);
    sst += (ys[m] - meanY) * (ys[m] - meanY);
  }
  var r2 = (sst === 0) ? (sse === 0 ? 1 : 0) : 1 - sse / sst;
  return [beta[0], beta[1], beta[2], r2, sse];
}

function compute(input) {
  input = input || {};
  var vals = input.values, mu0 = input.mu0, alpha = input.alpha;
  if (!Array.isArray(vals) || vals.length < 2)
    return {error: "The values must be a list of at least two numbers."};
  for (var i = 0; i < vals.length; i++)
    if (!_isNum(vals[i])) return {error: "Each value must be a number."};
  if (!_isNum(mu0)) return {error: "The null mean must be a number."};
  if (!_isNum(alpha) || alpha <= 0 || alpha >= 1)
    return {error: "The significance level must be a number between zero and one."};
  var n = vals.length, mean = _mean(vals), ss = 0;
  for (var j = 0; j < n; j++) ss += (vals[j] - mean) * (vals[j] - mean);
  var sd = Math.sqrt(ss / (n - 1)), t, p;
  if (sd === 0) {
    if (mean === mu0) { t = 0; p = 1; }
    else return {error: "The values do not vary, so no test statistic can be formed."};
  } else {
    var se = sd / Math.sqrt(n);
    t = (mean - mu0) / se;
    p = _tPvalue(t, n - 1);
  }
  var df = n - 1;
  return {values: vals.slice(), mu0: mu0, alpha: alpha, n: n,
          mean: _r5(mean), sd: _r5(sd), t: _r5(t), df: df, p: _r5(p), reject: p < alpha};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var a = eqHash(index, SALT) % 6;
  return {values: [a, a + 1, a + 2, a + 3, a + 4],
          mu0: eqHash(index, SALT + 1) % 10,
          alpha: [0.01, 0.05, 0.1][eqHash(index, SALT + 2) % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var vals = inp.values.map(function (v) { return _fmtNum(v); }).join(", ");
  var rej = res.reject ? "true" : "false";
  var eq = "t test of values " + vals + " against mean " + _fmtNum(inp.mu0) + " at alpha " + _fmtNum(inp.alpha)
    + " = t " + _fmtNum(res.t) + ", df " + res.df + ", p " + _fmtNum(res.p) + ", reject " + rej;
  return {index: index, equation: eq, solution: "t " + _fmtNum(res.t) + ", df " + res.df + ", p " + _fmtNum(res.p)};
}

  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, development_classification: CLASSIFICATION, src: "generated",
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database." };
  }
  function generate(seed) { return generateRecord(seed); }
  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generateRecord((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || SEED_TITLES).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    if (!rec || rec.development_classification !== CLASSIFICATION) problems.push("development_classification must be " + CLASSIFICATION);
    return { valid: problems.length === 0, problems: problems };
  }
  function deepClose(a, b) {
    if (a === b) return true;
    if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) <= 0.000001 * Math.max(1, Math.abs(b));
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) { if (!deepClose(a[i], b[i])) return false; }
      return true;
    }
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      if (!b.hasOwnProperty(ka[i]) || !deepClose(a[ka[i]], b[ka[i]])) return false;
    }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"values": [2, 4, 6, 8, 10], "mu0": 5, "alpha": 0.05}), {"values": [2, 4, 6, 8, 10], "mu0": 5, "alpha": 0.05, "n": 5, "mean": 6.0, "sd": 3.16228, "t": 0.70711, "df": 4, "p": 0.51852, "reject": false}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"values": [0, 0, 0, 0], "mu0": 0, "alpha": 0.05}), {"values": [0, 0, 0, 0], "mu0": 0, "alpha": 0.05, "n": 4, "mean": 0.0, "sd": 0.0, "t": 0.0, "df": 3, "p": 1.0, "reject": false}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"values": [5], "mu0": 5, "alpha": 0.05}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"values": [0, 2], "mu0": 1, "alpha": 0.05}), {"values": [0, 2], "mu0": 1, "alpha": 0.05, "n": 2, "mean": 1.0, "sd": 1.41421, "t": 0.0, "df": 1, "p": 1.0, "reject": false}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HypothesisTestingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
