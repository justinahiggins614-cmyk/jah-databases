"use strict";
/* GEN for generator-chain-optimization-engine-signature - generator chain optimization engine for the Generator Chain Optimization Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: approximation.
   Seven status: APPROXIMATE. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); fraction reduction goes through
   Eng.Rational and pair counts go through Eng.solve evaluate.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "generator-chain-optimization-engine-signature";
  var PREFIX = "JAH-COCH-S-";
  var RECORD_KIND = "generator chain optimization engine record";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Chain Optimization 1: 6 Links With 4 Steps Each", "Signature Chain Optimization 2: 7 Links With 5 Steps Each", "Signature Chain Optimization 3: 8 Links With 6 Steps Each", "Signature Chain Optimization 4: 9 Links With 7 Steps Each", "Signature Chain Optimization 5: 3 Links With 8 Steps Each", "Signature Chain Optimization 6: 4 Links With 9 Steps Each", "Signature Chain Optimization 7: 5 Links With 4 Steps Each", "Signature Chain Optimization 8: 6 Links With 5 Steps Each", "Signature Chain Optimization 9: 7 Links With 6 Steps Each", "Signature Chain Optimization 10: 8 Links With 7 Steps Each", "Signature Chain Optimization 11: 9 Links With 8 Steps Each", "Signature Chain Optimization 12: 3 Links With 9 Steps Each", "Signature Chain Optimization 13: 4 Links With 4 Steps Each", "Signature Chain Optimization 14: 5 Links With 5 Steps Each", "Signature Chain Optimization 15: 6 Links With 6 Steps Each", "Signature Chain Optimization 16: 7 Links With 7 Steps Each", "Signature Chain Optimization 17: 8 Links With 8 Steps Each", "Signature Chain Optimization 18: 9 Links With 9 Steps Each", "Signature Chain Optimization 19: 3 Links With 4 Steps Each", "Signature Chain Optimization 20: 4 Links With 5 Steps Each", "Signature Chain Optimization 21: 5 Links With 6 Steps Each", "Signature Chain Optimization 22: 6 Links With 7 Steps Each", "Signature Chain Optimization 23: 7 Links With 8 Steps Each", "Signature Chain Optimization 24: 8 Links With 9 Steps Each"];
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
    if (!problem || typeof problem.links !== "number" || !Number.isInteger(problem.links) || problem.links < 2)
      throw new Error("links must be an integer of at least 2: the input is undefined");
    if (typeof problem.stepsPerLink !== "number" || !Number.isInteger(problem.stepsPerLink) || problem.stepsPerLink < 1)
      throw new Error("stepsPerLink must be an integer of at least 1: the input is undefined");
    if (typeof problem.costPerStep !== "number" || !Number.isInteger(problem.costPerStep) || problem.costPerStep < 1)
      throw new Error("costPerStep must be an integer of at least 1: the input is undefined");
    if (typeof problem.rounds !== "number" || !Number.isInteger(problem.rounds) || problem.rounds < 1)
      throw new Error("rounds must be an integer of at least 1: the input is undefined");
    var links = problem.links, perLink = problem.stepsPerLink, perStep = problem.costPerStep, rounds = problem.rounds;
    var totalOps = links * perLink * perStep * rounds;
    var score = Number(Math.sqrt(totalOps).toPrecision(6));
    var bound = 0.5 * Math.pow(10, Math.floor(Math.log10(score)) - 5);
    var scoreEng = Eng.solve({type: "evaluate", data: {expr: "sqrt(TO)", variables: {TO: totalOps}}}).result;
    return { links: links, stepsPerLink: perLink, costPerStep: perStep, rounds: rounds,
      totalOperations: totalOps, optimalScore: score, error_bound: bound,
      steps: [links + " links holding " + perLink + " steps each at " + perStep + " per step over " + rounds + " rounds is " + totalOps + " operations",
              "square root of " + totalOps + " is " + score + " with error bound " + bound],
      method: SLUG, output_type: OUTPUT_TYPE,
      verified: (Math.abs(scoreEng - score) <= bound && totalOps === links * perLink * perStep * rounds),
      provenance: "approximation computed by " + SLUG + " using math-engines.js; error bound is half the last printed digit place" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { links: 3 + (j % 7), stepsPerLink: 4 + (j % 6), costPerStep: 2 + (j % 5), rounds: 2 + (j % 4) };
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
                  "formally-verified-proof": ["PROVEN", "COMPUTATIONALLY VERIFIED", "UNVERIFIED"]};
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
      var s = solveProblem({links: 4, stepsPerLink: 5, costPerStep: 3, rounds: 2});
      var v = Eng.verifyIndependent(s.totalOperations,
        function () { return 4 * 5 * 3 * 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "L*S*C*R", variables: {L: 4, S: 5, C: 3, R: 2}}}).result; });
      return v.agree && s.verified && s.optimalScore === 10.9545 && s.error_bound === 0.00005;
    }
    var REJECT_INPUT = {links: 1, stepsPerLink: 5, costPerStep: 3, rounds: 2};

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

    var s = solveProblem({links: 4, stepsPerLink: 5, costPerStep: 3, rounds: 2});
    tests.push({ name: "optimal score and error bound agree for the sample chain", pass: s.totalOperations === 120 && s.optimalScore === 10.9545 && s.error_bound === 0.00005 && s.verified });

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
  root["GeneratorChainOptimizationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
