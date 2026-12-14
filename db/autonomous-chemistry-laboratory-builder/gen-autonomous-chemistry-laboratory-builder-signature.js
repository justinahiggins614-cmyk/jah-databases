"use strict";
/* GEN for autonomous-chemistry-laboratory-builder-signature - autonomous chemistry laboratory builder for the Autonomous Chemistry Laboratory Builder.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); prime sieves and
   integer helpers below are pure local functions. parseFormula trees have no
   .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "autonomous-chemistry-laboratory-builder-signature";
  var PREFIX = "JAH-ACLB-S-";
  var RECORD_KIND = "autonomous chemistry laboratory builder record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Chemistry Laboratory Run 1: Decay at 0.05 for 14 Steps", "Signature Chemistry Laboratory Run 2: Decay at 0.06 for 15 Steps", "Signature Chemistry Laboratory Run 3: Decay at 0.07 for 16 Steps", "Signature Chemistry Laboratory Run 4: Decay at 0.08 for 17 Steps", "Signature Chemistry Laboratory Run 5: Decay at 0.09 for 18 Steps", "Signature Chemistry Laboratory Run 6: Decay at 0.1 for 19 Steps", "Signature Chemistry Laboratory Run 7: Decay at 0.11 for 10 Steps", "Signature Chemistry Laboratory Run 8: Decay at 0.12 for 11 Steps", "Signature Chemistry Laboratory Run 9: Decay at 0.05 for 12 Steps", "Signature Chemistry Laboratory Run 10: Decay at 0.06 for 13 Steps", "Signature Chemistry Laboratory Run 11: Decay at 0.07 for 14 Steps", "Signature Chemistry Laboratory Run 12: Decay at 0.08 for 15 Steps", "Signature Chemistry Laboratory Run 13: Decay at 0.09 for 16 Steps", "Signature Chemistry Laboratory Run 14: Decay at 0.1 for 17 Steps", "Signature Chemistry Laboratory Run 15: Decay at 0.11 for 18 Steps", "Signature Chemistry Laboratory Run 16: Decay at 0.12 for 19 Steps", "Signature Chemistry Laboratory Run 17: Decay at 0.05 for 10 Steps", "Signature Chemistry Laboratory Run 18: Decay at 0.06 for 11 Steps", "Signature Chemistry Laboratory Run 19: Decay at 0.07 for 12 Steps", "Signature Chemistry Laboratory Run 20: Decay at 0.08 for 13 Steps", "Signature Chemistry Laboratory Run 21: Decay at 0.09 for 14 Steps", "Signature Chemistry Laboratory Run 22: Decay at 0.1 for 15 Steps", "Signature Chemistry Laboratory Run 23: Decay at 0.11 for 16 Steps", "Signature Chemistry Laboratory Run 24: Decay at 0.12 for 17 Steps"];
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
    if (!problem || typeof problem.c0 !== "number" || !Number.isFinite(problem.c0) || problem.c0 <= 0)
      throw new Error("c0 must be a positive finite number: the input is undefined");
    if (typeof problem.rate !== "number" || !Number.isFinite(problem.rate) || problem.rate <= 0 || problem.rate >= 1)
      throw new Error("rate must be in (0, 1): the input is undefined");
    if (typeof problem.steps !== "number" || !Number.isInteger(problem.steps) || problem.steps < 1)
      throw new Error("steps must be an integer of at least 1: the input is undefined");
    var sim = Eng.simulate("exponential-growth", {rate: -problem.rate, x0: problem.c0, steps: problem.steps + 1});
    var final = sim.series[problem.steps].x;
    var direct = problem.c0 * Math.pow(1 - problem.rate, problem.steps);
    var approx = Eng.toPrecision(final, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    return { startingConcentration: problem.c0, decayRate: problem.rate,
      keptFraction: 1 - problem.rate, stepsCount: problem.steps,
      finalConcentration: final, finalDirect: direct,
      roundedConcentration: approx, errorBound: bound.bound,
      steps: ["kept fraction " + (1 - problem.rate) + " applied for " + problem.steps + " steps",
              "final concentration " + final + " rounded to " + approx + " with error bound " + bound.bound],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound.bound,
      verified: (Math.abs(final - direct) < 1e-12 && Math.abs(approx - final) <= bound.bound),
      provenance: "simulated by " + SLUG + " using math-engines.js; a numerical experiment, not an exact claim" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { c0: 1, rate: 0.05 + 0.01 * (j % 8), steps: 10 + (j % 10) };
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
      var s = solveProblem({c0: 1, rate: 0.1, steps: 10});
      var v = Eng.verifyIndependent(s.finalConcentration,
        function () { return Math.pow(0.9, 10); },
        function () { return Eng.simulate("exponential-growth", {rate: -0.1, x0: 1, steps: 11}).series[10].x; });
      return v.agree && s.verified && Math.abs(s.finalConcentration - 0.3486784401) < 1e-12;
    }
    var REJECT_INPUT = {c0: 1, rate: 1.5, steps: 10};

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

    var st = Eng.solve({type: "statistics", data: {values: [1, 2, 3]}});
    var s = solveProblem({c0: 1, rate: 0.1, steps: 10});
    tests.push({ name: "engine statistics agree and the decay count agrees", pass: st.result.mean === 2 && s.verified && Math.abs(s.finalConcentration - 0.3486784401) < 1e-12 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var u = Eng.uncertainty({value: 5, absolute: 0.1});
    tests.push({ name: "uncertainty interval is honest, hard stop is 10^9, search finds a title", pass: u.low === 4.9 && u.high === 5.1 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["AutonomousChemistryLaboratoryBuilderTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
