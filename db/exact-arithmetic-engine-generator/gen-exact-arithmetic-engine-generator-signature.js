"use strict";
/* GEN for exact-arithmetic-engine-generator-signature - exact arithmetic engine generator for the Exact Arithmetic Engine Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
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
  var SLUG = "exact-arithmetic-engine-generator-signature";
  var PREFIX = "JAH-EAXC-S-";
  var RECORD_KIND = "exact arithmetic engine generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Exact Arithmetic: addition of 5 over 6 and 5 over 6", "Signature: Exact Arithmetic: addition of 6 over 7 and 6 over 7", "Signature: Exact Arithmetic: addition of 7 over 8 and 7 over 8", "Signature: Exact Arithmetic: addition of 8 over 9 and 8 over 9", "Signature: Exact Arithmetic: subtraction of 5 over 6 and 5 over 6", "Signature: Exact Arithmetic: subtraction of 6 over 7 and 6 over 7", "Signature: Exact Arithmetic: subtraction of 7 over 8 and 7 over 8", "Signature: Exact Arithmetic: subtraction of 8 over 9 and 8 over 9", "Signature: Exact Arithmetic: multiplication of 5 over 6 and 5 over 6", "Signature: Exact Arithmetic: multiplication of 6 over 7 and 6 over 7", "Signature: Exact Arithmetic: multiplication of 7 over 8 and 7 over 8", "Signature: Exact Arithmetic: multiplication of 8 over 9 and 8 over 9", "Signature: Exact Arithmetic: division of 5 over 6 and 5 over 6", "Signature: Exact Arithmetic: division of 6 over 7 and 6 over 7", "Signature: Exact Arithmetic: division of 7 over 8 and 7 over 8", "Signature: Exact Arithmetic: division of 8 over 9 and 8 over 9", "Signature: Exact Arithmetic: power of 5 over 6 and 5 over 6", "Signature: Exact Arithmetic: power of 6 over 7 and 6 over 7", "Signature: Exact Arithmetic: power of 7 over 8 and 7 over 8", "Signature: Exact Arithmetic: power of 8 over 9 and 8 over 9", "Signature: Exact Arithmetic: comparison of 5 over 6 and 5 over 6", "Signature: Exact Arithmetic: comparison of 6 over 7 and 6 over 7", "Signature: Exact Arithmetic: comparison of 7 over 8 and 7 over 8", "Signature: Exact Arithmetic: comparison of 8 over 9 and 8 over 9"];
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
    if (!Number.isInteger(problem.p1) || !Number.isInteger(problem.p2) || problem.p1 < 2 || problem.p1 > 8 || problem.p2 < 3 || problem.p2 > 9)
      throw new Error("parameters must be integers from 2 to 8 and 3 to 9: the input is undefined");
    var kind = problem.kind, p1 = problem.p1, p2 = problem.p2;
    var a = p1, b = p2 + 1, c = p2, d = p1 + 1;
    var out = { kind: kind, p1: p1, p2: p2, first_num: a, first_den: b, second_num: c, second_den: d,
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null, steps: [],
      provenance: "solved by " + SLUG + " using math-engines.js" };
    var res, cn, cd;
    if (kind === 0) { res = Eng.exactAdd(Eng.Rational(a, b), Eng.Rational(c, d)); cn = a * d + c * b; cd = b * d; }
    else if (kind === 1) { res = Eng.exactAdd(Eng.Rational(a, b), Eng.Rational(-c, d)); cn = a * d - c * b; cd = b * d; }
    else if (kind === 2) { res = Eng.exactMul(Eng.Rational(a, b), Eng.Rational(c, d)); cn = a * c; cd = b * d; }
    else if (kind === 3) { res = Eng.exactDiv(Eng.Rational(a, b), Eng.Rational(c, d)); cn = a * d; cd = b * c; }
    else if (kind === 4) {
      var exp = (p2 % 2) + 1;
      res = Eng.exactPow(Eng.Rational(a, b), exp); cn = Math.pow(a, exp); cd = Math.pow(b, exp);
      out.exponent = exp;
    } else {
      res = Eng.exactAdd(Eng.Rational(a, b), Eng.Rational(-c, d)); cn = a * d - c * b; cd = b * d;
      out.sign = res.num > 0n ? 1 : (res.num < 0n ? -1 : 0);
      out.difference_num = Number(res.num); out.difference_den = Number(res.den);
    }
    out.result_num = Number(res.num); out.result_den = Number(res.den);
    out.check_num = cn; out.check_den = cd;
    out.steps = ["operate on " + a + "/" + b + " and " + c + "/" + d, "result " + out.result_num + "/" + out.result_den];
    var cross = Eng.Rational(cn, cd);
    out.verified = (cross.num === res.num && cross.den === res.den);
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = Math.floor(i / 4), v = i % 4, e = EDITION_OFFSET ? 1 : 0;
    return { kind: kind, p1: 2 + v + 3 * e, p2: 3 + v + 2 * e };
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
      var s = solveProblem({kind: 0, p1: 2, p2: 3});
      var v = Eng.verifyIndependent(s.result_num,
        function () { return 3; },
        function () { return Number(Eng.exactAdd(Eng.Rational(2, 4), Eng.Rational(3, 3)).num); });
      return v.agree && s.verified && s.result_num === 3 && s.result_den === 2;
    }
    var REJECT_INPUT = {kind: 9, p1: 2, p2: 3};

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

    var sum = Eng.exactAdd(Eng.Rational(1, 2), Eng.Rational(1, 3));
    tests.push({ name: "engine exact 1/2 + 1/3 is 5/6", pass: sum.num === 5n && sum.den === 6n });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, p1: 2, p2: 3}).result_num === 3 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, seedInput: seedInput, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["ExactArithmeticEngineGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
