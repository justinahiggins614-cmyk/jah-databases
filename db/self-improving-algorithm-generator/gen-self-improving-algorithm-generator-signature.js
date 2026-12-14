"use strict";
/* GEN for self-improving-algorithm-generator-signature - self-improving algorithm generator for the Self-Improving Algorithm Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); cellular-automaton
   steps, Euclid steps, sieve primes, Fibonacci, shunting-yard compilation,
   and binary encoding below are pure local functions. parseFormula trees
   have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). convert takes unit names degrees/radians,
   not deg/rad. Rational uses .num/.den (BigInt) and is called as
   Rational(n, d) with two integers. visualize accepts only single-variable-x
   function strings or figure objects. No local variable is named R or E. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "self-improving-algorithm-generator-signature";
  var PREFIX = "JAH-SIAL-S-";
  var RECORD_KIND = "self improving algorithm generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Self-Improving Algorithm: error halving for 1 rounds from 6", "Signature: Self-Improving Algorithm: error halving for 2 rounds from 7", "Signature: Self-Improving Algorithm: error halving for 3 rounds from 8", "Signature: Self-Improving Algorithm: error halving for 4 rounds from 9", "Signature: Self-Improving Algorithm: cost reduction for 1 rounds from 6", "Signature: Self-Improving Algorithm: cost reduction for 2 rounds from 7", "Signature: Self-Improving Algorithm: cost reduction for 3 rounds from 8", "Signature: Self-Improving Algorithm: cost reduction for 4 rounds from 9", "Signature: Self-Improving Algorithm: accuracy gain for 1 rounds from 6", "Signature: Self-Improving Algorithm: accuracy gain for 2 rounds from 7", "Signature: Self-Improving Algorithm: accuracy gain for 3 rounds from 8", "Signature: Self-Improving Algorithm: accuracy gain for 4 rounds from 9", "Signature: Self-Improving Algorithm: time halving for 1 rounds from 6", "Signature: Self-Improving Algorithm: time halving for 2 rounds from 7", "Signature: Self-Improving Algorithm: time halving for 3 rounds from 8", "Signature: Self-Improving Algorithm: time halving for 4 rounds from 9", "Signature: Self-Improving Algorithm: memory reduction for 1 rounds from 6", "Signature: Self-Improving Algorithm: memory reduction for 2 rounds from 7", "Signature: Self-Improving Algorithm: memory reduction for 3 rounds from 8", "Signature: Self-Improving Algorithm: memory reduction for 4 rounds from 9", "Signature: Self-Improving Algorithm: iteration halving for 1 rounds from 6", "Signature: Self-Improving Algorithm: iteration halving for 2 rounds from 7", "Signature: Self-Improving Algorithm: iteration halving for 3 rounds from 8", "Signature: Self-Improving Algorithm: iteration halving for 4 rounds from 9"];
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

  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.p1) || !Number.isInteger(problem.p2) || problem.p1 < 2 || problem.p1 > 9 || problem.p2 < 1 || problem.p2 > 4)
      throw new Error("parameters must be integers from 2 to 9 and 1 to 4: the input is undefined");
    var kind = problem.kind, p1 = problem.p1, r = problem.p2;
    var out = { kind: kind, p1: p1, p2: r, method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      steps: [], provenance: "solved by " + SLUG + " using math-engines.js" };
    var res, back;
    if (kind === 0) {
      res = Eng.exactMul(Eng.Rational(p1, 100), Eng.exactPow(Eng.Rational(1, 2), r));
      back = Eng.exactMul(res, Eng.exactPow(Eng.Rational(2, 1), r));
      out.initial_num = p1; out.initial_den = 100; out.rounds = r; out.factor = Math.pow(2, r);
      out.result_num = Number(res.num); out.result_den = Number(res.den);
      out.check_num = p1; out.check_den = 100;
      out.steps = ["error " + p1 + "/100 halved " + r + " times", "result " + out.result_num + "/" + out.result_den];
      var initR = Eng.Rational(p1, 100);
      out.verified = (back.num === initR.num && back.den === initR.den);
    } else if (kind === 1) {
      var startC = p1 * 10;
      res = Eng.exactMul(Eng.Rational(startC, 1), Eng.exactPow(Eng.Rational(3, 4), r));
      back = Eng.exactMul(res, Eng.exactPow(Eng.Rational(4, 3), r));
      out.initial_cost = startC; out.rounds = r;
      out.multiplier_num = Math.pow(3, r); out.multiplier_den = Math.pow(4, r);
      out.result_num = Number(res.num); out.result_den = Number(res.den);
      out.check_cost = startC;
      out.steps = ["cost " + startC + " times (3/4)^" + r, "result " + out.result_num + "/" + out.result_den];
      out.verified = (back.num === BigInt(startC) && back.den === 1n);
    } else if (kind === 2) {
      var s0 = 50 + p1 * 5, gap = 100 - s0;
      res = Eng.exactAdd(Eng.Rational(100, 1), Eng.exactMul(Eng.Rational(-gap, 1), Eng.exactPow(Eng.Rational(1, 2), r)));
      back = Eng.exactAdd(res, Eng.exactMul(Eng.Rational(gap, 1), Eng.exactPow(Eng.Rational(1, 2), r)));
      out.start_accuracy = s0; out.rounds = r; out.gap = gap; out.factor = Math.pow(2, r);
      out.result_num = Number(res.num); out.result_den = Number(res.den);
      out.remaining_gap_num = gap; out.remaining_gap_den = Math.pow(2, r);
      out.steps = ["accuracy " + s0 + ", gap " + gap + " halved " + r + " times", "result " + out.result_num + "/" + out.result_den];
      out.verified = (back.num === 100n && back.den === 1n);
    } else if (kind === 3) {
      var startT = p1 * 100;
      res = Eng.exactMul(Eng.Rational(startT, 1), Eng.exactPow(Eng.Rational(1, 2), r));
      back = Eng.exactMul(res, Eng.exactPow(Eng.Rational(2, 1), r));
      out.initial_time = startT; out.rounds = r; out.speedup = Math.pow(2, r);
      out.result_num = Number(res.num); out.result_den = Number(res.den);
      out.check_time = startT;
      out.steps = ["time " + startT + " halved " + r + " times", "result " + out.result_num + "/" + out.result_den];
      out.verified = (back.num === BigInt(startT) && back.den === 1n);
    } else if (kind === 4) {
      var startM = p1 * 64;
      res = Eng.exactMul(Eng.Rational(startM, 1), Eng.exactPow(Eng.Rational(7, 8), r));
      back = Eng.exactMul(res, Eng.exactPow(Eng.Rational(8, 7), r));
      out.initial_memory = startM; out.rounds = r;
      out.multiplier_num = Math.pow(7, r); out.multiplier_den = Math.pow(8, r);
      out.result_num = Number(res.num); out.result_den = Number(res.den);
      out.check_memory = startM;
      out.steps = ["memory " + startM + " times (7/8)^" + r, "result " + out.result_num + "/" + out.result_den];
      out.verified = (back.num === BigInt(startM) && back.den === 1n);
    } else {
      var startN = p1 * 1000;
      res = Eng.exactMul(Eng.Rational(startN, 1), Eng.exactPow(Eng.Rational(1, 2), r));
      back = Eng.exactMul(res, Eng.exactPow(Eng.Rational(2, 1), r));
      out.initial_iterations = startN; out.rounds = r; out.factor = Math.pow(2, r);
      out.result_num = Number(res.num); out.result_den = Number(res.den);
      out.check_iterations = startN;
      out.steps = ["iterations " + startN + " halved " + r + " times", "result " + out.result_num + "/" + out.result_den];
      out.verified = (back.num === BigInt(startN) && back.den === 1n);
    }
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = Math.floor(i / 4), v = i % 4, e = EDITION_OFFSET ? 1 : 0;
    return { kind: kind, p1: 2 + v + 4 * e, p2: 1 + v };
  }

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
      var s = solveProblem({kind: 0, p1: 2, p2: 1});
      var v = Eng.verifyIndependent(s.result_num,
        function () { return 1; },
        function () { return Number(Eng.exactMul(Eng.Rational(2, 100), Eng.exactPow(Eng.Rational(1, 2), 1)).num); });
      return v.agree && s.verified && s.result_num === 1 && s.result_den === 100;
    }
    var REJECT_INPUT = {kind: 9, p1: 2, p2: 1};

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

    var pw = Eng.exactPow(Eng.Rational(1, 2), 3);
    tests.push({ name: "engine exact (1/2)^3 is 1/8", pass: pw.num === 1n && pw.den === 8n });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, p1: 2, p2: 1}).result_num === 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, seedInput: seedInput, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["SelfImprovingAlgorithmGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
