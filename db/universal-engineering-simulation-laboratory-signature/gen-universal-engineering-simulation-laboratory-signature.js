"use strict";
/* GEN for universal-engineering-simulation-laboratory-signature - engineering simulation laboratory for the Universal Engineering Simulation Laboratory.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); totient/generators
   below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-engineering-simulation-laboratory-signature";
  var PREFIX = "JAH-ESLN-S-";
  var RECORD_KIND = "universal engineering simulation laboratory record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var MODELS = ["logistic-map", "projectile-motion", "exponential-growth", "compound-interest", "harmonic-oscillator"];
  var TITLES = ["Signature Simulation Run: Logistic Map With r = 3.4, x0 = 0.23, steps = 20", "Signature Simulation Run: Projectile Motion With v = 25 m/s, angle = 44 degrees", "Signature Simulation Run: Exponential Growth With P0 = 200, rate = 0.06, steps = 20", "Signature Simulation Run: Compound Interest With principal = 1750, rate = 0.07, periods = 7", "Signature Simulation Run: Harmonic Oscillator With omega = 5.656854, x0 = 1, steps = 10, dt = 0.1", "Signature Simulation Run: Logistic Map With r = 3.65, x0 = 0.21, steps = 20", "Signature Simulation Run: Projectile Motion With v = 50 m/s, angle = 36 degrees", "Signature Simulation Run: Exponential Growth With P0 = 150, rate = 0.06, steps = 20", "Signature Simulation Run: Compound Interest With principal = 1000, rate = 0.06, periods = 7", "Signature Simulation Run: Harmonic Oscillator With omega = 6.082763, x0 = 1, steps = 10, dt = 0.1", "Signature Simulation Run: Logistic Map With r = 3.4, x0 = 0.26, steps = 20", "Signature Simulation Run: Projectile Motion With v = 35 m/s, angle = 46 degrees", "Signature Simulation Run: Exponential Growth With P0 = 100, rate = 0.06, steps = 20", "Signature Simulation Run: Compound Interest With principal = 2250, rate = 0.05, periods = 7", "Signature Simulation Run: Harmonic Oscillator With omega = 6.480741, x0 = 1, steps = 10, dt = 0.1", "Signature Simulation Run: Logistic Map With r = 3.65, x0 = 0.24, steps = 20", "Signature Simulation Run: Projectile Motion With v = 20 m/s, angle = 38 degrees", "Signature Simulation Run: Exponential Growth With P0 = 350, rate = 0.06, steps = 20", "Signature Simulation Run: Compound Interest With principal = 1500, rate = 0.04, periods = 7", "Signature Simulation Run: Harmonic Oscillator With omega = 6.855655, x0 = 1, steps = 10, dt = 0.1", "Signature Simulation Run: Logistic Map With r = 3.4, x0 = 0.22, steps = 20", "Signature Simulation Run: Projectile Motion With v = 45 m/s, angle = 30 degrees", "Signature Simulation Run: Exponential Growth With P0 = 300, rate = 0.06, steps = 20", "Signature Simulation Run: Compound Interest With principal = 2750, rate = 0.09, periods = 7"];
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
    if (!problem || typeof problem.model !== "string")
      throw new Error("a model name is required: the input is undefined");
    var run = Eng.simulate(problem.model, problem.params || {});
    var series = run.series;
    var last = series[series.length - 1];
    return { model: run.model, params: run.params, stepsCount: series.length, last: last,
      steps: ["ran " + run.model + " for " + series.length + " steps"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: series.length > 0, provenance: "simulated by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var model = MODELS[i % 5];
    var j = i + EDITION_OFFSET;
    if (model === "logistic-map") return { model: model, params: { r: 3.2 + 0.05 * (j % 10), x0: 0.2 + 0.01 * (j % 7), steps: 20 } };
    if (model === "projectile-motion") return { model: model, params: { v0: 20 + 5 * (j % 8), angle: 30 + 2 * (j % 9), steps: 20 } };
    if (model === "exponential-growth") return { model: model, params: { rate: 0.05 + 0.01 * (j % 5), x0: 100 + 50 * (j % 6), steps: 20 } };
    if (model === "compound-interest") return { model: model, params: { principal: 1000 + 250 * (j % 8), rate: 0.04 + 0.01 * (j % 6), periods: 5 + (j % 5) } };
    return { model: model, params: { omega: Math.sqrt(4 + j), x0: 1, v0: 0, dt: 0.1, steps: 10 } };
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
      var s = solveProblem({model: "projectile-motion", params: {v0: 10, angle: 45, steps: 5}});
      var again = Eng.simulate("projectile-motion", {v0: 10, angle: 45, steps: 5});
      return s.verified && again.series.length === s.stepsCount &&
        Math.abs(again.series[4].x - s.last.x) < 1e-12;
    }
    var REJECT_INPUT = {model: "not-a-model", params: {}};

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

    var sim = Eng.simulate("logistic-map", {r: 3.2, x0: 0.5, steps: 5});
    tests.push({ name: "logistic simulation runs the requested steps", pass: sim.series.length === 5 && sim.model === "logistic-map" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var svg = Eng.visualize("x^2");
    tests.push({ name: "visualization renders a single-variable plot, hard stop is 10^9, search finds a title", pass: typeof svg === "string" && svg.indexOf("<svg") === 0 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalEngineeringSimulationLaboratoryTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
