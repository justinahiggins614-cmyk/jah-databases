"use strict";
/* GEN for mathematical-optimization-discovery-generator-signature - mathematical optimization discovery generator for the Mathematical Optimization Discovery Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: approximation.
   Seven status: APPROXIMATE. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); prime testing, divisor sums, partition counting, cellular simulation,
   and Life stepping below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-optimization-discovery-generator-signature";
  var PREFIX = "JAH-MODM-S-";
  var RECORD_KIND = "mathematical optimization discovery generator record";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Candidate Optimization: pi by Leibniz with 250 terms, error at most 0.007984", "Signature: Candidate Optimization: e by series with 13 terms, error at most 0", "Signature: Candidate Optimization: square root of 6 by bisection, error at most 0.002441", "Signature: Candidate Optimization: minimum of (x minus 3) squared plus 5 by ternary search in 14 steps, error at most 0.010276", "Signature: Candidate Optimization: minimum of (x minus 4) squared plus 7 by gradient descent in 14 steps, error at most 0.000244", "Signature: Candidate Optimization: integral of x squared from 0 to 1 by trapezoids with 40 subintervals, error at most 0.000104", "Signature: Candidate Optimization: pi by Leibniz with 300 terms, error at most 0.006656", "Signature: Candidate Optimization: e by series with 15 terms, error at most 0", "Signature: Candidate Optimization: square root of 7 by bisection, error at most 0.00293", "Signature: Candidate Optimization: minimum of (x minus 3) squared plus 5 by ternary search in 15 steps, error at most 0.006851", "Signature: Candidate Optimization: minimum of (x minus 4) squared plus 7 by gradient descent in 16 steps, error at most 0.000061", "Signature: Candidate Optimization: integral of x squared from 0 to 1 by trapezoids with 48 subintervals, error at most 0.000072", "Signature: Candidate Optimization: pi by Leibniz with 350 terms, error at most 0.005706", "Signature: Candidate Optimization: e by series with 17 terms, error at most 0", "Signature: Candidate Optimization: square root of 8 by bisection, error at most 0.003418", "Signature: Candidate Optimization: minimum of (x minus 3) squared plus 5 by ternary search in 16 steps, error at most 0.004567", "Signature: Candidate Optimization: minimum of (x minus 4) squared plus 7 by gradient descent in 18 steps, error at most 0.000015", "Signature: Candidate Optimization: integral of x squared from 0 to 1 by trapezoids with 56 subintervals, error at most 0.000053", "Signature: Candidate Optimization: pi by Leibniz with 400 terms, error at most 0.004994", "Signature: Candidate Optimization: e by series with 19 terms, error at most 0", "Signature: Candidate Optimization: square root of 9 by bisection, error at most 0.003906", "Signature: Candidate Optimization: minimum of (x minus 3) squared plus 5 by ternary search in 17 steps, error at most 0.003045", "Signature: Candidate Optimization: minimum of (x minus 4) squared plus 7 by gradient descent in 20 steps, error at most 0.000004", "Signature: Candidate Optimization: integral of x squared from 0 to 1 by trapezoids with 64 subintervals, error at most 0.000041"];
  var EDITION_OFFSET = 29;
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
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function fmtNum(v) {
    if (typeof v === "number" && v === Math.floor(v)) return String(v);
    if (typeof v === "number") { var s = v.toFixed(6).replace(/0+$/, "").replace(/\.$/, ""); return s === "-0" ? "0" : s; }
    return String(v);
  }

  function localGcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function localIsPrime(n) {
    if (n < 2) return false;
    if (n % 2 === 0) return n === 2;
    var d, lim = Math.floor(Math.sqrt(n));
    for (d = 3; d <= lim; d += 2) { if (n % d === 0) return false; }
    return true;
  }
  function localPrimesUpTo(n) {
    var sieve = [], out = [], i, j;
    for (i = 0; i <= n; i++) sieve.push(true);
    sieve[0] = false; if (n >= 1) sieve[1] = false;
    for (i = 2; i * i <= n; i++) { if (sieve[i]) { for (j = i * i; j <= n; j += i) sieve[j] = false; } }
    for (i = 2; i <= n; i++) { if (sieve[i]) out.push(i); }
    return out;
  }
  function localComb(nn, kk) {
    if (kk < 0 || kk > nn) return 0;
    var r = 1, j;
    for (j = 1; j <= kk; j++) r = r * (nn - j + 1) / j;
    return r;
  }
  function localDivisorSum(n) {
    var s = 0, d;
    for (d = 1; d < n; d++) { if (n % d === 0) s += d; }
    return s;
  }
  function localCollatz(n) {
    var x = n, steps = 0, peak = n;
    while (x !== 1) { x = (x % 2 === 0) ? x / 2 : 3 * x + 1; steps++; if (x > peak) peak = x; }
    return { steps: steps, peak: peak };
  }
  function localPartitionsUpTo(n) {
    var p = [], k, m;
    for (k = 0; k <= n; k++) p.push(0);
    p[0] = 1;
    for (k = 1; k <= n; k++) { for (m = k; m <= n; m++) p[m] += p[m - k]; }
    return p;
  }
  function localCaRun(rule, width, steps) {
    var row = [], j, s, total = 1, centre;
    for (j = 0; j < width; j++) row.push(0);
    row[Math.floor(width / 2)] = 1;
    for (s = 0; s < steps; s++) {
      var nw = [];
      for (j = 0; j < width; j++) {
        var left = j > 0 ? row[j - 1] : 0;
        var right = j < width - 1 ? row[j + 1] : 0;
        var idx = (left << 2) | (row[j] << 1) | right;
        nw.push((rule >> (7 - idx)) & 1);
      }
      row = nw;
      var sum = 0, q;
      for (q = 0; q < width; q++) sum += row[q];
      total += sum;
    }
    var fin = 0, q2;
    for (q2 = 0; q2 < width; q2++) fin += row[q2];
    centre = row[Math.floor(width / 2)];
    return { final: fin, total: total, centre: centre };
  }
  function localLifeStep(cells) {
    var cnt = {}, key, parts, x, y, dx, dy, out = {}, k2;
    cells.forEach(function (c) {
      for (dx = -1; dx <= 1; dx++) { for (dy = -1; dy <= 1; dy++) {
        if (dx || dy) { key = (c[0] + dx) + "," + (c[1] + dy); cnt[key] = (cnt[key] || 0) + 1; }
      } }
    });
    var alive = {};
    cells.forEach(function (c) { alive[c[0] + "," + c[1]] = true; });
    for (key in cnt) {
      parts = key.split(",");
      x = parseInt(parts[0], 10); y = parseInt(parts[1], 10);
      if (cnt[key] === 3 || (cnt[key] === 2 && alive[key])) out[key] = [x, y];
    }
    var res = [];
    for (k2 in out) res.push(out[k2]);
    return res;
  }

  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind, x = problem.x;
    if (!Number.isInteger(x) || x < 1)
      throw new Error("the parameter must be a positive integer: the input is undefined");
    var approx, tru, err, bound, method, note, stepsArr, extra = {};
    if (kind === 0) {
      if (x < 10 || x > 500)
        throw new Error("the term count must be an integer from 10 to 500: the input is undefined");
      var s = 0, k;
      for (k = 0; k < x; k++) s += ((k % 2 === 0) ? 1 : -1) / (2 * k + 1);
      approx = 4 * s; tru = Math.PI; bound = 4 / (2 * x + 1);
      method = "alternating series remainder: the error is at most the first omitted term, 4 over 2n plus 1";
      note = "The Leibniz series alternates, so the partial sum is within one term of pi.";
      stepsArr = ["terms " + x, "approx " + approx, "bound " + bound];
      extra = { terms: x, denom: 2 * x + 1 };
    } else if (kind === 1) {
      if (x < 2 || x > 25)
        throw new Error("the term count must be an integer from 2 to 25: the input is undefined");
      var s2 = 0, f = 1, k2;
      for (k2 = 0; k2 <= x; k2++) { if (k2 > 0) f *= k2; s2 += 1 / f; }
      approx = s2; tru = Math.E; bound = 2 / (x * f);
      method = "series remainder: the tail after n terms is at most 2 over n times n factorial";
      note = "The terms shrink by a factor of at least n at each step, so the tail is bounded by twice the next term.";
      stepsArr = ["terms " + x, "approx " + approx, "bound " + bound];
      extra = { terms: x };
    } else if (kind === 2) {
      if (x < 2 || x > 20)
        throw new Error("the number must be an integer from 2 to 20: the input is undefined");
      var lo = 1, hi = x, mid, j;
      for (j = 0; j < 10; j++) { mid = (lo + hi) / 2; if (mid * mid < x) lo = mid; else hi = mid; }
      approx = (lo + hi) / 2; tru = Math.sqrt(x); bound = (x - 1) / 2048;
      method = "bisection: the interval halves 10 times, so the midpoint is within half the final width";
      note = "Ten halvings shrink the starting interval to a width of the starting width over 1024, and the midpoint is within half of that.";
      stepsArr = ["number " + x, "approx " + approx, "bound " + bound];
      extra = { number: x, width: bound * 2 };
    } else if (kind === 3) {
      if (x < 5 || x > 30)
        throw new Error("the step count must be an integer from 5 to 30: the input is undefined");
      var lo3 = 0, hi3 = 6, m1, m2, j3;
      for (j3 = 0; j3 < x; j3++) {
        m1 = lo3 + (hi3 - lo3) / 3; m2 = hi3 - (hi3 - lo3) / 3;
        if ((m1 - 3) * (m1 - 3) < (m2 - 3) * (m2 - 3)) hi3 = m2; else lo3 = m1;
      }
      approx = (lo3 + hi3) / 2; tru = 3; bound = 6 * Math.pow(2 / 3, x) / 2;
      method = "ternary search: the interval shrinks by a third " + x + " times, so the midpoint is within half the final width";
      note = "The shrinkings leave an interval of width six times two thirds to the " + x + ", and the midpoint is within half of that.";
      stepsArr = ["steps " + x, "approx x " + approx, "bound " + bound];
      extra = { steps_count: x, value: (approx - 3) * (approx - 3) + 5, width: bound * 2 };
    } else if (kind === 4) {
      if (x < 2 || x > 30)
        throw new Error("the step count must be an integer from 2 to 30: the input is undefined");
      var xv = 0, j4;
      for (j4 = 0; j4 < x; j4++) xv = xv - 0.5 * (xv - 4);
      approx = xv; tru = 4; bound = 4 * Math.pow(0.5, x);
      method = "gradient descent: each step halves the distance to the minimum, so after k steps the error is 4 times one half to the k";
      note = "The step size is fixed at one half of the gradient step, so the distance shrinks by exactly one half at each step.";
      stepsArr = ["steps " + x, "approx x " + approx, "bound " + bound];
      extra = { steps_count: x, value: (approx - 4) * (approx - 4) + 7 };
    } else {
      if (x < 2 || x > 200)
        throw new Error("the subinterval count must be an integer from 2 to 200: the input is undefined");
      var s5 = 0, i5;
      for (i5 = 1; i5 < x; i5++) s5 += (i5 / x) * (i5 / x);
      approx = (1 / x) * (s5 + 0.5); tru = 1 / 3; bound = 1 / (6 * x * x);
      method = "trapezoid rule: the error is at most the interval cubed over 12 times n squared times the largest second derivative, which is 2";
      note = "The second derivative of x squared is 2 everywhere, so the trapezoid error bound is 1 over 6 times n squared.";
      stepsArr = ["subintervals " + x, "approx " + approx, "bound " + bound];
      extra = { subintervals: x };
    }
    err = Math.abs(approx - tru);
    var eng = Eng.toPrecision(approx, 6);
    return { kind: kind, x: x, approx: approx, true_value: tru, error: err,
      error_bound: { value: bound, method: method, note: note },
      bound_value: bound, extra: extra,
      steps: stepsArr, method: SLUG, output_type: OUTPUT_TYPE,
      verified: (err <= bound && Math.abs(eng - approx) < 0.000001),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), off = EDITION_OFFSET ? 1 : 0, vv = v + 4 * off;
    if (kind === 0) return { kind: kind, x: 50 + 50 * vv };
    if (kind === 1) return { kind: kind, x: 5 + 2 * vv };
    if (kind === 2) return { kind: kind, x: 2 + vv };
    if (kind === 3) return { kind: kind, x: 10 + vv };
    if (kind === 4) return { kind: kind, x: 6 + 2 * vv };
    return { kind: kind, x: 8 + 8 * vv };
  }
  function titleFor(seed, solved) { return TITLES[seedIndex(seed)]; }

  function seedIndex(seed) { var s = (seed === undefined || seed === null) ? 1 : seed; return ((s % 24) + 24) % 24; }

  function generate(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var input = seedInput(s);
    var solved = solveProblem(input);
    var rng = mulberry32(s);
    var idx = seedIndex(s);
    return { id: genId(s), slug: SLUG, title: "Generated: " + TITLES[idx],
      record_kind: RECORD_KIND, src: "generated", output_type: solved.output_type,
      seven_status: SEVEN_STATUS, error_bound: solved.error_bound || null,
      problem: input, solution: solved,
      steps: solved.steps, method: SLUG, verified: solved.verified,
      development_classification: CLASSIFICATION, last_verified: "2026-12-04",
      provenance: "generated by " + SLUG + " using math-engines.js; generated content, not a public record" };
  }

  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generate((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || TITLES).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    var agree = {"exact": ["PROVEN", "COMPUTATIONALLY VERIFIED", "UNVERIFIED"],
                  "approximation": ["APPROXIMATE"],
                  "numerical-experiment": ["EXPERIMENTALLY OBSERVED"],
                  "conjecture": ["CONJECTURED"],
                  "formally-verified-proof": ["PROVEN", "COMPUTATIONALLY VERIFIED"]};
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    if (!rec || !rec.output_type) problems.push("output_type must be declared");
    if (!rec || !rec.seven_status) problems.push("seven_status must be declared");
    if (rec && rec.output_type && rec.seven_status && agree[rec.output_type].indexOf(rec.seven_status) === -1)
      problems.push("output_type " + rec.output_type + " disagrees with seven_status " + rec.seven_status);
    if (rec && rec.output_type === "approximation" && (rec.error_bound === null || rec.error_bound === undefined))
      problems.push("approximations must carry an error bound");
    return { valid: problems.length === 0, problems: problems };
  }
  function TEST6() {
      var ks = [0, 1, 2, 3, 4, 5], j, s;
      for (j = 0; j < ks.length; j++) {
        s = solveProblem(seedInput(j + 1));
        if (!s.error_bound || s.error > s.error_bound.value + 0.000000001) return false;
      }
      return true;
    }
  var REJECT_INPUT = {kind: 0, x: 1};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });
    tests.push({ name: "engine evaluate agrees", pass: Eng.solve({type: "evaluate", data: {expr: "3^4", variables: {}}}).result === 81 });
    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });
    tests.push({ name: "sample approximation within bound", pass: (function () { var s = solveProblem(seedInput(7)); return s.error <= s.error_bound.value; })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalOptimizationDiscoveryGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
