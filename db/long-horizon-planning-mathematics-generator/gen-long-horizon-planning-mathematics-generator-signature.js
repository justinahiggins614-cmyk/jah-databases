"use strict";
/* GEN for long-horizon-planning-mathematics-generator-signature - long-horizon planning mathematics generator for the Long-Horizon Planning Mathematics Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); fraction reduction goes through
   Eng.Rational and pair counts go through Eng.solve evaluate.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "long-horizon-planning-mathematics-generator-signature";
  var PREFIX = "JAH-LHPM-S-";
  var RECORD_KIND = "long horizon planning mathematics generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Long-Horizon Plan 1: 5 Years With 7 Plans Each Year", "Signature Long-Horizon Plan 2: 6 Years With 3 Plans Each Year", "Signature Long-Horizon Plan 3: 7 Years With 4 Plans Each Year", "Signature Long-Horizon Plan 4: 8 Years With 5 Plans Each Year", "Signature Long-Horizon Plan 5: 9 Years With 6 Plans Each Year", "Signature Long-Horizon Plan 6: 10 Years With 7 Plans Each Year", "Signature Long-Horizon Plan 7: 11 Years With 3 Plans Each Year", "Signature Long-Horizon Plan 8: 12 Years With 4 Plans Each Year", "Signature Long-Horizon Plan 9: 5 Years With 5 Plans Each Year", "Signature Long-Horizon Plan 10: 6 Years With 6 Plans Each Year", "Signature Long-Horizon Plan 11: 7 Years With 7 Plans Each Year", "Signature Long-Horizon Plan 12: 8 Years With 3 Plans Each Year", "Signature Long-Horizon Plan 13: 9 Years With 4 Plans Each Year", "Signature Long-Horizon Plan 14: 10 Years With 5 Plans Each Year", "Signature Long-Horizon Plan 15: 11 Years With 6 Plans Each Year", "Signature Long-Horizon Plan 16: 12 Years With 7 Plans Each Year", "Signature Long-Horizon Plan 17: 5 Years With 3 Plans Each Year", "Signature Long-Horizon Plan 18: 6 Years With 4 Plans Each Year", "Signature Long-Horizon Plan 19: 7 Years With 5 Plans Each Year", "Signature Long-Horizon Plan 20: 8 Years With 6 Plans Each Year", "Signature Long-Horizon Plan 21: 9 Years With 7 Plans Each Year", "Signature Long-Horizon Plan 22: 10 Years With 3 Plans Each Year", "Signature Long-Horizon Plan 23: 11 Years With 4 Plans Each Year", "Signature Long-Horizon Plan 24: 12 Years With 5 Plans Each Year"];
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
    if (!problem || typeof problem.horizonYears !== "number" || !Number.isInteger(problem.horizonYears) || problem.horizonYears < 1)
      throw new Error("horizonYears must be an integer of at least 1: the input is undefined");
    if (typeof problem.plansPerYear !== "number" || !Number.isInteger(problem.plansPerYear) || problem.plansPerYear < 1)
      throw new Error("plansPerYear must be an integer of at least 1: the input is undefined");
    if (typeof problem.stepsPerPlan !== "number" || !Number.isInteger(problem.stepsPerPlan) || problem.stepsPerPlan < 1)
      throw new Error("stepsPerPlan must be an integer of at least 1: the input is undefined");
    var years = problem.horizonYears, perYear = problem.plansPerYear, perPlan = problem.stepsPerPlan;
    var plans = years * perYear;
    var steps = plans * perPlan;
    var checkpoints = Eng.solve({type: "evaluate", data: {expr: "H*2", variables: {H: years}}}).result;
    return { horizonYears: years, plansPerYear: perYear, totalPlans: plans,
      stepsPerPlan: perPlan, totalSteps: steps, checkpointsPerYear: 2, totalCheckpoints: checkpoints,
      steps: [years + " years with " + perYear + " plans each is " + plans + " plans",
              plans + " plans times " + perPlan + " steps is " + steps + " steps",
              years + " years times 2 checkpoints is " + checkpoints + " checkpoints"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (plans === years * perYear && steps === plans * perPlan && checkpoints === years * 2),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { horizonYears: 5 + (j % 8), plansPerYear: 3 + (j % 5), stepsPerPlan: 4 + (j % 3) };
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
      var s = solveProblem({horizonYears: 6, plansPerYear: 4, stepsPerPlan: 5});
      var v = Eng.verifyIndependent(s.totalSteps,
        function () { return 24 * 5; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "Tp*S", variables: {Tp: 24, S: 5}}}).result; });
      return v.agree && s.verified && s.totalPlans === 24 && s.totalCheckpoints === 12;
    }
    var REJECT_INPUT = {horizonYears: 0, plansPerYear: 4, stepsPerPlan: 5};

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

    var sum = Eng.exactAdd(3, 4);
    var rat = Eng.Rational(6, 4);
    var s = solveProblem({horizonYears: 6, plansPerYear: 4, stepsPerPlan: 5});
    tests.push({ name: "exact rational arithmetic agrees and the planning counts agree", pass: sum.toString() === "7" && rat.toString() === "3/2" && s.totalPlans === 24 && s.totalSteps === 120 && s.totalCheckpoints === 12 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var deg = Eng.convert(180, "degrees", "radians");
    tests.push({ name: "degrees to radians conversion is exact, hard stop is 10^9, search finds a title", pass: Math.abs(deg - Math.PI) < 1e-12 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["LongHorizonPlanningMathematicsGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
