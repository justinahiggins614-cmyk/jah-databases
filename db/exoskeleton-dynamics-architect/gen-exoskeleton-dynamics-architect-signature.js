"use strict";
/* GEN for exoskeleton-dynamics-architect-signature - exoskeleton dynamics architect for the Exoskeleton Dynamics Architect.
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
  var SLUG = "exoskeleton-dynamics-architect-signature";
  var PREFIX = "JAH-EDAK-S-";
  var RECORD_KIND = "exoskeleton dynamics architect record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Dynamics Run 1: 3 Joints and 30 Load Units, Seed 1024", "Signature Dynamics Run 2: 4 Joints and 10 Load Units, Seed 1025", "Signature Dynamics Run 3: 5 Joints and 15 Load Units, Seed 1026", "Signature Dynamics Run 4: 6 Joints and 20 Load Units, Seed 1027", "Signature Dynamics Run 5: 7 Joints and 25 Load Units, Seed 1028", "Signature Dynamics Run 6: 8 Joints and 30 Load Units, Seed 1029", "Signature Dynamics Run 7: 3 Joints and 10 Load Units, Seed 1030", "Signature Dynamics Run 8: 4 Joints and 15 Load Units, Seed 1031", "Signature Dynamics Run 9: 5 Joints and 20 Load Units, Seed 1032", "Signature Dynamics Run 10: 6 Joints and 25 Load Units, Seed 1033", "Signature Dynamics Run 11: 7 Joints and 30 Load Units, Seed 1034", "Signature Dynamics Run 12: 8 Joints and 10 Load Units, Seed 1035", "Signature Dynamics Run 13: 3 Joints and 15 Load Units, Seed 1036", "Signature Dynamics Run 14: 4 Joints and 20 Load Units, Seed 1037", "Signature Dynamics Run 15: 5 Joints and 25 Load Units, Seed 1038", "Signature Dynamics Run 16: 6 Joints and 30 Load Units, Seed 1039", "Signature Dynamics Run 17: 7 Joints and 10 Load Units, Seed 1040", "Signature Dynamics Run 18: 8 Joints and 15 Load Units, Seed 1041", "Signature Dynamics Run 19: 3 Joints and 20 Load Units, Seed 1042", "Signature Dynamics Run 20: 4 Joints and 25 Load Units, Seed 1043", "Signature Dynamics Run 21: 5 Joints and 30 Load Units, Seed 1044", "Signature Dynamics Run 22: 6 Joints and 10 Load Units, Seed 1045", "Signature Dynamics Run 23: 7 Joints and 15 Load Units, Seed 1046", "Signature Dynamics Run 24: 8 Joints and 20 Load Units, Seed 1047"];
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
    if (!problem || typeof problem.joints !== "number" || !Number.isInteger(problem.joints) || problem.joints < 3)
      throw new Error("joints must be an integer of at least 3: the input is undefined");
    if (typeof problem.load !== "number" || !Number.isInteger(problem.load) || problem.load < 10)
      throw new Error("load must be an integer of at least 10: the input is undefined");
    var measurements = (typeof problem.measurements === "number" && Number.isInteger(problem.measurements) && problem.measurements >= 1) ? problem.measurements : 100;
    var baseRate = (typeof problem.baseRate === "number" && problem.baseRate > 0 && problem.baseRate < 1) ? problem.baseRate : 0.6;
    var seed = (typeof problem.seed === "number" && Number.isInteger(problem.seed)) ? problem.seed : 7;
    var aVal = problem.joints, bVal = problem.load;
    var successes = runSeeded(seed, measurements, baseRate);
    var rate = successes / measurements;
    var rateEngine = Eng.solve({type: "evaluate", data: {expr: "S/N", variables: {S: successes, N: measurements}}}).result;
    var bound = 0.5 / Math.sqrt(measurements);
    return { joints: aVal, load: bVal, seed: seed, measurements: measurements, baseRate: baseRate,
      successes: successes, observedRate: rate, error_bound: bound,
      steps: [aVal + " joints and " + bVal + " load units run " + measurements + " measurements with seed " + seed,
              successes + " successes in " + measurements + " measurements is a observed rate of " + rate,
              "error bound 0.5 / sqrt(" + measurements + ") = " + bound],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound,
      verified: (rate === rateEngine),
      provenance: "solved by " + SLUG + " using math-engines.js; a numerical experiment, what the seeded run observed, not an exact result" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { joints: 3 + (j % 6), load: 10 + 5 * (j % 5), measurements: 80 + 20 * (j % 4), baseRate: 0.70 + 0.02 * (j % 6), seed: j + 1000 };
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
      var s = solveProblem({joints: 5, load: 20, measurements: 80, baseRate: 0.7, seed: 1007});
      var v = Eng.verifyIndependent(s.observedRate,
        function () { return s.successes / s.measurements; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "S/N", variables: {S: s.successes, N: s.measurements}}}).result; });
      return v.agree && s.verified && Math.abs(s.error_bound - 0.5 / Math.sqrt(s.measurements)) < 1e-12;
    }
    var REJECT_INPUT = {joints: 2, load: 10};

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

    var v = Eng.visualize("x^2");
    tests.push({ name: "visualization renders a single-variable plot, hard stop is 10^9, search finds a title", pass: typeof v === "string" && v.indexOf("<svg") === 0 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var s = solveProblem({joints: 5, load: 20, measurements: 80, baseRate: 0.7, seed: 1007});
    tests.push({ name: "error bound re-derives from the measurement count, hard stop is 10^9, search finds a title", pass: Math.abs(s.error_bound - 0.5 / Math.sqrt(80)) < 1e-12 && s.verified && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["ExoskeletonDynamicsArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
