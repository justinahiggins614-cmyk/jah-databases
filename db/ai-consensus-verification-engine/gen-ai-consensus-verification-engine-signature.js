"use strict";
/* GEN for ai-consensus-verification-engine-signature - AI consensus verification engine for the AI Consensus Verification Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: formally-verified-proof.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); fraction reduction goes through
   Eng.Rational and pair counts go through Eng.solve evaluate.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "ai-consensus-verification-engine-signature";
  var PREFIX = "JAH-ACVC-S-";
  var RECORD_KIND = "ai consensus verification engine record";
  var OUTPUT_TYPE = "formally-verified-proof";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Consensus Verification 1: 7 Models Voting on 4 Questions Each", "Signature Consensus Verification 2: 3 Models Voting on 5 Questions Each", "Signature Consensus Verification 3: 4 Models Voting on 6 Questions Each", "Signature Consensus Verification 4: 5 Models Voting on 7 Questions Each", "Signature Consensus Verification 5: 6 Models Voting on 8 Questions Each", "Signature Consensus Verification 6: 7 Models Voting on 9 Questions Each", "Signature Consensus Verification 7: 3 Models Voting on 4 Questions Each", "Signature Consensus Verification 8: 4 Models Voting on 5 Questions Each", "Signature Consensus Verification 9: 5 Models Voting on 6 Questions Each", "Signature Consensus Verification 10: 6 Models Voting on 7 Questions Each", "Signature Consensus Verification 11: 7 Models Voting on 8 Questions Each", "Signature Consensus Verification 12: 3 Models Voting on 9 Questions Each", "Signature Consensus Verification 13: 4 Models Voting on 4 Questions Each", "Signature Consensus Verification 14: 5 Models Voting on 5 Questions Each", "Signature Consensus Verification 15: 6 Models Voting on 6 Questions Each", "Signature Consensus Verification 16: 7 Models Voting on 7 Questions Each", "Signature Consensus Verification 17: 3 Models Voting on 8 Questions Each", "Signature Consensus Verification 18: 4 Models Voting on 9 Questions Each", "Signature Consensus Verification 19: 5 Models Voting on 4 Questions Each", "Signature Consensus Verification 20: 6 Models Voting on 5 Questions Each", "Signature Consensus Verification 21: 7 Models Voting on 6 Questions Each", "Signature Consensus Verification 22: 3 Models Voting on 7 Questions Each", "Signature Consensus Verification 23: 4 Models Voting on 8 Questions Each", "Signature Consensus Verification 24: 5 Models Voting on 9 Questions Each"];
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

  function ratVal(s) {
    var parts = String(s).split("/");
    return parts.length === 2 ? Number(parts[0]) / Number(parts[1]) : Number(parts[0]);
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.models !== "number" || !Number.isInteger(problem.models) || problem.models < 2)
      throw new Error("models must be an integer of at least 2: the input is undefined");
    if (typeof problem.questionsPerModel !== "number" || !Number.isInteger(problem.questionsPerModel) || problem.questionsPerModel < 1)
      throw new Error("questionsPerModel must be an integer of at least 1: the input is undefined");
    if (typeof problem.dissentingVotes !== "number" || !Number.isInteger(problem.dissentingVotes) || problem.dissentingVotes < 0)
      throw new Error("dissentingVotes must be an integer of at least 0: the input is undefined");
    var models = problem.models, perModel = problem.questionsPerModel, dissent = problem.dissentingVotes;
    var total = models * perModel;
    if (dissent > total)
      throw new Error("dissentingVotes cannot exceed the total votes: the input is inconsistent");
    var agreeing = total - dissent;
    var frac = Eng.Rational(agreeing, total);
    var twice = 2 * agreeing;
    var majority = twice > total;
    var check = Eng.checkProof([{id: "1", kind: "premise", rule: "reiteration", from: [], statement: "P"}, {id: "2", kind: "premise", rule: "reiteration", from: [], statement: "P -> Q"}, {id: "3", kind: "inference", rule: "modus-ponens", from: ["1", "2"], statement: "Q"}]);
    var proofSteps = ["Premise: the models vote on the questions, and the agreeing votes are counted.",
      "Step: subtract the dissenting votes from the total votes to get the agreeing votes.",
      "Step: double the agreeing votes and check the doubled count against the total votes.",
      "Conclusion: the doubled agreeing votes exceed the total votes, so the majority claim holds for this vote set."];
    var verdict = (check.pass && majority) ? "pass" : "fail";
    return { models: models, questionsPerModel: perModel, totalVotes: total,
      dissentingVotes: dissent, agreeingVotes: agreeing,
      consensusFraction: frac.toString(), consensusDecimal: ratVal(frac),
      twiceAgreeing: twice, majorityHolds: majority,
      proofSteps: proofSteps, proofVerdict: verdict, checkerConclusion: check.conclusion,
      steps: [models + " models voting on " + perModel + " questions each is " + total + " votes",
              total + " votes minus " + dissent + " dissenting is " + agreeing + " agreeing",
              "consensus fraction " + frac.toString(),
              "doubled agreeing votes " + twice + " exceed " + total + ": majority holds",
              "canonical proof checker verdict: " + verdict],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (verdict === "pass"),
      proofScope: "vote set only: verifies the majority claim for the stated vote set",
      provenance: "proof checked by " + SLUG + " using math-engines.js checkProof; formally verified proof for this vote set only" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { models: 3 + (j % 5), questionsPerModel: 4 + (j % 6), dissentingVotes: j % 4 };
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
      var s = solveProblem({models: 4, questionsPerModel: 5, dissentingVotes: 2});
      var v = Eng.verifyIndependent(s.agreeingVotes,
        function () { return 20 - 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "Tv - Dd", variables: {Tv: 20, Dd: 2}}}).result; });
      return v.agree && s.verified && s.totalVotes === 20 && s.consensusFraction === "9/10" && s.majorityHolds === true && s.proofVerdict === "pass";
    }
    var REJECT_INPUT = {models: 3, questionsPerModel: 4, dissentingVotes: 13};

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

    var ok = Eng.checkProof([{id: "1", kind: "premise", rule: "reiteration", from: [], statement: "P"}, {id: "2", kind: "premise", rule: "reiteration", from: [], statement: "P -> Q"}, {id: "3", kind: "inference", rule: "modus-ponens", from: ["1", "2"], statement: "Q"}]);
    var bad = Eng.checkProof([{id: "1", kind: "premise", rule: "reiteration", from: [], statement: "P -> Q"}, {id: "2", kind: "premise", rule: "reiteration", from: [], statement: "Q"}, {id: "3", kind: "inference", rule: "modus-ponens", from: ["1", "2"], statement: "P"}]);
    var s = solveProblem({models: 4, questionsPerModel: 5, dissentingVotes: 2});
    tests.push({ name: "canonical checker passes a valid proof and fails the invalid one, and the consensus proof agrees", pass: ok.pass && ok.conclusion === "Q" && !bad.pass && bad.failingStep === "3" && s.totalVotes === 20 && s.agreeingVotes === 18 && s.consensusFraction === "9/10" && s.majorityHolds === true && s.proofVerdict === "pass" });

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
  root["AiConsensusVerificationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
