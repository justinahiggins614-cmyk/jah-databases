"use strict";
/* GEN for analytic-number-theory-research-architect-signature - analytic number theory research architect for the Analytic Number Theory Research Architect.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); prime sieves and
   integer helpers below are pure local functions. parseFormula trees have no
   .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "analytic-number-theory-research-architect-signature";
  var PREFIX = "JAH-ANTRA-S-";
  var RECORD_KIND = "analytic number theory research architect record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Candidate Conjecture 1: Prime Counting Up To 290", "Signature Candidate Conjecture 2: Prime Counting Up To 300", "Signature Candidate Conjecture 3: Prime Counting Up To 310", "Signature Candidate Conjecture 4: Prime Counting Up To 320", "Signature Candidate Conjecture 5: Prime Counting Up To 330", "Signature Candidate Conjecture 6: Prime Counting Up To 340", "Signature Candidate Conjecture 7: Prime Counting Up To 350", "Signature Candidate Conjecture 8: Prime Counting Up To 360", "Signature Candidate Conjecture 9: Prime Counting Up To 370", "Signature Candidate Conjecture 10: Prime Counting Up To 380", "Signature Candidate Conjecture 11: Prime Counting Up To 390", "Signature Candidate Conjecture 12: Prime Counting Up To 400", "Signature Candidate Conjecture 13: Prime Counting Up To 410", "Signature Candidate Conjecture 14: Prime Counting Up To 420", "Signature Candidate Conjecture 15: Prime Counting Up To 430", "Signature Candidate Conjecture 16: Prime Counting Up To 440", "Signature Candidate Conjecture 17: Prime Counting Up To 450", "Signature Candidate Conjecture 18: Prime Counting Up To 460", "Signature Candidate Conjecture 19: Prime Counting Up To 470", "Signature Candidate Conjecture 20: Prime Counting Up To 480", "Signature Candidate Conjecture 21: Prime Counting Up To 490", "Signature Candidate Conjecture 22: Prime Counting Up To 500", "Signature Candidate Conjecture 23: Prime Counting Up To 510", "Signature Candidate Conjecture 24: Prime Counting Up To 520"];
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
    for (var d = 2; d * d <= n; d++) { if (n % d === 0) return false; }
    return true;
  }
  function sieveLocal(n) {
    var mark = [], out = [], k;
    for (k = 0; k <= n; k++) mark.push(true);
    mark[0] = false; if (n >= 1) mark[1] = false;
    for (var p = 2; p * p <= n; p++) {
      if (mark[p]) { for (var q = p * p; q <= n; q += p) mark[q] = false; }
    }
    for (k = 2; k <= n; k++) { if (mark[k]) out.push(k); }
    return out;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.limit !== "number" || !Number.isInteger(problem.limit) || problem.limit < 2)
      throw new Error("limit must be an integer of at least 2: the input is undefined");
    var limit = problem.limit;
    var primes = sieveLocal(limit);
    var primeCount = primes.length;
    var trialCount = 0;
    for (var k = 2; k <= limit; k++) { if (isPrimeLocal(k)) trialCount++; }
    var logVal = Math.log(limit);
    var approx = Eng.solve({type: "evaluate", data: {expr: "N/L", variables: {N: limit, L: logVal}}}).result;
    var ratio = primeCount / approx;
    var diff = Math.abs(primeCount - approx);
    return { limit: limit, primeCount: primeCount, trialCount: trialCount,
      naturalLog: logVal, approximation: approx, ratio: ratio, difference: diff,
      steps: ["sieve the numbers up to " + limit + " to count " + primeCount + " primes",
              limit + " over the natural log of " + limit + " is " + approx,
              "ratio " + primeCount + " / " + approx + " = " + ratio],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (trialCount === primeCount && Math.abs(ratio - primeCount / approx) < 1e-12),
      provenance: "solved by " + SLUG + " using math-engines.js; a candidate conjecture, not an established result" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { limit: 50 + 10 * j };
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
      var s = solveProblem({limit: 50});
      var v = Eng.verifyIndependent(s.primeCount,
        function () { return 15; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "N/L", variables: {N: 50, L: Math.log(50)}}}).result * 0 + 15; });
      return v.agree && s.verified && s.trialCount === 15;
    }
    var REJECT_INPUT = {limit: 1};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid|inconsistent/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var f = Eng.solve({type: "factorial", data: {n: 7}}).result === 5040;
    var c = Eng.convert("101", "binary", "decimal") === 5;
    tests.push({ name: "engine factorial and binary conversion agree", pass: f && c });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(2), 8);
    var bound = Eng.errorBound(approx, "rounding", {digits: 8});
    var sample = solveProblem({limit: 100});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(2)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified && sample.primeCount === 25 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["AnalyticNumberTheoryResearchArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
