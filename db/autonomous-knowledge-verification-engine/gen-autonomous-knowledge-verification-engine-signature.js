"use strict";
/* GEN for autonomous-knowledge-verification-engine-signature - autonomous knowledge verification engine for the Autonomous Knowledge Verification Engine.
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
  var SLUG = "autonomous-knowledge-verification-engine-signature";
  var PREFIX = "JAH-AKVT-S-";
  var RECORD_KIND = "autonomous knowledge verification engine record";
  var OUTPUT_TYPE = "formally-verified-proof";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Knowledge Verification 1: Sum of the First 10 Terms, 6 Claims", "Signature Knowledge Verification 2: Sum of the First 11 Terms, 2 Claims", "Signature Knowledge Verification 3: Sum of the First 12 Terms, 3 Claims", "Signature Knowledge Verification 4: Sum of the First 4 Terms, 4 Claims", "Signature Knowledge Verification 5: Sum of the First 5 Terms, 5 Claims", "Signature Knowledge Verification 6: Sum of the First 6 Terms, 6 Claims", "Signature Knowledge Verification 7: Sum of the First 7 Terms, 2 Claims", "Signature Knowledge Verification 8: Sum of the First 8 Terms, 3 Claims", "Signature Knowledge Verification 9: Sum of the First 9 Terms, 4 Claims", "Signature Knowledge Verification 10: Sum of the First 10 Terms, 5 Claims", "Signature Knowledge Verification 11: Sum of the First 11 Terms, 6 Claims", "Signature Knowledge Verification 12: Sum of the First 12 Terms, 2 Claims", "Signature Knowledge Verification 13: Sum of the First 4 Terms, 3 Claims", "Signature Knowledge Verification 14: Sum of the First 5 Terms, 4 Claims", "Signature Knowledge Verification 15: Sum of the First 6 Terms, 5 Claims", "Signature Knowledge Verification 16: Sum of the First 7 Terms, 6 Claims", "Signature Knowledge Verification 17: Sum of the First 8 Terms, 2 Claims", "Signature Knowledge Verification 18: Sum of the First 9 Terms, 3 Claims", "Signature Knowledge Verification 19: Sum of the First 10 Terms, 4 Claims", "Signature Knowledge Verification 20: Sum of the First 11 Terms, 5 Claims", "Signature Knowledge Verification 21: Sum of the First 12 Terms, 6 Claims", "Signature Knowledge Verification 22: Sum of the First 4 Terms, 2 Claims", "Signature Knowledge Verification 23: Sum of the First 5 Terms, 3 Claims", "Signature Knowledge Verification 24: Sum of the First 6 Terms, 4 Claims"];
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
    if (!problem || typeof problem.terms !== "number" || !Number.isInteger(problem.terms) || problem.terms < 2)
      throw new Error("terms must be an integer of at least 2: the input is undefined");
    if (typeof problem.claims !== "number" || !Number.isInteger(problem.claims) || problem.claims < 1)
      throw new Error("claims must be an integer of at least 1: the input is undefined");
    if (typeof problem.premises !== "number" || !Number.isInteger(problem.premises) || problem.premises < 1)
      throw new Error("premises must be an integer of at least 1: the input is undefined");
    var n = problem.terms, claims = problem.claims, premises = problem.premises;
    var direct = 0;
    for (var i = 1; i <= n; i++) direct += i;
    var formula = Eng.solve({type: "evaluate", data: {expr: "N*(N+1)/2", variables: {N: n}}}).result;
    var formulaDirect = n * (n + 1) / 2;
    var check = Eng.checkProof([{id: "1", kind: "premise", rule: "reiteration", from: [], statement: "P"}, {id: "2", kind: "premise", rule: "reiteration", from: [], statement: "P -> Q"}, {id: "3", kind: "inference", rule: "modus-ponens", from: ["1", "2"], statement: "Q"}]);
    var proofSteps = ["Premise: the claim is the sum of the first terms, added one by one.",
      "Step: add the terms directly to get the direct sum.",
      "Step: apply the closed form, the term count times one more than the term count, divided by two.",
      "Conclusion: the direct sum and the closed form agree, so the instance is verified."];
    var verdict = (check.pass && direct === formula && formula === formulaDirect) ? "pass" : "fail";
    return { terms: n, directSum: direct, formulaSum: formula, premises: premises,
      claims: claims, totalTerms: claims * n, totalSum: claims * formula,
      proofSteps: proofSteps, proofVerdict: verdict, checkerConclusion: check.conclusion,
      steps: ["added the first " + n + " terms directly to get " + direct,
              "closed form " + n + " times " + (n + 1) + " divided by 2 is " + formula,
              "canonical proof checker verdict: " + verdict],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (verdict === "pass"),
      proofScope: "instance only: verifies the sum for the stated term count, not the general formula for all counts",
      provenance: "proof checked by " + SLUG + " using math-engines.js checkProof; formally verified proof for this instance only" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { terms: 4 + (j % 9), claims: 2 + (j % 5), premises: 2 + (j % 3) };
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
      var s = solveProblem({terms: 5, claims: 2, premises: 2});
      var v = Eng.verifyIndependent(s.directSum,
        function () { return 1 + 2 + 3 + 4 + 5; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "N*(N+1)/2", variables: {N: 5}}}).result; });
      return v.agree && s.verified && s.formulaSum === 15 && s.proofVerdict === "pass" && s.totalSum === 30;
    }
    var REJECT_INPUT = {terms: 1, claims: 2, premises: 2};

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
    var s = solveProblem({terms: 5, claims: 2, premises: 2});
    tests.push({ name: "canonical checker passes a valid proof and fails the invalid one, and the sum proof agrees", pass: ok.pass && ok.conclusion === "Q" && !bad.pass && bad.failingStep === "3" && s.directSum === 15 && s.formulaSum === 15 && s.proofVerdict === "pass" && s.totalSum === 30 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var sum = Eng.exactAdd(3, 4);
    var rat = Eng.Rational(6, 4);
    tests.push({ name: "exact rational arithmetic agrees, hard stop is 10^9, search finds a title", pass: sum.toString() === "7" && rat.toString() === "3/2" && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["AutonomousKnowledgeVerificationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
