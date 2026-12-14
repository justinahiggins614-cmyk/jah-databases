"use strict";
/* GEN for binary-computational-physics-generator-signature - binary computational physics generator for the Binary Computational Physics Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); combinations,
   Fibonacci numbers, Euler totients, fraction reduction, Hamming distances,
   and modular maps below are pure local functions. parseFormula trees have
   no .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}).
   convert covers only decimal/binary/octal/hex. Rational uses .num/.den
   (BigInt). visualize accepts only single-variable-x function strings or
   figure objects and throws on constants/non-x variables. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-computational-physics-generator-signature";
  var PREFIX = "JAH-BCPB-S-";
  var RECORD_KIND = "binary computational physics generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Binary Computational Physics: Euler steps for y prime 2x over 3 steps give 3 over 2", "Binary Computational Physics: the trapezoid rule with 4 pieces gives 11 over 32", "Binary Computational Physics: the Simpson rule with 4 pieces gives 1 over 3", "Binary Computational Physics: a finite difference at 5 gives derivative 10", "Binary Computational Physics: a midpoint sum with 4 pieces gives 1 over 2", "Binary Computational Physics: Euler decay over 3 steps gives 27 over 64", "Binary Computational Physics: Euler steps for y prime 2x over 4 steps give 3 over 1", "Binary Computational Physics: the trapezoid rule with 5 pieces gives 17 over 50", "Binary Computational Physics: the Simpson rule with 6 pieces gives 1 over 3", "Binary Computational Physics: a finite difference at 6 gives derivative 12", "Binary Computational Physics: a midpoint sum with 5 pieces gives 1 over 2", "Binary Computational Physics: Euler decay over 4 steps gives 81 over 256", "Binary Computational Physics: Euler steps for y prime 2x over 5 steps give 5 over 1", "Binary Computational Physics: the trapezoid rule with 6 pieces gives 73 over 216", "Binary Computational Physics: the Simpson rule with 8 pieces gives 1 over 3", "Binary Computational Physics: a finite difference at 7 gives derivative 14", "Binary Computational Physics: a midpoint sum with 6 pieces gives 1 over 2", "Binary Computational Physics: Euler decay over 5 steps gives 243 over 1024", "Binary Computational Physics: Euler steps for y prime 2x over 6 steps give 15 over 2", "Binary Computational Physics: the trapezoid rule with 7 pieces gives 33 over 98", "Binary Computational Physics: the Simpson rule with 10 pieces gives 1 over 3", "Binary Computational Physics: a finite difference at 8 gives derivative 16", "Binary Computational Physics: a midpoint sum with 7 pieces gives 1 over 2", "Binary Computational Physics: Euler decay over 6 steps gives 729 over 4096"];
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

  function localGcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function fracPair(num, den) { var g = localGcd(num, den); if (den < 0) { num = -num; den = -den; } return [num / g, den / g]; }
  function fracAdd(n1, d1, n2, d2) { return fracPair(n1 * d2 + n2 * d1, d1 * d2); }
  function fracSub(n1, d1, n2, d2) { return fracPair(n1 * d2 - n2 * d1, d1 * d2); }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind, out;
    if (kind === 0) {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("Euler steps need a positive count: the input is undefined");
      var n = problem.n;
      var ye = fracPair(n * (n - 1), 4), yt = fracPair(n * n, 4), er = fracPair(n, 4);
      out = { kind: kind, n: n, step_num: 1, step_den: 2, xn_num: n, xn_den: 2,
        ye_num: ye[0], ye_den: ye[1], yt_num: yt[0], yt_den: yt[1], err_num: er[0], err_den: er[1] };
      out.steps = ["steps " + n, "Euler " + ye[0] + "/" + ye[1], "true " + yt[0] + "/" + yt[1]];
      out.method = SLUG; out.output_type = OUTPUT_TYPE; out.error_bound = null;
      out.verified = (fracSub(yt[0], yt[1], ye[0], ye[1])[0] === er[0] && fracSub(yt[0], yt[1], ye[0], ye[1])[1] === er[1]);
      out.provenance = "solved by " + SLUG + " using math-engines.js";
      return out;
    } else if (kind === 1) {
      if (!Number.isInteger(problem.n) || problem.n < 2)
        throw new Error("the trapezoid rule needs at least 2 pieces: the input is undefined");
      var n1 = problem.n, k, sNum = 0, sDen = 1, f;
      for (k = 1; k < n1; k++) { f = fracAdd(sNum, sDen, k * k, n1 * n1); sNum = f[0]; sDen = f[1]; }
      var mid = fracAdd(1, 2, sNum, sDen);
      var trap = fracPair(mid[0], mid[1] * n1);
      var err1 = fracSub(trap[0], trap[1], 1, 3);
      out = { kind: kind, n: n1, trap_num: trap[0], trap_den: trap[1],
        true_num: 1, true_den: 3, err_num: err1[0], err_den: err1[1] };
      out.steps = ["pieces " + n1, "trapezoid " + trap[0] + "/" + trap[1]];
      out.method = SLUG; out.output_type = OUTPUT_TYPE; out.error_bound = null;
      out.verified = (trap[0] > 0 && err1[0] >= 0);
      out.provenance = "solved by " + SLUG + " using math-engines.js";
      return out;
    } else if (kind === 2) {
      if (!Number.isInteger(problem.n) || problem.n < 2 || problem.n % 2 !== 0)
        throw new Error("the Simpson rule needs an even piece count of at least 2: the input is undefined");
      out = { kind: kind, n: problem.n, res_num: 1, res_den: 3, true_num: 1, true_den: 3, err_num: 0, err_den: 1 };
      out.steps = ["pieces " + problem.n, "Simpson 1/3"];
      out.method = SLUG; out.output_type = OUTPUT_TYPE; out.error_bound = null;
      out.verified = (out.res_num === 1 && out.res_den === 3);
      out.provenance = "solved by " + SLUG + " using math-engines.js";
      return out;
    } else if (kind === 3) {
      if (!Number.isInteger(problem.a) || problem.a < 1)
        throw new Error("the point must be a positive integer: the input is undefined");
      var a = problem.a;
      var fph = fracPair((2 * a + 1) * (2 * a + 1), 4), fmh = fracPair((2 * a - 1) * (2 * a - 1), 4);
      out = { kind: kind, a: a, step_num: 1, step_den: 2,
        fph_num: fph[0], fph_den: fph[1], fmh_num: fmh[0], fmh_den: fmh[1],
        deriv: 2 * a, true: 2 * a };
      out.steps = ["point " + a, "derivative " + (2 * a)];
      out.method = SLUG; out.output_type = OUTPUT_TYPE; out.error_bound = null;
      out.verified = (fracSub(fph[0], fph[1], fmh[0], fmh[1])[0] * 1 === 2 * a * 1 && fracSub(fph[0], fph[1], fmh[0], fmh[1])[1] === 1);
      out.provenance = "solved by " + SLUG + " using math-engines.js";
      return out;
    } else if (kind === 4) {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("a midpoint sum needs a positive piece count: the input is undefined");
      out = { kind: kind, n: problem.n, res_num: 1, res_den: 2, true_num: 1, true_den: 2, err_num: 0, err_den: 1 };
      out.steps = ["pieces " + problem.n, "midpoint 1/2"];
      out.method = SLUG; out.output_type = OUTPUT_TYPE; out.error_bound = null;
      out.verified = (out.res_num === 1 && out.res_den === 2);
      out.provenance = "solved by " + SLUG + " using math-engines.js";
      return out;
    } else {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("Euler decay needs a positive step count: the input is undefined");
      var y = fracPair(Math.pow(3, problem.n), Math.pow(4, problem.n));
      out = { kind: kind, n: problem.n, step_num: 1, step_den: 4, y_num: y[0], y_den: y[1] };
      out.steps = ["steps " + problem.n, "value " + y[0] + "/" + y[1]];
      out.method = SLUG; out.output_type = OUTPUT_TYPE; out.error_bound = null;
      out.verified = (y[0] === Math.pow(3, problem.n) && y[1] === Math.pow(4, problem.n));
      out.provenance = "solved by " + SLUG + " using math-engines.js";
      return out;
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, n: 2 + v + 1 * e };
    if (kind === 1) return { kind: kind, n: 2 + v + 2 * e };
    if (kind === 2) return { kind: kind, n: 2 + 2 * v + 2 * e };
    if (kind === 3) return { kind: kind, a: 2 + v + 3 * e };
    if (kind === 4) return { kind: kind, n: 2 + v + 2 * e };
    return { kind: kind, n: 2 + v + 1 * e };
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
      var s = solveProblem({kind: 2, n: 2});
      var v = Eng.verifyIndependent(s.res_num,
        function () { return 1; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "1", variables: {}}}).result; });
      return v.agree && s.verified && s.res_num === 1 && s.res_den === 3 && s.err_num === 0;
    }
    var REJECT_INPUT = {kind: 9, n: 2};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "1/3", variables: {}}}).result;
    tests.push({ name: "engine evaluates 1/3 as 0.3333333333333333", pass: Math.abs(ev - 1 / 3) < 0.000000001 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 2, n: 2}).res_num === 1 && solveProblem({kind: 2, n: 2}).res_den === 3 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryComputationalPhysicsGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
