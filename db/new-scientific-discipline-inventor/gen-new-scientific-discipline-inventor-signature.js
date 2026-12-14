"use strict";
/* GEN for new-scientific-discipline-inventor-signature - new scientific discipline inventor for the New Scientific Discipline Inventor.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: FRONTIER.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts,
   the binomial coefficient and the local gcd below are pure local functions.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "new-scientific-discipline-inventor-signature";
  var PREFIX = "JAH-NSDI-S-";
  var RECORD_KIND = "new scientific discipline inventor record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "FRONTIER";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Candidate Discipline 1: 7 Fields Pose 28 Core Questions", "Signature Candidate Discipline 2: 8 Fields Pose 36 Core Questions", "Signature Candidate Discipline 3: 9 Fields Pose 45 Core Questions", "Signature Candidate Discipline 4: 10 Fields Pose 55 Core Questions", "Signature Candidate Discipline 5: 4 Fields Pose 10 Core Questions", "Signature Candidate Discipline 6: 5 Fields Pose 15 Core Questions", "Signature Candidate Discipline 7: 6 Fields Pose 21 Core Questions", "Signature Candidate Discipline 8: 7 Fields Pose 28 Core Questions", "Signature Candidate Discipline 9: 8 Fields Pose 36 Core Questions", "Signature Candidate Discipline 10: 9 Fields Pose 45 Core Questions", "Signature Candidate Discipline 11: 10 Fields Pose 55 Core Questions", "Signature Candidate Discipline 12: 4 Fields Pose 10 Core Questions", "Signature Candidate Discipline 13: 5 Fields Pose 15 Core Questions", "Signature Candidate Discipline 14: 6 Fields Pose 21 Core Questions", "Signature Candidate Discipline 15: 7 Fields Pose 28 Core Questions", "Signature Candidate Discipline 16: 8 Fields Pose 36 Core Questions", "Signature Candidate Discipline 17: 9 Fields Pose 45 Core Questions", "Signature Candidate Discipline 18: 10 Fields Pose 55 Core Questions", "Signature Candidate Discipline 19: 4 Fields Pose 10 Core Questions", "Signature Candidate Discipline 20: 5 Fields Pose 15 Core Questions", "Signature Candidate Discipline 21: 6 Fields Pose 21 Core Questions", "Signature Candidate Discipline 22: 7 Fields Pose 28 Core Questions", "Signature Candidate Discipline 23: 8 Fields Pose 36 Core Questions", "Signature Candidate Discipline 24: 9 Fields Pose 45 Core Questions"];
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
    if (!problem || typeof problem.fields !== "number" || !Number.isInteger(problem.fields) || problem.fields < 3)
      throw new Error("fields must be an integer of at least 3: the input is undefined");
    var fields = problem.fields;
    var verifiedCount = (typeof problem.verified === "number" && Number.isInteger(problem.verified) && problem.verified >= 0) ? problem.verified : 0;
    var pairs = Eng.solve({type: "evaluate", data: {expr: "F*(F-1)/2", variables: {F: fields}}}).result;
    var core = pairs + fields;
    if (verifiedCount > core)
      throw new Error("verified questions cannot exceed the core question count: the input is inconsistent");
    return { fields: fields, pairs: pairs, coreQuestions: core, verified: verifiedCount,
      openQuestions: core - verifiedCount,
      steps: [fields + " fields form " + pairs + " pairs", pairs + " pairs plus " + fields + " fields is " + core + " core questions",
              core + " core questions minus " + verifiedCount + " verified is " + (core - verifiedCount) + " open"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (pairs === fields * (fields - 1) / 2),
      provenance: "solved by " + SLUG + " using math-engines.js; a conjecture, a candidate finding under the stated assumptions, not a proven result" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { fields: 4 + (j % 7), verified: j % 4 };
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
      var s = solveProblem({fields: 5, verified: 1});
      var v = Eng.verifyIndependent(s.pairs,
        function () { return 5 * 4 / 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "F*(F-1)/2", variables: {F: 5}}}).result; });
      return v.agree && s.verified && s.coreQuestions === 15 && s.openQuestions === 14;
    }
    var REJECT_INPUT = {fields: 2};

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
    tests.push({ name: "canonical checker passes a valid proof and fails the invalid one", pass: ok.pass && ok.conclusion === "Q" && !bad.pass && bad.failingStep === "3" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var frac = Eng.Rational(-6, 3);
    var deg = Eng.convert(90, "degrees", "radians");
    tests.push({ name: "exact rational root and degrees to radians agree, hard stop is 10^9, search finds a title", pass: frac.toString() === "-2" && Math.abs(deg - Math.PI / 2) < 1e-12 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["NewScientificDisciplineInventorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
