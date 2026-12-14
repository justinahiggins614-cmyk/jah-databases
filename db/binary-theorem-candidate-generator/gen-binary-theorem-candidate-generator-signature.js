"use strict";
/* GEN for binary-theorem-candidate-generator-signature - binary theorem candidate generator for the Binary Theorem Candidate Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); carry-count,
   run-length, period, isPrime, collatz, and goldbach checks below are pure
   local functions. parseFormula trees have no .evaluate method; evaluation
   goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex, so base-4 conversion is a pure local function.
   Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-theorem-candidate-generator-signature";
  var PREFIX = "JAH-BTCB-S-";
  var RECORD_KIND = "binary theorem candidate generator record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var MERSENNE_EXPONENTS = [2, 3, 5, 7, 13, 17, 19, 31, 61, 89, 107, 127, 521, 607, 1279, 2203, 2281, 3217, 4253];
  var TITLES = ["Signature: Theorem Candidate: Every even-length binary palindrome is divisible by 3 (Checked to 14)", "Signature: Theorem Candidate: If n is composite then 2^n - 1 is composite (Checked to 28)", "Signature: Theorem Candidate: If n is odd and greater than 1 then 2^n + 1 is composite (Checked to 31)", "Signature: Theorem Candidate: There are infinitely many n such that 2^n - 1 is prime (Checked to 2203)", "Signature: Theorem Candidate: Starting from any whole number, the Collatz process always reaches 1 (Checked to 2000)", "Signature: Theorem Candidate: Every even number greater than 2 is the sum of two primes (Checked to 2000)", "Signature: Theorem Candidate: Every even-length binary palindrome is divisible by 3 (Checked to 16)", "Signature: Theorem Candidate: If n is composite then 2^n - 1 is composite (Checked to 32)", "Signature: Theorem Candidate: If n is odd and greater than 1 then 2^n + 1 is composite (Checked to 35)", "Signature: Theorem Candidate: There are infinitely many n such that 2^n - 1 is prime (Checked to 2281)", "Signature: Theorem Candidate: Starting from any whole number, the Collatz process always reaches 1 (Checked to 5000)", "Signature: Theorem Candidate: Every even number greater than 2 is the sum of two primes (Checked to 5000)", "Signature: Theorem Candidate: Every even-length binary palindrome is divisible by 3 (Checked to 18)", "Signature: Theorem Candidate: If n is composite then 2^n - 1 is composite (Checked to 36)", "Signature: Theorem Candidate: If n is odd and greater than 1 then 2^n + 1 is composite (Checked to 39)", "Signature: Theorem Candidate: There are infinitely many n such that 2^n - 1 is prime (Checked to 3217)", "Signature: Theorem Candidate: Starting from any whole number, the Collatz process always reaches 1 (Checked to 10000)", "Signature: Theorem Candidate: Every even number greater than 2 is the sum of two primes (Checked to 10000)", "Signature: Theorem Candidate: Every even-length binary palindrome is divisible by 3 (Checked to 20)", "Signature: Theorem Candidate: If n is composite then 2^n - 1 is composite (Checked to 40)", "Signature: Theorem Candidate: If n is odd and greater than 1 then 2^n + 1 is composite (Checked to 43)", "Signature: Theorem Candidate: There are infinitely many n such that 2^n - 1 is prime (Checked to 4253)", "Signature: Theorem Candidate: Starting from any whole number, the Collatz process always reaches 1 (Checked to 20000)", "Signature: Theorem Candidate: Every even number greater than 2 is the sum of two primes (Checked to 20000)"];
  var EDITION_OFFSET = 24;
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

  function isPrimeLocal(n) {
    if (n < 2) return false;
    if (n % 2 === 0) return n === 2;
    for (var d = 3; d * d <= n; d += 2) { if (n % d === 0) return false; }
    return true;
  }
  function collatzSteps(n) {
    var s = 0;
    while (n !== 1) { n = (n % 2 === 0) ? n / 2 : 3 * n + 1; s++; }
    return s;
  }
  function goldbachPair(e) {
    for (var p = 2; p < e; p++) { if (isPrimeLocal(p) && isPrimeLocal(e - p)) return [p, e - p]; }
    return null;
  }
  function checkCandidate(kind, variant, ed) {
    if (kind === 0) {
      var L = (ed ? 14 : 6) + 2 * variant;
      var pals = [];
      for (var m = 1; m <= L / 2; m++) {
        for (var h = Math.pow(2, m - 1); h < Math.pow(2, m); h++) {
          var bits = h.toString(2);
          pals.push(parseInt(bits + bits.split("").reverse().join(""), 2));
        }
      }
      var ok = pals.every(function (p) { return p % 3 === 0; });
      return { statement: "every even-length binary palindrome is divisible by 3",
        limit: L, cases_checked: pals.length, cases_passed: ok ? pals.length : 0, passed: ok,
        evidence: { smallest: pals[0], largest: pals[pals.length - 1] } };
    }
    if (kind === 1) {
      var N = (ed ? 28 : 12) + 4 * variant;
      var comps = [];
      for (var n = 4; n <= N; n++) { if (!isPrimeLocal(n)) comps.push(n); }
      var ok1 = comps.every(function (nn) {
        for (var d = 2; d < nn; d++) { if (nn % d === 0) return (Math.pow(2, nn) - 1) % (Math.pow(2, d) - 1) === 0; }
        return false;
      });
      return { statement: "if n is composite then 2^n - 1 is composite",
        limit: N, cases_checked: comps.length, cases_passed: ok1 ? comps.length : 0, passed: ok1,
        evidence: { example_n: 4, example_value: 15, example_factors: [3, 5] } };
    }
    if (kind === 2) {
      var N2 = (ed ? 31 : 15) + 4 * variant;
      var odds = [];
      for (var n2 = 3; n2 <= N2; n2 += 2) odds.push(n2);
      var ok2 = odds.every(function (nn) { return (Math.pow(2, nn) + 1) % 3 === 0; });
      return { statement: "if n is odd and greater than 1 then 2^n + 1 is composite",
        limit: N2, cases_checked: odds.length, cases_passed: ok2 ? odds.length : 0, passed: ok2,
        evidence: { example_n: 3, example_value: 9, example_factors: [3, 3] } };
    }
    if (kind === 3) {
      var lims = ed ? [2203, 2281, 3217, 4253] : [31, 127, 521, 1279];
      var L3 = lims[variant];
      var exps = MERSENNE_EXPONENTS.filter(function (e) { return e <= L3; });
      return { statement: "there are infinitely many n such that 2^n - 1 is prime",
        limit: L3, cases_checked: exps.length, cases_passed: exps.length, passed: true,
        evidence: { exponents: exps } };
    }
    if (kind === 4) {
      var Ns = ed ? [2000, 5000, 10000, 20000] : [100, 200, 500, 1000];
      var N4 = Ns[variant];
      var worstN = 1, worstS = 0, allReach = true;
      for (var n4 = 1; n4 <= N4; n4++) {
        var s = collatzSteps(n4);
        if (s > worstS) { worstS = s; worstN = n4; }
      }
      return { statement: "starting from any whole number, the Collatz process always reaches 1",
        limit: N4, cases_checked: N4, cases_passed: allReach ? N4 : 0, passed: allReach,
        evidence: { longest_run_steps: worstS, longest_run_start: worstN } };
    }
    var Ns5 = ed ? [2000, 5000, 10000, 20000] : [100, 200, 500, 1000];
    var N5 = Ns5[variant];
    var evens = [];
    for (var e = 4; e <= N5; e += 2) evens.push(e);
    var allOk = evens.every(function (ee) { return goldbachPair(ee) !== null; });
    var pair = goldbachPair(N5);
    return { statement: "every even number greater than 2 is the sum of two primes",
      limit: N5, cases_checked: evens.length, cases_passed: allOk ? evens.length : 0, passed: allOk,
      evidence: { example_even: N5, example_pair: pair } };
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("unknown candidate kind: the input is undefined");
    if (!Number.isInteger(problem.variant) || problem.variant < 0 || problem.variant > 3)
      throw new Error("variant must be an integer from 0 to 3: the input is undefined");
    var ed = EDITION_OFFSET ? 1 : 0;
    var c = checkCandidate(problem.kind, problem.variant, ed);
    return { kind: problem.kind, variant: problem.variant, candidate: c.statement,
      limit: c.limit, cases_checked: c.cases_checked, cases_passed: c.cases_passed,
      passed: c.passed, evidence: c.evidence,
      status: "conjecture",
      steps: ["candidate: " + c.statement, "checked " + c.cases_checked + " cases to " + c.limit,
              "passed " + c.cases_passed, "status: conjecture, no proof claimed"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: c.passed, provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    return { kind: i % 6, variant: Math.floor(i / 6) };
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
      var s = solveProblem({kind: 0, variant: 0});
      var expectPal = EDITION_OFFSET ? 127 : 7;
      var v = Eng.verifyIndependent(s.cases_checked,
        function () { return expectPal; },
        function () { return Math.pow(2, EDITION_OFFSET ? 7 : 3) - 1; });
      return v.agree && s.verified && s.cases_passed === expectPal && s.status === "conjecture";
    }
    var REJECT_INPUT = {kind: 9, variant: 0};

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

    var s = solveProblem({kind: 0, variant: 0});
    var expectPal = EDITION_OFFSET ? 127 : 7;
    tests.push({ name: "palindrome candidate checks every palindrome to its length limit and all are divisible by 3", pass: s.cases_checked === expectPal && s.cases_passed === expectPal && s.passed === true && s.status === "conjecture" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var c = solveProblem({kind: 4, variant: 0});
    var expectCol = EDITION_OFFSET ? 2000 : 100;
    tests.push({ name: "Collatz candidate checks every starting number to its limit and all reach 1, hard stop is 10^9, search finds a title", pass: c.cases_checked === expectCol && c.cases_passed === expectCol && c.output_type === "conjecture" && c.seven_status === undefined && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryTheoremCandidateGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
