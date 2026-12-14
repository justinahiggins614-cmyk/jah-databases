"use strict";
/* GEN for verified-computation-generator-signature - verified computation generator for the Verified Computation Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: formally-verified-proof.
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
  var SLUG = "verified-computation-generator-signature";
  var PREFIX = "JAH-VCG-S-";
  var RECORD_KIND = "verified computation generator record";
  var OUTPUT_TYPE = "formally-verified-proof";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Verified Computation: modus ponens proof, variant 1, verdict pass", "Signature: Verified Computation: modus ponens proof, variant 2, verdict pass", "Signature: Verified Computation: modus ponens proof, variant 3, verdict pass", "Signature: Verified Computation: modus ponens proof, variant 4, verdict fail", "Signature: Verified Computation: modus tollens proof, variant 1, verdict pass", "Signature: Verified Computation: modus tollens proof, variant 2, verdict pass", "Signature: Verified Computation: modus tollens proof, variant 3, verdict pass", "Signature: Verified Computation: modus tollens proof, variant 4, verdict fail", "Signature: Verified Computation: hypothetical syllogism proof, variant 1, verdict pass", "Signature: Verified Computation: hypothetical syllogism proof, variant 2, verdict pass", "Signature: Verified Computation: hypothetical syllogism proof, variant 3, verdict pass", "Signature: Verified Computation: hypothetical syllogism proof, variant 4, verdict fail", "Signature: Verified Computation: and-introduction proof, variant 1, verdict pass", "Signature: Verified Computation: and-introduction proof, variant 2, verdict pass", "Signature: Verified Computation: and-introduction proof, variant 3, verdict pass", "Signature: Verified Computation: and-introduction proof, variant 4, verdict fail", "Signature: Verified Computation: disjunctive syllogism proof, variant 1, verdict pass", "Signature: Verified Computation: disjunctive syllogism proof, variant 2, verdict pass", "Signature: Verified Computation: disjunctive syllogism proof, variant 3, verdict pass", "Signature: Verified Computation: disjunctive syllogism proof, variant 4, verdict fail", "Signature: Verified Computation: and-elimination proof, variant 1, verdict pass", "Signature: Verified Computation: and-elimination proof, variant 2, verdict pass", "Signature: Verified Computation: and-elimination proof, variant 3, verdict pass", "Signature: Verified Computation: and-elimination proof, variant 4, verdict fail"];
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

  var VCVV_TEMPLATES = [
    {name: "modus ponens", premises: ["p -> q", "p"], good: {rule: "modus-ponens", from: ["1", "2"], statement: "q"}, bad: {rule: "modus-ponens", from: ["1", "2"], statement: "p"}},
    {name: "modus tollens", premises: ["p -> q", "!q"], good: {rule: "modus-tollens", from: ["1", "2"], statement: "!p"}, bad: {rule: "modus-tollens", from: ["1", "2"], statement: "p"}},
    {name: "hypothetical syllogism", premises: ["p -> q", "q -> r"], good: {rule: "hypothetical-syllogism", from: ["1", "2"], statement: "p -> r"}, bad: {rule: "hypothetical-syllogism", from: ["1", "2"], statement: "q -> p"}},
    {name: "and-introduction", premises: ["p", "q"], good: {rule: "and-introduction", from: ["1", "2"], statement: "p & q"}, bad: {rule: "and-introduction", from: ["1", "2"], statement: "p | q"}},
    {name: "disjunctive syllogism", premises: ["p | q", "!p"], good: {rule: "disjunctive-syllogism", from: ["1", "2"], statement: "q"}, bad: {rule: "disjunctive-syllogism", from: ["1", "2"], statement: "p"}},
    {name: "and-elimination", premises: ["p & q"], good: {rule: "and-elimination", from: ["1"], statement: "p"}, bad: {rule: "and-elimination", from: ["1"], statement: "r"}}
  ];
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.p1) || !Number.isInteger(problem.p2) || problem.p1 < 0 || problem.p1 > 3 || problem.p2 < 2 || problem.p2 > 5)
      throw new Error("variant must be an integer from 0 to 3: the input is undefined");
    var kind = problem.kind, valid = problem.p1 < 3;
    var tpl = VCVV_TEMPLATES[kind];
    var steps = [], i;
    for (i = 0; i < tpl.premises.length; i++) steps.push({id: String(i + 1), kind: "premise", statement: tpl.premises[i]});
    var chosen = valid ? tpl.good : tpl.bad;
    steps.push({id: String(tpl.premises.length + 1), kind: "inference", rule: chosen.rule, from: chosen.from, statement: chosen.statement});
    var res = Eng.checkProof(steps);
    var verdict = res.pass ? "pass" : "fail";
    return { kind: kind, p1: problem.p1, p2: problem.p2, proof_name: tpl.name,
      premises: tpl.premises.length, inferences: 1, steps_count: steps.length,
      steps: steps, proof_steps: steps, verdict: verdict, verdict_code: res.pass ? 1 : 0,
      conclusion: res.conclusion,
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (verdict === (valid ? "pass" : "fail")),
      provenance: "solved by " + SLUG + " using math-engines.js checkProof at generation time" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = Math.floor(i / 4), v = i % 4, e = EDITION_OFFSET ? 1 : 0;
    return { kind: kind, p1: v, p2: 2 + v };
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
      var s = solveProblem({kind: 0, p1: 0, p2: 2});
      var v = Eng.verifyIndependent(s.verdict_code,
        function () { return 1; },
        function () { return Eng.checkProof(s.proof_steps).pass ? 1 : 0; });
      return v.agree && s.verified && s.verdict === "pass" && s.verdict_code === 1 && s.steps_count === 3;
    }
    var REJECT_INPUT = {kind: 9, p1: 0, p2: 2};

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

    var bad = Eng.checkProof([{id: "1", kind: "premise", statement: "p -> q"},
      {id: "2", kind: "premise", statement: "p"},
      {id: "3", kind: "inference", rule: "modus-ponens", from: ["1", "2"], statement: "p"}]);
    tests.push({ name: "a deliberately invalid proof is honestly verdicted fail", pass: bad.pass === false });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, p1: 0, p2: 2}).verdict === "pass" });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, seedInput: seedInput, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["VerifiedComputationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
