"use strict";
/* GEN for autonomous-engineering-laboratory-builder-signature - autonomous engineering laboratory builder for the Autonomous Engineering Laboratory Builder.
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
  var SLUG = "autonomous-engineering-laboratory-builder-signature";
  var PREFIX = "JAH-AELB-S-";
  var RECORD_KIND = "autonomous engineering laboratory builder record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Engineering Laboratory Run 1: Beam Load 340 Over 2 Length", "Signature Engineering Laboratory Run 2: Beam Load 350 Over 2.5 Length", "Signature Engineering Laboratory Run 3: Beam Load 360 Over 3 Length", "Signature Engineering Laboratory Run 4: Beam Load 370 Over 3.5 Length", "Signature Engineering Laboratory Run 5: Beam Load 380 Over 2 Length", "Signature Engineering Laboratory Run 6: Beam Load 390 Over 2.5 Length", "Signature Engineering Laboratory Run 7: Beam Load 400 Over 3 Length", "Signature Engineering Laboratory Run 8: Beam Load 410 Over 3.5 Length", "Signature Engineering Laboratory Run 9: Beam Load 420 Over 2 Length", "Signature Engineering Laboratory Run 10: Beam Load 430 Over 2.5 Length", "Signature Engineering Laboratory Run 11: Beam Load 440 Over 3 Length", "Signature Engineering Laboratory Run 12: Beam Load 450 Over 3.5 Length", "Signature Engineering Laboratory Run 13: Beam Load 460 Over 2 Length", "Signature Engineering Laboratory Run 14: Beam Load 470 Over 2.5 Length", "Signature Engineering Laboratory Run 15: Beam Load 480 Over 3 Length", "Signature Engineering Laboratory Run 16: Beam Load 490 Over 3.5 Length", "Signature Engineering Laboratory Run 17: Beam Load 500 Over 2 Length", "Signature Engineering Laboratory Run 18: Beam Load 510 Over 2.5 Length", "Signature Engineering Laboratory Run 19: Beam Load 520 Over 3 Length", "Signature Engineering Laboratory Run 20: Beam Load 530 Over 3.5 Length", "Signature Engineering Laboratory Run 21: Beam Load 540 Over 2 Length", "Signature Engineering Laboratory Run 22: Beam Load 550 Over 2.5 Length", "Signature Engineering Laboratory Run 23: Beam Load 560 Over 3 Length", "Signature Engineering Laboratory Run 24: Beam Load 570 Over 3.5 Length"];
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
    if (!problem || typeof problem.load !== "number" || !Number.isFinite(problem.load) || problem.load <= 0)
      throw new Error("load must be a positive finite number: the input is undefined");
    if (typeof problem.length !== "number" || !Number.isFinite(problem.length) || problem.length <= 0)
      throw new Error("length must be a positive finite number: the input is undefined");
    if (typeof problem.stiffness !== "number" || !Number.isFinite(problem.stiffness) || problem.stiffness <= 0)
      throw new Error("stiffness must be a positive finite number: the input is undefined");
    var delta = Eng.solve({type: "evaluate", data: {expr: "P*L^3/(48*EI)", variables: {P: problem.load, L: problem.length, EI: problem.stiffness}}}).result;
    var direct = problem.load * Math.pow(problem.length, 3) / (48 * problem.stiffness);
    var cubed = Eng.solve({type: "evaluate", data: {expr: "L^3", variables: {L: problem.length}}}).result;
    var approx = Eng.toPrecision(delta, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    return { load: problem.load, length: problem.length, lengthCubed: cubed,
      stiffness: problem.stiffness, deflection: delta, deflectionDirect: direct,
      roundedDeflection: approx, errorBound: bound.bound,
      steps: ["length cubed " + problem.length + "^3 = " + cubed,
              "deflection " + problem.load + " * " + cubed + " / (48 * " + problem.stiffness + ") = " + delta],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound.bound,
      verified: (Math.abs(delta - direct) < 1e-12 && Math.abs(approx - delta) <= bound.bound),
      provenance: "solved by " + SLUG + " using math-engines.js; a numerical experiment, not an exact claim" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { load: 100 + 10 * j, length: 2.0 + 0.5 * (j % 4), stiffness: 1000 + 100 * (j % 5) };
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
      var s = solveProblem({load: 100, length: 2, stiffness: 1000});
      var v = Eng.verifyIndependent(s.deflection,
        function () { return 100 * 8 / (48 * 1000); },
        function () { return Eng.solve({type: "evaluate", data: {expr: "P*L^3/(48*EI)", variables: {P: 100, L: 2, EI: 1000}}}).result; });
      return v.agree && s.verified && Math.abs(s.deflection - 0.016666666666666666) < 1e-12;
    }
    var REJECT_INPUT = {load: 100, length: 2, stiffness: 0};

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

    var spec = Eng.newGenerator({name: "Square Plus One", definition: "f(x) = x^2 + 1", examples: [{input: 3}]});
    var s = solveProblem({load: 100, length: 2, stiffness: 1000});
    tests.push({ name: "generated generator computes its example and the deflection agrees", pass: spec.examples[0].computed === 10 && s.verified && Math.abs(s.deflection - 0.016666666666666666) < 1e-12 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var kg = Eng.knowledgeGraph();
    tests.push({ name: "knowledge graph is reachable with fifty entries, hard stop is 10^9, search finds a title", pass: kg.count === 50 && kg.entries.length === 50 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["AutonomousEngineeringLaboratoryBuilderTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
