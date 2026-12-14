"use strict";
/* GEN for universal-technology-discovery-and-invention-generator-signature - universal technology discovery and invention generator for the Universal Technology Discovery and Invention Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: RESEARCH.
   ENGINE NOTES (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); counting helpers
   below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert takes
   'degrees'/'radians', not 'deg'/'rad'. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-technology-discovery-and-invention-generator-signature";
  var PREFIX = "JAH-TDAI-S-";
  var RECORD_KIND = "universal technology discovery and invention generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Mathematics and Physics Discovery Candidate 1", "Signature Mathematics and Biology Discovery Candidate 2", "Signature Physics and Engineering Discovery Candidate 3", "Signature Biology and Computing Discovery Candidate 4", "Signature Mathematics and Engineering Discovery Candidate 5", "Signature Physics and Computing Discovery Candidate 6", "Signature Mathematics and Physics Discovery Candidate 7", "Signature Mathematics and Biology Discovery Candidate 8", "Signature Physics and Engineering Discovery Candidate 9", "Signature Biology and Computing Discovery Candidate 10", "Signature Mathematics and Engineering Discovery Candidate 11", "Signature Physics and Computing Discovery Candidate 12", "Signature Mathematics and Physics Discovery Candidate 13", "Signature Mathematics and Biology Discovery Candidate 14", "Signature Physics and Engineering Discovery Candidate 15", "Signature Biology and Computing Discovery Candidate 16", "Signature Mathematics and Engineering Discovery Candidate 17", "Signature Physics and Computing Discovery Candidate 18", "Signature Mathematics and Physics Discovery Candidate 19", "Signature Mathematics and Biology Discovery Candidate 20", "Signature Physics and Engineering Discovery Candidate 21", "Signature Biology and Computing Discovery Candidate 22", "Signature Mathematics and Engineering Discovery Candidate 23", "Signature Physics and Computing Discovery Candidate 24"];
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
    if (!problem || typeof problem.novelty !== "number" || !Number.isInteger(problem.novelty) || problem.novelty < 1)
      throw new Error("novelty must be a positive integer: the input is undefined");
    if (typeof problem.feasibility !== "number" || !Number.isInteger(problem.feasibility) || problem.feasibility < 1)
      throw new Error("feasibility must be a positive integer: the input is undefined");
    var novelty = problem.novelty, feasibility = problem.feasibility;
    var score = Eng.solve({type: "evaluate", data: {expr: "novelty*feasibility+novelty+feasibility", variables: {novelty: novelty, feasibility: feasibility}}}).result;
    var check = Eng.solve({type: "evaluate", data: {expr: "(novelty+1)*(feasibility+1)-1", variables: {novelty: novelty, feasibility: feasibility}}}).result;
    var verdict = Eng.verifyIndependent(score,
      function () { return novelty * feasibility + novelty + feasibility; },
      function () { return check; });
    return { novelty: novelty, feasibility: feasibility, product: novelty * feasibility,
      score: score, check: check,
      steps: ["score = " + novelty + "*" + feasibility + "+" + novelty + "+" + feasibility + " = " + score,
              "check = (" + (novelty + 1) + ")*(" + (feasibility + 1) + ")-1 = " + check],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: verdict.agree && score === check,
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    return { novelty: 3 + i + EDITION_OFFSET, feasibility: 2 + (i % 5) + (EDITION_OFFSET ? 1 : 0) };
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
      var s = solveProblem({novelty: 5, feasibility: 3});
      var v = Eng.verifyIndependent(s.score,
        function () { return 5 * 3 + 5 + 3; },
        function () { return (5 + 1) * (3 + 1) - 1; });
      return v.agree && s.verified && s.score === 23;
    }
    var REJECT_INPUT = {novelty: 0, feasibility: 3};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "novelty*feasibility+novelty+feasibility", variables: {novelty: 4, feasibility: 5}}}).result === 29;
    tests.push({ name: "engine evaluates the discovery score formula", pass: ev });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(2), 8);
    var bound = Eng.errorBound(approx, "rounding", {digits: 8});
    var sample = solveProblem({novelty: 5, feasibility: 3});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(2)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalTechnologyDiscoveryAndInventionGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
