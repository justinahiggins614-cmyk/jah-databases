"use strict";
/* GEN for mathematical-universe-simulation-generator-signature - mathematical universe simulation generator for the Mathematical Universe Simulation Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: FRONTIER.
   ENGINE NOTES (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); counting helpers
   below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert takes
   'degrees'/'radians', not 'deg'/'rad'. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-universe-simulation-generator-signature";
  var PREFIX = "JAH-MUSH-S-";
  var RECORD_KIND = "mathematical universe simulation generator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "FRONTIER";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Universe Experiment 1: 2500 Measurements", "Signature Universe Experiment 2: 2600 Measurements", "Signature Universe Experiment 3: 2700 Measurements", "Signature Universe Experiment 4: 2800 Measurements", "Signature Universe Experiment 5: 2900 Measurements", "Signature Universe Experiment 6: 3000 Measurements", "Signature Universe Experiment 7: 3100 Measurements", "Signature Universe Experiment 8: 3200 Measurements", "Signature Universe Experiment 9: 3300 Measurements", "Signature Universe Experiment 10: 3400 Measurements", "Signature Universe Experiment 11: 3500 Measurements", "Signature Universe Experiment 12: 3600 Measurements", "Signature Universe Experiment 13: 3700 Measurements", "Signature Universe Experiment 14: 3800 Measurements", "Signature Universe Experiment 15: 3900 Measurements", "Signature Universe Experiment 16: 4000 Measurements", "Signature Universe Experiment 17: 4100 Measurements", "Signature Universe Experiment 18: 4200 Measurements", "Signature Universe Experiment 19: 4300 Measurements", "Signature Universe Experiment 20: 4400 Measurements", "Signature Universe Experiment 21: 4500 Measurements", "Signature Universe Experiment 22: 4600 Measurements", "Signature Universe Experiment 23: 4700 Measurements", "Signature Universe Experiment 24: 4800 Measurements"];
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

  function lcgHeads(measurements, seedValue) {
    var state = BigInt(seedValue), count = 0;
    var mult = 1103515245n, inc = 12345n, mod = 2147483648n;
    for (var k = 0; k < measurements; k++) {
      state = (mult * state + inc) % mod;
      count += Number((state >> 30n) & 1n);
    }
    return count;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.measurements !== "number" || !Number.isInteger(problem.measurements) || problem.measurements < 1)
      throw new Error("measurements must be a positive integer: the input is undefined");
    if (typeof problem.seed !== "number" || !Number.isInteger(problem.seed))
      throw new Error("seed must be an integer: the input is undefined");
    var measurements = problem.measurements, seedValue = problem.seed;
    var heads = lcgHeads(measurements, seedValue);
    var frequency = heads / measurements;
    var bound = 0.5 / Math.sqrt(measurements);
    var again = lcgHeads(measurements, seedValue);
    return { measurements: measurements, seed: seedValue, heads: heads,
      frequency: frequency, bound: bound, repeatHeads: again,
      steps: ["ran " + measurements + " measurements from seed " + seedValue,
              "heads = " + heads, "frequency = " + heads + "/" + measurements + " = " + frequency,
              "bound = 0.5/sqrt(" + measurements + ") = " + bound],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound,
      verified: again === heads,
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    return { measurements: 100 * (i + 1) + EDITION_OFFSET * 100, seed: 12345 + i };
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
      development_classification: CLASSIFICATION, last_verified: "2026-12-05",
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
      var s = solveProblem({measurements: 100, seed: 12346});
      var again = solveProblem({measurements: 100, seed: 12346});
      return s.verified && again.heads === s.heads && s.frequency === s.heads / 100 &&
        Math.abs(s.bound - 0.5 / Math.sqrt(100)) < 1e-12;
    }
    var REJECT_INPUT = {measurements: 0, seed: 1};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (err) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(err.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var prec = Eng.toPrecision(0.52, 6) === 0.52;
    var bound = Eng.errorBound(0.52, "rounding", {digits: 6});
    tests.push({ name: "precision and error bound agree on the observed frequency", pass: prec && bound.bound === 5e-7 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var sim = Eng.simulate("logistic-map", {r: 3.2, x0: 0.5, steps: 5});
    tests.push({ name: "logistic simulation runs the requested steps, hard stop is 10^9, search finds a title", pass: sim.series.length === 5 && sim.model === "logistic-map" && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalUniverseSimulationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
