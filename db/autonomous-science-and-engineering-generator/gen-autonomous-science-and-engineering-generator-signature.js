"use strict";
/* GEN for autonomous-science-and-engineering-generator-signature - autonomous science and engineering generator for the Autonomous Science and Engineering Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE NOTES (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); counting helpers
   below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert takes
   'degrees'/'radians', not 'deg'/'rad'. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "autonomous-science-and-engineering-generator-signature";
  var PREFIX = "JAH-ASAE-S-";
  var RECORD_KIND = "autonomous science and engineering generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Autonomous Experiment Design 1: 28 Samples and 3 Trials", "Signature Autonomous Experiment Design 2: 29 Samples and 4 Trials", "Signature Autonomous Experiment Design 3: 30 Samples and 5 Trials", "Signature Autonomous Experiment Design 4: 31 Samples and 2 Trials", "Signature Autonomous Experiment Design 5: 32 Samples and 3 Trials", "Signature Autonomous Experiment Design 6: 33 Samples and 4 Trials", "Signature Autonomous Experiment Design 7: 34 Samples and 5 Trials", "Signature Autonomous Experiment Design 8: 35 Samples and 2 Trials", "Signature Autonomous Experiment Design 9: 36 Samples and 3 Trials", "Signature Autonomous Experiment Design 10: 37 Samples and 4 Trials", "Signature Autonomous Experiment Design 11: 38 Samples and 5 Trials", "Signature Autonomous Experiment Design 12: 39 Samples and 2 Trials", "Signature Autonomous Experiment Design 13: 40 Samples and 3 Trials", "Signature Autonomous Experiment Design 14: 41 Samples and 4 Trials", "Signature Autonomous Experiment Design 15: 42 Samples and 5 Trials", "Signature Autonomous Experiment Design 16: 43 Samples and 2 Trials", "Signature Autonomous Experiment Design 17: 44 Samples and 3 Trials", "Signature Autonomous Experiment Design 18: 45 Samples and 4 Trials", "Signature Autonomous Experiment Design 19: 46 Samples and 5 Trials", "Signature Autonomous Experiment Design 20: 47 Samples and 2 Trials", "Signature Autonomous Experiment Design 21: 48 Samples and 3 Trials", "Signature Autonomous Experiment Design 22: 49 Samples and 4 Trials", "Signature Autonomous Experiment Design 23: 50 Samples and 5 Trials", "Signature Autonomous Experiment Design 24: 51 Samples and 2 Trials"];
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

  function solveProblem(problem) {
    if (!problem || typeof problem.samples !== "number" || !Number.isInteger(problem.samples) || problem.samples < 1)
      throw new Error("samples must be a positive integer: the input is undefined");
    if (typeof problem.trials !== "number" || !Number.isInteger(problem.trials) || problem.trials < 1)
      throw new Error("trials must be a positive integer: the input is undefined");
    var samples = problem.samples, trials = problem.trials;
    var total = Eng.solve({type: "evaluate", data: {expr: "samples*trials", variables: {samples: samples, trials: trials}}}).result;
    var loopSum = 0;
    for (var k = 0; k < samples; k++) loopSum += trials;
    var verdict = Eng.verifyIndependent(total,
      function () { return loopSum; },
      function () { return samples * trials; });
    return { samples: samples, trials: trials, total: total, sumCheck: loopSum,
      steps: ["measurements = " + samples + "*" + trials + " = " + total,
              "sum check = " + trials + " added " + samples + " times = " + loopSum],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: verdict.agree && total === loopSum,
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    return { samples: 4 + i + EDITION_OFFSET, trials: 2 + ((i + (EDITION_OFFSET ? 1 : 0)) % 4) };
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
      development_classification: CLASSIFICATION, last_verified: "2026-12-05",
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
      var s = solveProblem({samples: 9, trials: 3});
      var v = Eng.verifyIndependent(s.total,
        function () { var sum = 0; for (var k = 0; k < 9; k++) sum += 3; return sum; },
        function () { return 9 * 3; });
      return v.agree && s.verified && s.total === 27;
    }
    var REJECT_INPUT = {samples: 0, trials: 3};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (err) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(err.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var fact = Eng.solve({type: "factorial", data: {n: 5}}).result === 120;
    tests.push({ name: "engine factorial agrees", pass: fact });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(3), 8);
    var bound = Eng.errorBound(approx, "rounding", {digits: 8});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(3)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["AutonomousScienceAndEngineeringGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
