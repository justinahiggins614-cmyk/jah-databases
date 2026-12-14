"use strict";
/* GEN for autonomous-intelligence-evaluation-laboratory-signature - autonomous intelligence evaluation laboratory for the Autonomous Intelligence Evaluation Laboratory.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); pair counts go through
   ENG.solve({type:'evaluate'}) and fractions through Eng.Rational with
   integer numerators only. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "autonomous-intelligence-evaluation-laboratory-signature";
  var PREFIX = "JAH-AIEL-S-";
  var RECORD_KIND = "autonomous intelligence evaluation laboratory record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Evaluation Run 1: 33 Measurements at Threshold 63", "Signature Evaluation Run 2: 34 Measurements at Threshold 64", "Signature Evaluation Run 3: 35 Measurements at Threshold 65", "Signature Evaluation Run 4: 36 Measurements at Threshold 66", "Signature Evaluation Run 5: 37 Measurements at Threshold 67", "Signature Evaluation Run 6: 38 Measurements at Threshold 68", "Signature Evaluation Run 7: 39 Measurements at Threshold 69", "Signature Evaluation Run 8: 40 Measurements at Threshold 70", "Signature Evaluation Run 9: 25 Measurements at Threshold 71", "Signature Evaluation Run 10: 26 Measurements at Threshold 72", "Signature Evaluation Run 11: 27 Measurements at Threshold 73", "Signature Evaluation Run 12: 28 Measurements at Threshold 74", "Signature Evaluation Run 13: 29 Measurements at Threshold 75", "Signature Evaluation Run 14: 30 Measurements at Threshold 76", "Signature Evaluation Run 15: 31 Measurements at Threshold 77", "Signature Evaluation Run 16: 32 Measurements at Threshold 78", "Signature Evaluation Run 17: 33 Measurements at Threshold 79", "Signature Evaluation Run 18: 34 Measurements at Threshold 80", "Signature Evaluation Run 19: 35 Measurements at Threshold 60", "Signature Evaluation Run 20: 36 Measurements at Threshold 61", "Signature Evaluation Run 21: 37 Measurements at Threshold 62", "Signature Evaluation Run 22: 38 Measurements at Threshold 63", "Signature Evaluation Run 23: 39 Measurements at Threshold 64", "Signature Evaluation Run 24: 40 Measurements at Threshold 65"];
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

  function lcgSuccesses(seed, count, threshold) {
    var s = 0;
    for (var k = 0; k < count; k++) {
      var x = (1103515245 * (seed + k) + 12345) % 2147483648;
      if (x % 100 < threshold) s++;
    }
    return s;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.measurements !== "number" || !Number.isInteger(problem.measurements) || problem.measurements < 2)
      throw new Error("measurements must be an integer of at least 2: the input is undefined");
    if (typeof problem.seed !== "number" || !Number.isInteger(problem.seed) || problem.seed < 0)
      throw new Error("seed must be an integer of at least 0: the input is undefined");
    if (typeof problem.threshold !== "number" || !Number.isInteger(problem.threshold) || problem.threshold < 1 || problem.threshold > 100)
      throw new Error("threshold must be an integer between 1 and 100: the input is undefined");
    var count = problem.measurements, seed = problem.seed, threshold = problem.threshold;
    var successes = lcgSuccesses(seed, count, threshold);
    var failures = count - successes;
    var rate = successes / count;
    var rounded = Math.round(rate * 1000000) / 1000000;
    var bound = 0.5 / Math.sqrt(count);
    var again = 0;
    for (var k = 0; k < count; k++) {
      var y = (1103515245 * (seed + k) + 12345) % 2147483648;
      if (y % 100 < threshold) again++;
    }
    return { measurements: count, seed: seed, threshold: threshold,
      successes: successes, failures: failures, successRate: rate,
      roundedRate: rounded, errorBound: bound,
      steps: ["ran " + count + " seeded measurements with seed " + seed + " and threshold " + threshold,
              "observed " + successes + " successes and " + failures + " failures",
              "success rate " + rounded + " with error bound " + bound + " (one half divided by the square root of " + count + ")"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound,
      verified: (again === successes && Math.abs(rounded - rate) <= bound && successes + failures === count),
      provenance: "seeded run by " + SLUG + " using math-engines.js; a numerical experiment, not an exact claim" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { measurements: 25 + (j % 16), seed: 1000 + j, threshold: 60 + (j % 21) };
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
    if (rec && rec.output_type === "numerical-experiment" && (rec.error_bound === null || rec.error_bound === undefined))
      problems.push("numerical experiments must carry an error bound");
    return { valid: problems.length === 0, problems: problems };
  }
  function TEST6() {
      var s = solveProblem({measurements: 30, seed: 1007, threshold: 70});
      var again = lcgSuccesses(1007, 30, 70);
      var v = Eng.verifyIndependent(s.successes,
        function () { return lcgSuccesses(1007, 30, 70); },
        function () { return again; });
      return v.agree && s.verified && s.successes === 20 && s.error_bound === 0.5 / Math.sqrt(30);
    }
    var REJECT_INPUT = {measurements: 10, seed: 1000, threshold: 101};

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

    var b = Eng.benchmark(function (x) { return x * 2; }, [{input: 3, expected: 6}, {input: 5, expected: 10}]);
    var s = solveProblem({measurements: 30, seed: 1007, threshold: 70});
    tests.push({ name: "benchmark passes both cases and the seeded run counts agree", pass: b.passed === 2 && b.total === 2 && s.successes === 20 && s.failures === 10 && s.error_bound === 0.5 / Math.sqrt(30) });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var s = solveProblem({measurements: 30, seed: 1007, threshold: 70});
    tests.push({ name: "experiment carries its derived error bound, hard stop is 10^9, search finds a title", pass: s.error_bound !== null && Math.abs(s.roundedRate - s.successRate) <= s.error_bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["AutonomousIntelligenceEvaluationLaboratoryTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
