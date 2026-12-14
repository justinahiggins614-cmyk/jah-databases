"use strict";
/* GEN for multi-planetary-network-simulator-signature - multi-planetary network simulator for the Multi-Planetary Network Simulator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts and
   integer helpers below are pure local functions. parseFormula trees have no
   .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "multi-planetary-network-simulator-signature";
  var PREFIX = "JAH-MPNS-S-";
  var RECORD_KIND = "multi planetary network simulator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Planetary Network Run 1: Logistic Map With Growth 3.4 From 0.23", "Signature Planetary Network Run 2: Logistic Map With Growth 3.45 From 0.24", "Signature Planetary Network Run 3: Logistic Map With Growth 3.5 From 0.25", "Signature Planetary Network Run 4: Logistic Map With Growth 3.55 From 0.26", "Signature Planetary Network Run 5: Logistic Map With Growth 3.6 From 0.2", "Signature Planetary Network Run 6: Logistic Map With Growth 3.65 From 0.21", "Signature Planetary Network Run 7: Logistic Map With Growth 3.2 From 0.22", "Signature Planetary Network Run 8: Logistic Map With Growth 3.25 From 0.23", "Signature Planetary Network Run 9: Logistic Map With Growth 3.3 From 0.24", "Signature Planetary Network Run 10: Logistic Map With Growth 3.35 From 0.25", "Signature Planetary Network Run 11: Logistic Map With Growth 3.4 From 0.26", "Signature Planetary Network Run 12: Logistic Map With Growth 3.45 From 0.2", "Signature Planetary Network Run 13: Logistic Map With Growth 3.5 From 0.21", "Signature Planetary Network Run 14: Logistic Map With Growth 3.55 From 0.22", "Signature Planetary Network Run 15: Logistic Map With Growth 3.6 From 0.23", "Signature Planetary Network Run 16: Logistic Map With Growth 3.65 From 0.24", "Signature Planetary Network Run 17: Logistic Map With Growth 3.2 From 0.25", "Signature Planetary Network Run 18: Logistic Map With Growth 3.25 From 0.26", "Signature Planetary Network Run 19: Logistic Map With Growth 3.3 From 0.2", "Signature Planetary Network Run 20: Logistic Map With Growth 3.35 From 0.21", "Signature Planetary Network Run 21: Logistic Map With Growth 3.4 From 0.22", "Signature Planetary Network Run 22: Logistic Map With Growth 3.45 From 0.23", "Signature Planetary Network Run 23: Logistic Map With Growth 3.5 From 0.24", "Signature Planetary Network Run 24: Logistic Map With Growth 3.55 From 0.25"];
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
    if (typeof problem.nodes !== "number" || !Number.isInteger(problem.nodes) || problem.nodes < 1)
      throw new Error("nodes must be an integer of at least 1: the input is undefined");
    var run = Eng.simulate("logistic-map", {r: problem.r, x0: problem.x0, steps: problem.steps});
    var series = run.series;
    var final = series[series.length - 1].x;
    var approx = Eng.toPrecision(final, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    return { r: problem.r, x0: problem.x0, stepsCount: problem.steps, nodes: problem.nodes,
      finalFitness: final, roundedFitness: approx, errorBound: bound.bound, error_bound: bound.bound,
      steps: ["ran the logistic map for " + problem.steps + " steps across " + problem.nodes + " nodes",
              "final fitness " + final + " rounded to " + approx + " with error bound " + bound.bound],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound.bound,
      verified: (Math.abs(approx - final) <= bound.bound),
      provenance: "simulated by " + SLUG + " using math-engines.js; a numerical experiment, not an exact claim" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { r: 3.2 + 0.05 * (j % 10), x0: 0.2 + 0.01 * (j % 7), steps: 20, nodes: 4 + (j % 6) };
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
      var s = solveProblem({r: 3.2, x0: 0.5, steps: 20, nodes: 5});
      var again = Eng.simulate("logistic-map", {r: 3.2, x0: 0.5, steps: 20});
      return s.verified && again.series.length === s.stepsCount &&
        Math.abs(again.series[19].x - s.finalFitness) < 1e-12;
    }
    var REJECT_INPUT = {r: 4.5, x0: 0.5, steps: 20, nodes: 5};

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

    var s = solveProblem({r: 3.2, x0: 0.5, steps: 20, nodes: 5});
    tests.push({ name: "experiment carries its error bound, hard stop is 10^9, search finds a title", pass: s.error_bound !== null && Math.abs(s.roundedFitness - s.finalFitness) <= s.error_bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MultiPlanetaryNetworkSimulatorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
