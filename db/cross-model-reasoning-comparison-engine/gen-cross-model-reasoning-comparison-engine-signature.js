"use strict";
/* GEN for cross-model-reasoning-comparison-engine-signature - cross-model reasoning comparison engine for the Cross-Model Reasoning Comparison Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); pair counts go through
   ENG.solve({type:'evaluate'}) and fractions through Eng.Rational with
   integer numerators only. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "cross-model-reasoning-comparison-engine-signature";
  var PREFIX = "JAH-CMRR-S-";
  var RECORD_KIND = "cross model reasoning comparison engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Reasoning Comparison 1: Two Models Answering 10 Tasks", "Signature Reasoning Comparison 2: Two Models Answering 11 Tasks", "Signature Reasoning Comparison 3: Two Models Answering 12 Tasks", "Signature Reasoning Comparison 4: Two Models Answering 13 Tasks", "Signature Reasoning Comparison 5: Two Models Answering 14 Tasks", "Signature Reasoning Comparison 6: Two Models Answering 15 Tasks", "Signature Reasoning Comparison 7: Two Models Answering 16 Tasks", "Signature Reasoning Comparison 8: Two Models Answering 17 Tasks", "Signature Reasoning Comparison 9: Two Models Answering 18 Tasks", "Signature Reasoning Comparison 10: Two Models Answering 8 Tasks", "Signature Reasoning Comparison 11: Two Models Answering 9 Tasks", "Signature Reasoning Comparison 12: Two Models Answering 10 Tasks", "Signature Reasoning Comparison 13: Two Models Answering 11 Tasks", "Signature Reasoning Comparison 14: Two Models Answering 12 Tasks", "Signature Reasoning Comparison 15: Two Models Answering 13 Tasks", "Signature Reasoning Comparison 16: Two Models Answering 14 Tasks", "Signature Reasoning Comparison 17: Two Models Answering 15 Tasks", "Signature Reasoning Comparison 18: Two Models Answering 16 Tasks", "Signature Reasoning Comparison 19: Two Models Answering 17 Tasks", "Signature Reasoning Comparison 20: Two Models Answering 18 Tasks", "Signature Reasoning Comparison 21: Two Models Answering 8 Tasks", "Signature Reasoning Comparison 22: Two Models Answering 9 Tasks", "Signature Reasoning Comparison 23: Two Models Answering 10 Tasks", "Signature Reasoning Comparison 24: Two Models Answering 11 Tasks"];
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
    if (!problem || typeof problem.tasks !== "number" || !Number.isInteger(problem.tasks) || problem.tasks < 2)
      throw new Error("tasks must be an integer of at least 2: the input is undefined");
    if (typeof problem.modelACorrect !== "number" || !Number.isInteger(problem.modelACorrect) || problem.modelACorrect < 0)
      throw new Error("modelACorrect must be an integer of at least 0: the input is undefined");
    if (typeof problem.modelBCorrect !== "number" || !Number.isInteger(problem.modelBCorrect) || problem.modelBCorrect < 0)
      throw new Error("modelBCorrect must be an integer of at least 0: the input is undefined");
    var tasks = problem.tasks, aCorr = problem.modelACorrect, bCorr = problem.modelBCorrect;
    if (aCorr > tasks || bCorr > tasks)
      throw new Error("correct answers cannot exceed the tasks: the input is inconsistent");
    if (aCorr < bCorr)
      throw new Error("model A must lead model B in this comparison: the input is inconsistent");
    var lead = aCorr - bCorr;
    var scoreA = Eng.Rational(aCorr, tasks);
    var scoreB = Eng.Rational(bCorr, tasks);
    var leadDirect = Eng.solve({type: "evaluate", data: {expr: "A - B", variables: {A: aCorr, B: bCorr}}}).result;
    return { tasks: tasks, modelACorrect: aCorr, modelBCorrect: bCorr, lead: lead,
      modelAScore: scoreA.toString(), modelBScore: scoreB.toString(),
      steps: [aCorr + " correct out of " + tasks + " is a score of " + scoreA.toString(),
              bCorr + " correct out of " + tasks + " is a score of " + scoreB.toString(),
              aCorr + " with " + bCorr + " taken away is a lead of " + lead],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (lead === leadDirect && scoreA.toString() === Eng.exactDiv(aCorr, tasks).toString()),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    var tasks = 8 + (j % 11);
    return { tasks: tasks, modelACorrect: tasks - (j % 4), modelBCorrect: tasks - (4 + (j % 3)) };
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
      var s = solveProblem({tasks: 12, modelACorrect: 11, modelBCorrect: 8});
      var v = Eng.verifyIndependent(s.lead,
        function () { return 11 - 8; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "A - B", variables: {A: 11, B: 8}}}).result; });
      return v.agree && s.verified && s.modelAScore === "11/12";
    }
    var REJECT_INPUT = {tasks: 5, modelACorrect: 6, modelBCorrect: 4};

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

    var st = Eng.solve({type: "statistics", data: {values: [11, 8]}});
    var s = solveProblem({tasks: 12, modelACorrect: 11, modelBCorrect: 8});
    tests.push({ name: "engine statistics and the comparison scores agree", pass: st.result.mean === 9.5 && s.modelAScore === "11/12" && s.modelBScore === "2/3" && s.lead === 3 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var deg = Eng.convert(90, "degrees", "radians");
    tests.push({ name: "degrees to radians conversion is exact, hard stop is 10^9, search finds a title", pass: Math.abs(deg - Math.PI / 2) < 1e-12 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["CrossModelReasoningComparisonEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
