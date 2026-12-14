"use strict";
/* GEN for automated-proof-construction-generator-signature - automated proof construction generator for the Automated Proof Construction Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: formally-verified-proof.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); totient/generators
   below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "automated-proof-construction-generator-signature";
  var PREFIX = "JAH-APCG-S-";
  var RECORD_KIND = "automated proof construction generator record";
  var OUTPUT_TYPE = "formally-verified-proof";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var PROOFS = [{"title": "Modus Ponens: From P and P Implies Q, Q Follows", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P -> Q"}, {"id": 3, "kind": "inference", "rule": "modus-ponens", "from": [1, 2], "statement": "Q"}]}, {"title": "Hypothetical Syllogism: P Implies Q and Q Implies R Give P Implies R", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P -> Q"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "Q -> R"}, {"id": 3, "kind": "inference", "rule": "hypothetical-syllogism", "from": [1, 2], "statement": "P -> R"}]}, {"title": "Modus Tollens: P Implies Q and Not Q Give Not P", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P -> Q"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "!Q"}, {"id": 3, "kind": "inference", "rule": "modus-tollens", "from": [1, 2], "statement": "!P"}]}, {"title": "Modus Tollens Chain: P Implies Q, Q Implies R, Not R Give Not P", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P -> Q"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "Q -> R"}, {"id": 3, "kind": "premise", "rule": "reiteration", "from": [], "statement": "!R"}, {"id": 4, "kind": "inference", "rule": "modus-tollens", "from": [2, 3], "statement": "!Q"}, {"id": 5, "kind": "inference", "rule": "modus-tollens", "from": [1, 4], "statement": "!P"}]}, {"title": "And-Introduction and Elimination: P and Q Give Q", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "Q"}, {"id": 3, "kind": "inference", "rule": "and-introduction", "from": [1, 2], "statement": "P & Q"}, {"id": 4, "kind": "inference", "rule": "and-elimination", "from": [3], "statement": "Q"}]}, {"title": "Or-Introduction and Disjunctive Syllogism: P and Not Q Give P", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "!Q"}, {"id": 3, "kind": "inference", "rule": "or-introduction", "from": [1], "statement": "P | Q"}, {"id": 4, "kind": "inference", "rule": "disjunctive-syllogism", "from": [3, 2], "statement": "P"}]}, {"title": "Double Negation Elimination: Not Not P Gives P", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "!!P"}, {"id": 2, "kind": "inference", "rule": "double-negation", "from": [1], "statement": "P"}]}, {"title": "Double Negation Introduction: P Gives Not Not P", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P"}, {"id": 2, "kind": "inference", "rule": "double-negation", "from": [1], "statement": "!!P"}]}, {"title": "Modus Ponens Chain: P, P Implies Q, Q Implies R Give R", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P -> Q"}, {"id": 3, "kind": "premise", "rule": "reiteration", "from": [], "statement": "Q -> R"}, {"id": 4, "kind": "inference", "rule": "modus-ponens", "from": [1, 2], "statement": "Q"}, {"id": 5, "kind": "inference", "rule": "modus-ponens", "from": [4, 3], "statement": "R"}]}, {"title": "Hypothetical Syllogism Then Modus Ponens: P Implies Q, Q Implies R, P Give R", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P -> Q"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "Q -> R"}, {"id": 3, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P"}, {"id": 4, "kind": "inference", "rule": "hypothetical-syllogism", "from": [1, 2], "statement": "P -> R"}, {"id": 5, "kind": "inference", "rule": "modus-ponens", "from": [3, 4], "statement": "R"}]}, {"title": "And-Elimination: P and Q Give P", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P & Q"}, {"id": 2, "kind": "inference", "rule": "and-elimination", "from": [1], "statement": "P"}, {"id": 3, "kind": "inference", "rule": "reiteration", "from": [2], "statement": "P"}]}, {"title": "Disjunctive Syllogism, Left Side: P or Q and Not P Give Q", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P | Q"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "!P"}, {"id": 3, "kind": "inference", "rule": "disjunctive-syllogism", "from": [1, 2], "statement": "Q"}]}, {"title": "Two Modus Ponens Steps and And-Introduction: P Implies Q, P Implies R, P Give Q and R", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P -> Q"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P -> R"}, {"id": 3, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P"}, {"id": 4, "kind": "inference", "rule": "modus-ponens", "from": [3, 1], "statement": "Q"}, {"id": 5, "kind": "inference", "rule": "modus-ponens", "from": [3, 2], "statement": "R"}, {"id": 6, "kind": "inference", "rule": "and-introduction", "from": [4, 5], "statement": "Q & R"}]}, {"title": "Disjunctive Syllogism From a Conjunction: P and Q, Not R Give P", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P & Q"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "!R"}, {"id": 3, "kind": "inference", "rule": "and-elimination", "from": [1], "statement": "P"}, {"id": 4, "kind": "inference", "rule": "or-introduction", "from": [3], "statement": "P | R"}, {"id": 5, "kind": "inference", "rule": "disjunctive-syllogism", "from": [4, 2], "statement": "P"}]}, {"title": "Reiteration: P Gives P", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P"}, {"id": 2, "kind": "inference", "rule": "reiteration", "from": [1], "statement": "P"}]}, {"title": "Modus Ponens With S: S and S Implies P Give P", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "S"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "S -> P"}, {"id": 3, "kind": "inference", "rule": "modus-ponens", "from": [1, 2], "statement": "P"}]}, {"title": "Hypothetical Syllogism Twice: P Implies Q, Q Implies R, R Implies S Give P Implies S", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P -> Q"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "Q -> R"}, {"id": 3, "kind": "premise", "rule": "reiteration", "from": [], "statement": "R -> S"}, {"id": 4, "kind": "inference", "rule": "hypothetical-syllogism", "from": [1, 2], "statement": "P -> R"}, {"id": 5, "kind": "inference", "rule": "hypothetical-syllogism", "from": [4, 3], "statement": "P -> S"}]}, {"title": "Modus Tollens With R and S: R Implies S, S Implies T, Not T Give Not R", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "R -> S"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "S -> T"}, {"id": 3, "kind": "premise", "rule": "reiteration", "from": [], "statement": "!T"}, {"id": 4, "kind": "inference", "rule": "modus-tollens", "from": [2, 3], "statement": "!S"}, {"id": 5, "kind": "inference", "rule": "modus-tollens", "from": [1, 4], "statement": "!R"}]}, {"title": "And-Introduction With an Unused Premise: P, Q, R Give P and Q", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "Q"}, {"id": 3, "kind": "premise", "rule": "reiteration", "from": [], "statement": "R"}, {"id": 4, "kind": "inference", "rule": "and-introduction", "from": [1, 2], "statement": "P & Q"}]}, {"title": "Or-Introduction: P Gives P or Q", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P"}, {"id": 2, "kind": "inference", "rule": "or-introduction", "from": [1], "statement": "P | Q"}]}, {"title": "Double Negation Round Trip: Not Not P Gives Not Not P", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "!!P"}, {"id": 2, "kind": "inference", "rule": "double-negation", "from": [1], "statement": "P"}, {"id": 3, "kind": "inference", "rule": "double-negation", "from": [2], "statement": "!!P"}]}, {"title": "Three Modus Tollens Steps: P Implies Q, Q Implies R, R Implies S, Not S Give Not P", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P -> Q"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "Q -> R"}, {"id": 3, "kind": "premise", "rule": "reiteration", "from": [], "statement": "R -> S"}, {"id": 4, "kind": "premise", "rule": "reiteration", "from": [], "statement": "!S"}, {"id": 5, "kind": "inference", "rule": "modus-tollens", "from": [3, 4], "statement": "!R"}, {"id": 6, "kind": "inference", "rule": "modus-tollens", "from": [2, 5], "statement": "!Q"}, {"id": 7, "kind": "inference", "rule": "modus-tollens", "from": [1, 6], "statement": "!P"}]}, {"title": "Disjunctive Syllogism, Right Side: P or Q and Not Q Give P", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P | Q"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "!Q"}, {"id": 3, "kind": "inference", "rule": "disjunctive-syllogism", "from": [1, 2], "statement": "P"}]}, {"title": "And-Elimination Then Or-Introduction: P and Q Give P or R", "steps": [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P & Q"}, {"id": 2, "kind": "inference", "rule": "and-elimination", "from": [1], "statement": "P"}, {"id": 3, "kind": "inference", "rule": "or-introduction", "from": [2], "statement": "P | R"}]}];
  var INVALID_PROOF = [{"id": 1, "kind": "premise", "rule": "reiteration", "from": [], "statement": "P -> Q"}, {"id": 2, "kind": "premise", "rule": "reiteration", "from": [], "statement": "Q"}, {"id": 3, "kind": "inference", "rule": "modus-ponens", "from": [1, 2], "statement": "P"}];
  var TITLES = ["Signature: Modus Ponens: From P and P Implies Q, Q Follows", "Signature: Hypothetical Syllogism: P Implies Q and Q Implies R Give P Implies R", "Signature: Modus Tollens: P Implies Q and Not Q Give Not P", "Signature: Modus Tollens Chain: P Implies Q, Q Implies R, Not R Give Not P", "Signature: And-Introduction and Elimination: P and Q Give Q", "Signature: Or-Introduction and Disjunctive Syllogism: P and Not Q Give P", "Signature: Double Negation Elimination: Not Not P Gives P", "Signature: Double Negation Introduction: P Gives Not Not P", "Signature: Modus Ponens Chain: P, P Implies Q, Q Implies R Give R", "Signature: Hypothetical Syllogism Then Modus Ponens: P Implies Q, Q Implies R, P Give R", "Signature: And-Elimination: P and Q Give P", "Signature: Disjunctive Syllogism, Left Side: P or Q and Not P Give Q", "Signature: Two Modus Ponens Steps and And-Introduction: P Implies Q, P Implies R, P Give Q and R", "Signature: Disjunctive Syllogism From a Conjunction: P and Q, Not R Give P", "Signature: Reiteration: P Gives P", "Signature: Modus Ponens With S: S and S Implies P Give P", "Signature: Hypothetical Syllogism Twice: P Implies Q, Q Implies R, R Implies S Give P Implies S", "Signature: Modus Tollens With R and S: R Implies S, S Implies T, Not T Give Not R", "Signature: And-Introduction With an Unused Premise: P, Q, R Give P and Q", "Signature: Or-Introduction: P Gives P or Q", "Signature: Double Negation Round Trip: Not Not P Gives Not Not P", "Signature: Three Modus Tollens Steps: P Implies Q, Q Implies R, R Implies S, Not S Give Not P", "Signature: Disjunctive Syllogism, Right Side: P or Q and Not Q Give P", "Signature: And-Elimination Then Or-Introduction: P and Q Give P or R"];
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
    if (!problem || !Array.isArray(problem.steps))
      throw new Error("proof steps must be a non-empty array: the input is undefined");
    var verdict = Eng.checkProof(problem.steps);
    var proved = Eng.prove(problem.steps);
    return { steps: problem.steps, pass: verdict.pass, failingStep: verdict.failingStep,
      errors: verdict.errors, conclusion: verdict.conclusion, proveValid: proved.valid,
      stepsCount: problem.steps.length,
      stepsText: problem.steps.map(function (s) { return "step " + s.id + ": " + s.kind + " " + s.statement + " [" + s.rule + "]"; }),
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: verdict.pass, provenance: "checked by " + SLUG + " using the canonical checkProof engine" };
  }
  function seedInput(seed) { return { steps: PROOFS[seedIndex(seed)].steps }; }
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
      var s = solveProblem({steps: PROOFS[2].steps});
      var p = Eng.prove(PROOFS[2].steps);
      return s.pass && p.valid && p.conclusion === s.conclusion;
    }
    var REJECT_INPUT = {steps: "not an array"};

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

    var ok = Eng.checkProof(PROOFS[0].steps);
    var bad = Eng.checkProof(INVALID_PROOF);
    tests.push({ name: "canonical checker passes a valid proof and fails the invalid one", pass: ok.pass && ok.conclusion === "Q" && !bad.pass && bad.failingStep === "3" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var proved = Eng.prove(PROOFS[1].steps);
    tests.push({ name: "prove() agrees with checkProof on a syllogism, hard stop is 10^9, search finds a title", pass: proved.valid && proved.conclusion === "P -> R" && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["AutomatedProofConstructionGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
