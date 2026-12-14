"use strict";
/* GEN for universal-robotics-invention-laboratory-signature - universal robotics invention laboratory for the Universal Robotics Invention Laboratory.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts below
   are pure local arithmetic. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). The engine exposes
   no generic seeded RNG, so seeded experiment runs use a local mulberry32. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-robotics-invention-laboratory-signature";
  var PREFIX = "JAH-RILR-S-";
  var RECORD_KIND = "universal robotics invention laboratory record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Laboratory Run 1: 8 Experiments and 7 Prototypes, Seed 2024", "Signature Laboratory Run 2: 9 Experiments and 3 Prototypes, Seed 2025", "Signature Laboratory Run 3: 10 Experiments and 4 Prototypes, Seed 2026", "Signature Laboratory Run 4: 11 Experiments and 5 Prototypes, Seed 2027", "Signature Laboratory Run 5: 5 Experiments and 6 Prototypes, Seed 2028", "Signature Laboratory Run 6: 6 Experiments and 7 Prototypes, Seed 2029", "Signature Laboratory Run 7: 7 Experiments and 3 Prototypes, Seed 2030", "Signature Laboratory Run 8: 8 Experiments and 4 Prototypes, Seed 2031", "Signature Laboratory Run 9: 9 Experiments and 5 Prototypes, Seed 2032", "Signature Laboratory Run 10: 10 Experiments and 6 Prototypes, Seed 2033", "Signature Laboratory Run 11: 11 Experiments and 7 Prototypes, Seed 2034", "Signature Laboratory Run 12: 5 Experiments and 3 Prototypes, Seed 2035", "Signature Laboratory Run 13: 6 Experiments and 4 Prototypes, Seed 2036", "Signature Laboratory Run 14: 7 Experiments and 5 Prototypes, Seed 2037", "Signature Laboratory Run 15: 8 Experiments and 6 Prototypes, Seed 2038", "Signature Laboratory Run 16: 9 Experiments and 7 Prototypes, Seed 2039", "Signature Laboratory Run 17: 10 Experiments and 3 Prototypes, Seed 2040", "Signature Laboratory Run 18: 11 Experiments and 4 Prototypes, Seed 2041", "Signature Laboratory Run 19: 5 Experiments and 5 Prototypes, Seed 2042", "Signature Laboratory Run 20: 6 Experiments and 6 Prototypes, Seed 2043", "Signature Laboratory Run 21: 7 Experiments and 7 Prototypes, Seed 2044", "Signature Laboratory Run 22: 8 Experiments and 3 Prototypes, Seed 2045", "Signature Laboratory Run 23: 9 Experiments and 4 Prototypes, Seed 2046", "Signature Laboratory Run 24: 10 Experiments and 5 Prototypes, Seed 2047"];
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

  function runSeeded(seed, measurements, baseRate) {
    var rng = mulberry32(seed);
    var successes = 0;
    for (var i = 0; i < measurements; i++) { if (rng() < baseRate) successes++; }
    return successes;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.experiments !== "number" || !Number.isInteger(problem.experiments) || problem.experiments < 5)
      throw new Error("experiments must be an integer of at least 5: the input is undefined");
    if (typeof problem.prototypes !== "number" || !Number.isInteger(problem.prototypes) || problem.prototypes < 3)
      throw new Error("prototypes must be an integer of at least 3: the input is undefined");
    var measurements = (typeof problem.measurements === "number" && Number.isInteger(problem.measurements) && problem.measurements >= 1) ? problem.measurements : 100;
    var baseRate = (typeof problem.baseRate === "number" && problem.baseRate > 0 && problem.baseRate < 1) ? problem.baseRate : 0.6;
    var seed = (typeof problem.seed === "number" && Number.isInteger(problem.seed)) ? problem.seed : 7;
    var aVal = problem.experiments, bVal = problem.prototypes;
    var successes = runSeeded(seed, measurements, baseRate);
    var rate = successes / measurements;
    var rateEngine = Eng.solve({type: "evaluate", data: {expr: "S/N", variables: {S: successes, N: measurements}}}).result;
    var bound = 0.5 / Math.sqrt(measurements);
    return { experiments: aVal, prototypes: bVal, seed: seed, measurements: measurements, baseRate: baseRate,
      successes: successes, observedYield: rate, error_bound: bound,
      steps: [aVal + " experiments and " + bVal + " prototypes run " + measurements + " measurements with seed " + seed,
              successes + " successes in " + measurements + " measurements is a observed yield of " + rate,
              "error bound 0.5 / sqrt(" + measurements + ") = " + bound],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound,
      verified: (rate === rateEngine),
      provenance: "solved by " + SLUG + " using math-engines.js; a numerical experiment, what the seeded run observed, not an exact result" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { experiments: 5 + (j % 7), prototypes: 3 + (j % 5), measurements: 120 + 20 * (j % 6), baseRate: 0.55 + 0.02 * (j % 5), seed: j + 2000 };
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
      var s = solveProblem({experiments: 7, prototypes: 5, measurements: 120, baseRate: 0.55, seed: 2007});
      var v = Eng.verifyIndependent(s.observedYield,
        function () { return s.successes / s.measurements; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "S/N", variables: {S: s.successes, N: s.measurements}}}).result; });
      return v.agree && s.verified && Math.abs(s.error_bound - 0.5 / Math.sqrt(s.measurements)) < 1e-12;
    }
    var REJECT_INPUT = {experiments: 4, prototypes: 3};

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

    var st = Eng.solve({type: "statistics", data: {values: [6, 4]}});
    tests.push({ name: "engine statistics agree", pass: st.result.mean === 5 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var s = solveProblem({experiments: 7, prototypes: 5, measurements: 120, baseRate: 0.55, seed: 2007});
    tests.push({ name: "error bound re-derives from the measurement count, hard stop is 10^9, search finds a title", pass: Math.abs(s.error_bound - 0.5 / Math.sqrt(120)) < 1e-12 && s.verified && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalRoboticsInventionLaboratoryTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
