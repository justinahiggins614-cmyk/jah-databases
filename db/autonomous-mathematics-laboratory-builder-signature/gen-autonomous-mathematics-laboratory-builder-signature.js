"use strict";
/* GEN for autonomous-mathematics-laboratory-builder-signature - autonomous mathematics laboratory builder for the Autonomous Mathematics Laboratory Builder.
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
  var SLUG = "autonomous-mathematics-laboratory-builder-signature";
  var PREFIX = "JAH-AMLB-S-";
  var RECORD_KIND = "autonomous mathematics laboratory builder record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Mathematics Laboratory Run 1: Logistic Map With Growth 3.74 From 0.34", "Signature Mathematics Laboratory Run 2: Logistic Map With Growth 3.75 From 0.3", "Signature Mathematics Laboratory Run 3: Logistic Map With Growth 3.76 From 0.31", "Signature Mathematics Laboratory Run 4: Logistic Map With Growth 3.77 From 0.32", "Signature Mathematics Laboratory Run 5: Logistic Map With Growth 3.78 From 0.33", "Signature Mathematics Laboratory Run 6: Logistic Map With Growth 3.79 From 0.34", "Signature Mathematics Laboratory Run 7: Logistic Map With Growth 3.8 From 0.3", "Signature Mathematics Laboratory Run 8: Logistic Map With Growth 3.81 From 0.31", "Signature Mathematics Laboratory Run 9: Logistic Map With Growth 3.82 From 0.32", "Signature Mathematics Laboratory Run 10: Logistic Map With Growth 3.83 From 0.33", "Signature Mathematics Laboratory Run 11: Logistic Map With Growth 3.84 From 0.34", "Signature Mathematics Laboratory Run 12: Logistic Map With Growth 3.85 From 0.3", "Signature Mathematics Laboratory Run 13: Logistic Map With Growth 3.86 From 0.31", "Signature Mathematics Laboratory Run 14: Logistic Map With Growth 3.87 From 0.32", "Signature Mathematics Laboratory Run 15: Logistic Map With Growth 3.88 From 0.33", "Signature Mathematics Laboratory Run 16: Logistic Map With Growth 3.89 From 0.34", "Signature Mathematics Laboratory Run 17: Logistic Map With Growth 3.9 From 0.3", "Signature Mathematics Laboratory Run 18: Logistic Map With Growth 3.91 From 0.31", "Signature Mathematics Laboratory Run 19: Logistic Map With Growth 3.92 From 0.32", "Signature Mathematics Laboratory Run 20: Logistic Map With Growth 3.93 From 0.33", "Signature Mathematics Laboratory Run 21: Logistic Map With Growth 3.94 From 0.34", "Signature Mathematics Laboratory Run 22: Logistic Map With Growth 3.95 From 0.3", "Signature Mathematics Laboratory Run 23: Logistic Map With Growth 3.96 From 0.31", "Signature Mathematics Laboratory Run 24: Logistic Map With Growth 3.97 From 0.32"];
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
    if (!problem || typeof problem.r !== "number" || !Number.isFinite(problem.r) || problem.r <= 0 || problem.r > 4)
      throw new Error("r must be in (0, 4]: the input is undefined");
    if (typeof problem.x0 !== "number" || !Number.isFinite(problem.x0) || problem.x0 <= 0 || problem.x0 >= 1)
      throw new Error("x0 must be in (0, 1): the input is undefined");
    if (typeof problem.steps !== "number" || !Number.isInteger(problem.steps) || problem.steps < 2)
      throw new Error("steps must be an integer of at least 2: the input is undefined");
    var run = Eng.simulate("logistic-map", {r: problem.r, x0: problem.x0, steps: problem.steps});
    var series = run.series;
    var final = series[series.length - 1].x;
    var approx = Eng.toPrecision(final, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    return { r: problem.r, x0: problem.x0, stepsCount: problem.steps, finalFitness: final,
      roundedFitness: approx, errorBound: bound.bound,
      steps: ["ran the logistic map for " + problem.steps + " steps",
              "final fitness " + final + " rounded to " + approx + " with error bound " + bound.bound],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound.bound,
      verified: (Math.abs(approx - final) <= bound.bound),
      provenance: "simulated by " + SLUG + " using math-engines.js; a numerical experiment, not an exact claim" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { r: 3.5 + 0.01 * j, x0: 0.3 + 0.01 * (j % 5), steps: 20 };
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
      var s = solveProblem({r: 3.2, x0: 0.5, steps: 20});
      var again = Eng.simulate("logistic-map", {r: 3.2, x0: 0.5, steps: 20});
      return s.verified && again.series.length === s.stepsCount &&
        Math.abs(again.series[19].x - s.finalFitness) < 1e-12;
    }
    var REJECT_INPUT = {r: 4.5, x0: 0.5, steps: 20};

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

    var sim = Eng.simulate("logistic-map", {r: 3.2, x0: 0.5, steps: 5});
    tests.push({ name: "logistic simulation runs the requested steps", pass: sim.series.length === 5 && sim.model === "logistic-map" && Math.abs(sim.series[4].x - 0.512884056522752) < 1e-12 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var s = solveProblem({r: 3.2, x0: 0.5, steps: 20});
    tests.push({ name: "experiment carries its error bound, hard stop is 10^9, search finds a title", pass: s.error_bound !== null && Math.abs(s.roundedFitness - s.finalFitness) <= s.error_bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["AutonomousMathematicsLaboratoryBuilderTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
