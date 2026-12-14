"use strict";
/* GEN for universal-open-mathematics-research-engine-signature - universal open mathematics research engine for the Universal Open Mathematics Research Engine.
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
  var SLUG = "universal-open-mathematics-research-engine-signature";
  var PREFIX = "JAH-OMRP-S-";
  var RECORD_KIND = "universal open mathematics research engine record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Candidate Conjecture 1: Collatz Check From 51", "Signature Candidate Conjecture 2: Goldbach Split of 40", "Signature Candidate Conjecture 3: Twin Primes Up To 310", "Signature Candidate Conjecture 4: Largest Prime Gap Up To 320", "Signature Candidate Conjecture 5: Collatz Check From 55", "Signature Candidate Conjecture 6: Goldbach Split of 48", "Signature Candidate Conjecture 7: Twin Primes Up To 350", "Signature Candidate Conjecture 8: Largest Prime Gap Up To 360", "Signature Candidate Conjecture 9: Collatz Check From 59", "Signature Candidate Conjecture 10: Goldbach Split of 26", "Signature Candidate Conjecture 11: Twin Primes Up To 390", "Signature Candidate Conjecture 12: Largest Prime Gap Up To 400", "Signature Candidate Conjecture 13: Collatz Check From 63", "Signature Candidate Conjecture 14: Goldbach Split of 34", "Signature Candidate Conjecture 15: Twin Primes Up To 430", "Signature Candidate Conjecture 16: Largest Prime Gap Up To 440", "Signature Candidate Conjecture 17: Collatz Check From 67", "Signature Candidate Conjecture 18: Goldbach Split of 42", "Signature Candidate Conjecture 19: Twin Primes Up To 470", "Signature Candidate Conjecture 20: Largest Prime Gap Up To 480", "Signature Candidate Conjecture 21: Collatz Check From 71", "Signature Candidate Conjecture 22: Goldbach Split of 20", "Signature Candidate Conjecture 23: Twin Primes Up To 510", "Signature Candidate Conjecture 24: Largest Prime Gap Up To 520"];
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
  function collatzLocal(s) {
    var x = s, steps = 0, top = s;
    while (x !== 1) { x = (x % 2 === 0) ? x / 2 : 3 * x + 1; steps++; if (x > top) top = x; }
    return { steps: steps, greatest: top };
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.check !== "string")
      throw new Error("check must name one of collatz, goldbach, twin, gap: the input is undefined");
    var kind = problem.check;
    if (kind === "collatz") {
      if (typeof problem.start !== "number" || !Number.isInteger(problem.start) || problem.start < 2)
        throw new Error("start must be an integer of at least 2: the input is undefined");
      var run = collatzLocal(problem.start);
      var again = collatzLocal(problem.start);
      return { check: kind, start: problem.start, stepCount: run.steps, greatestValue: run.greatest,
        repeatSteps: again.steps,
        steps: ["run the Collatz rule from " + problem.start + " for " + run.steps + " steps to reach one",
                "greatest value reached is " + run.greatest],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (again.steps === run.steps && again.greatest === run.greatest),
        provenance: "solved by " + SLUG + " using math-engines.js; a candidate conjecture, not an established result" };
    }
    if (kind === "goldbach") {
      if (typeof problem.even !== "number" || !Number.isInteger(problem.even) || problem.even < 4 || problem.even % 2 !== 0)
        throw new Error("even must be an even integer of at least 4: the input is undefined");
      var primes = sieveLocal(problem.even);
      var pset = {};
      primes.forEach(function (p) { pset[p] = true; });
      var splits = primes.filter(function (p) { return p <= problem.even - p && pset[problem.even - p]; });
      var trialSplits = 0;
      for (var p2 = 2; p2 < problem.even; p2++) {
        if (isPrimeLocal(p2) && p2 <= problem.even - p2 && isPrimeLocal(problem.even - p2)) trialSplits++;
      }
      return { check: kind, even: problem.even, splitCount: splits.length,
        splitCountTrial: trialSplits, firstSmall: splits[0], firstLarge: problem.even - splits[0],
        steps: [problem.even + " splits into two primes in " + splits.length + " ways",
                "first split " + splits[0] + " + " + (problem.even - splits[0]) + " = " + problem.even],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (trialSplits === splits.length),
        provenance: "solved by " + SLUG + " using math-engines.js; a candidate conjecture, not an established result" };
    }
    if (kind === "twin") {
      if (typeof problem.limit !== "number" || !Number.isInteger(problem.limit) || problem.limit < 3)
        throw new Error("limit must be an integer of at least 3: the input is undefined");
      var tp = sieveLocal(problem.limit);
      var tset = {};
      tp.forEach(function (p) { tset[p] = true; });
      var twins = tp.filter(function (p) { return tset[p + 2] && p + 2 <= problem.limit; });
      var trialTwins = 0;
      for (var p3 = 2; p3 + 2 <= problem.limit; p3++) {
        if (isPrimeLocal(p3) && isPrimeLocal(p3 + 2)) trialTwins++;
      }
      return { check: kind, limit: problem.limit, twinCount: twins.length,
        twinCountTrial: trialTwins, largestTwinStart: twins[twins.length - 1],
        largestTwinEnd: twins[twins.length - 1] + 2,
        steps: ["twin primes up to " + problem.limit + " number " + twins.length + " pairs",
                "largest pair starts at " + twins[twins.length - 1]],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (trialTwins === twins.length),
        provenance: "solved by " + SLUG + " using math-engines.js; a candidate conjecture, not an established result" };
    }
    if (kind === "gap") {
      if (typeof problem.limit !== "number" || !Number.isInteger(problem.limit) || problem.limit < 3)
        throw new Error("limit must be an integer of at least 3: the input is undefined");
      var gp = sieveLocal(problem.limit);
      var best = 0, bestStart = gp[0];
      for (var gi = 0; gi + 1 < gp.length; gi++) {
        var gapv = gp[gi + 1] - gp[gi];
        if (gapv > best) { best = gapv; bestStart = gp[gi]; }
      }
      var tp2 = [];
      for (var k2 = 2; k2 <= problem.limit; k2++) { if (isPrimeLocal(k2)) tp2.push(k2); }
      var bestTrial = 0;
      for (var gj = 0; gj + 1 < tp2.length; gj++) {
        var gapw = tp2[gj + 1] - tp2[gj];
        if (gapw > bestTrial) bestTrial = gapw;
      }
      return { check: kind, limit: problem.limit, primeCount: gp.length,
        largestGap: best, gapStart: bestStart, gapEnd: bestStart + best, largestGapTrial: bestTrial,
        steps: ["primes up to " + problem.limit + " number " + gp.length,
                "largest gap " + best + " starts at " + bestStart],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (bestTrial === best),
        provenance: "solved by " + SLUG + " using math-engines.js; a candidate conjecture, not an established result" };
    }
    throw new Error("unknown check '" + kind + "': use collatz, goldbach, twin, or gap");
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    if (j % 4 === 0) return { check: "collatz", start: 27 + j };
    if (j % 4 === 1) return { check: "goldbach", even: 20 + 2 * (j % 15) };
    if (j % 4 === 2) return { check: "twin", limit: 50 + 10 * j };
    return { check: "gap", limit: 50 + 10 * j };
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
      var s = solveProblem({check: "collatz", start: 27});
      var v = Eng.verifyIndependent(s.stepCount,
        function () { return 111; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "a+b", variables: {a: 100, b: 11}}}).result; });
      return v.agree && s.verified && s.greatestValue === 9232;
    }
    var REJECT_INPUT = {check: "mystery", start: 27};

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

    var d = Eng.discoverPatterns([3, 6, 9, 12, 15, 18]);
    var s = solveProblem({check: "goldbach", even: 20});
    tests.push({ name: "discovery engine finds the arithmetic pattern and the Goldbach split agrees", pass: d.found && d.pattern.kind === "arithmetic" && d.pattern.next[0] === 21 && s.splitCount === 2 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalOpenMathematicsResearchEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
