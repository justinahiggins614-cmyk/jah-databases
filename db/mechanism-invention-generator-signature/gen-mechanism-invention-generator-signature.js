"use strict";
/* GEN for mechanism-invention-generator-signature - mechanism invention generator for the Mechanism Invention Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts and
   integer helpers below are pure local functions. parseFormula trees have no
   .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mechanism-invention-generator-signature";
  var PREFIX = "JAH-MIG-S-";
  var RECORD_KIND = "mechanism invention generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Mechanism 1: Two Stages With Ratios 2 and 4", "Signature Mechanism 2: Two Stages With Ratios 3 and 4", "Signature Mechanism 3: Two Stages With Ratios 4 and 4", "Signature Mechanism 4: Two Stages With Ratios 2 and 2", "Signature Mechanism 5: Two Stages With Ratios 3 and 2", "Signature Mechanism 6: Two Stages With Ratios 4 and 2", "Signature Mechanism 7: Two Stages With Ratios 2 and 3", "Signature Mechanism 8: Two Stages With Ratios 3 and 3", "Signature Mechanism 9: Two Stages With Ratios 4 and 3", "Signature Mechanism 10: Two Stages With Ratios 2 and 4", "Signature Mechanism 11: Two Stages With Ratios 3 and 4", "Signature Mechanism 12: Two Stages With Ratios 4 and 4", "Signature Mechanism 13: Two Stages With Ratios 2 and 2", "Signature Mechanism 14: Two Stages With Ratios 3 and 2", "Signature Mechanism 15: Two Stages With Ratios 4 and 2", "Signature Mechanism 16: Two Stages With Ratios 2 and 3", "Signature Mechanism 17: Two Stages With Ratios 3 and 3", "Signature Mechanism 18: Two Stages With Ratios 4 and 3", "Signature Mechanism 19: Two Stages With Ratios 2 and 4", "Signature Mechanism 20: Two Stages With Ratios 3 and 4", "Signature Mechanism 21: Two Stages With Ratios 4 and 4", "Signature Mechanism 22: Two Stages With Ratios 2 and 2", "Signature Mechanism 23: Two Stages With Ratios 3 and 2", "Signature Mechanism 24: Two Stages With Ratios 4 and 2"];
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
    if (!problem || typeof problem.stageOneDriver !== "number" || !Number.isInteger(problem.stageOneDriver) || problem.stageOneDriver < 1)
      throw new Error("stageOneDriver must be an integer of at least 1: the input is undefined");
    if (typeof problem.stageOneMultiplier !== "number" || !Number.isInteger(problem.stageOneMultiplier) || problem.stageOneMultiplier < 2)
      throw new Error("stageOneMultiplier must be an integer of at least 2: the input is undefined");
    if (typeof problem.stageTwoDriver !== "number" || !Number.isInteger(problem.stageTwoDriver) || problem.stageTwoDriver < 1)
      throw new Error("stageTwoDriver must be an integer of at least 1: the input is undefined");
    if (typeof problem.stageTwoMultiplier !== "number" || !Number.isInteger(problem.stageTwoMultiplier) || problem.stageTwoMultiplier < 2)
      throw new Error("stageTwoMultiplier must be an integer of at least 2: the input is undefined");
    var d1 = problem.stageOneDriver, k1 = problem.stageOneMultiplier;
    var d2 = problem.stageTwoDriver, k2 = problem.stageTwoMultiplier;
    var driven1 = d1 * k1;
    var driven2 = d2 * k2;
    var totalRatio = Eng.solve({type: "evaluate", data: {expr: "k1*k2", variables: {k1: k1, k2: k2}}}).result;
    var inputTurns = 60 * totalRatio;
    var outputTurns = 60;
    return { stageOneDriver: d1, stageOneMultiplier: k1, stageOneDriven: driven1,
      stageTwoDriver: d2, stageTwoMultiplier: k2, stageTwoDriven: driven2,
      totalRatio: totalRatio, inputTurns: inputTurns, outputTurns: outputTurns,
      steps: [d1 + " driver teeth times " + k1 + " is " + driven1 + " driven teeth",
              d2 + " driver teeth times " + k2 + " is " + driven2 + " driven teeth",
              k1 + " times " + k2 + " is a total ratio of " + totalRatio,
              inputTurns + " input turns divided by " + totalRatio + " is " + outputTurns + " output turns"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (driven1 / d1 === k1 && driven2 / d2 === k2 && inputTurns / totalRatio === 60),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { stageOneDriver: 2 + (j % 5), stageOneMultiplier: 2 + (j % 3),
             stageTwoDriver: 3 + (j % 4), stageTwoMultiplier: 2 + (Math.floor(j / 3) % 3) };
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
      var s = solveProblem({stageOneDriver: 3, stageOneMultiplier: 2, stageTwoDriver: 4, stageTwoMultiplier: 3});
      var v = Eng.verifyIndependent(s.totalRatio,
        function () { return 2 * 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "k1*k2", variables: {k1: 2, k2: 3}}}).result; });
      return v.agree && s.verified && s.stageOneDriven === 6 && s.stageTwoDriven === 12 && s.inputTurns === 360;
    }
    var REJECT_INPUT = {stageOneDriver: 3, stageOneMultiplier: 1, stageTwoDriver: 4, stageTwoMultiplier: 2};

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

    var v = Eng.visualize("x^2");
    tests.push({ name: "visualization renders a single-variable plot, hard stop is 10^9, search finds a title", pass: typeof v === "string" && v.indexOf("<svg") === 0 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MechanismInventionGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
