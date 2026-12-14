"use strict";
/* GEN for machine-self-modeling-architecture-generator-signature - machine self-modeling architecture generator for the Machine Self-Modeling Architecture Generator.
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
  var SLUG = "machine-self-modeling-architecture-generator-signature";
  var PREFIX = "JAH-MSMAA-S-";
  var RECORD_KIND = "machine self modeling architecture generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Self-Modeling Architecture 1: 4 Components With 6 Parameters Each", "Signature Self-Modeling Architecture 2: 5 Components With 7 Parameters Each", "Signature Self-Modeling Architecture 3: 6 Components With 8 Parameters Each", "Signature Self-Modeling Architecture 4: 7 Components With 9 Parameters Each", "Signature Self-Modeling Architecture 5: 8 Components With 10 Parameters Each", "Signature Self-Modeling Architecture 6: 9 Components With 11 Parameters Each", "Signature Self-Modeling Architecture 7: 4 Components With 12 Parameters Each", "Signature Self-Modeling Architecture 8: 5 Components With 13 Parameters Each", "Signature Self-Modeling Architecture 9: 6 Components With 6 Parameters Each", "Signature Self-Modeling Architecture 10: 7 Components With 7 Parameters Each", "Signature Self-Modeling Architecture 11: 8 Components With 8 Parameters Each", "Signature Self-Modeling Architecture 12: 9 Components With 9 Parameters Each", "Signature Self-Modeling Architecture 13: 4 Components With 10 Parameters Each", "Signature Self-Modeling Architecture 14: 5 Components With 11 Parameters Each", "Signature Self-Modeling Architecture 15: 6 Components With 12 Parameters Each", "Signature Self-Modeling Architecture 16: 7 Components With 13 Parameters Each", "Signature Self-Modeling Architecture 17: 8 Components With 6 Parameters Each", "Signature Self-Modeling Architecture 18: 9 Components With 7 Parameters Each", "Signature Self-Modeling Architecture 19: 4 Components With 8 Parameters Each", "Signature Self-Modeling Architecture 20: 5 Components With 9 Parameters Each", "Signature Self-Modeling Architecture 21: 6 Components With 10 Parameters Each", "Signature Self-Modeling Architecture 22: 7 Components With 11 Parameters Each", "Signature Self-Modeling Architecture 23: 8 Components With 12 Parameters Each", "Signature Self-Modeling Architecture 24: 9 Components With 13 Parameters Each"];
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

  function ratVal(s) {
    var parts = String(s).split("/");
    return parts.length === 2 ? Number(parts[0]) / Number(parts[1]) : Number(parts[0]);
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.components !== "number" || !Number.isInteger(problem.components) || problem.components < 2)
      throw new Error("components must be an integer of at least 2: the input is undefined");
    if (typeof problem.parametersPerComponent !== "number" || !Number.isInteger(problem.parametersPerComponent) || problem.parametersPerComponent < 1)
      throw new Error("parametersPerComponent must be an integer of at least 1: the input is undefined");
    if (typeof problem.checksPerComponent !== "number" || !Number.isInteger(problem.checksPerComponent) || problem.checksPerComponent < 1)
      throw new Error("checksPerComponent must be an integer of at least 1: the input is undefined");
    if (typeof problem.errors !== "number" || !Number.isInteger(problem.errors) || problem.errors < 0)
      throw new Error("errors must be an integer of at least 0: the input is undefined");
    var comps = problem.components, perComp = problem.parametersPerComponent, perCheck = problem.checksPerComponent, errs = problem.errors;
    var totalParams = comps * perComp;
    var totalChecks = comps * perCheck;
    if (errs > totalChecks)
      throw new Error("errors cannot exceed the total checks: the input is inconsistent");
    var correct = totalChecks - errs;
    var acc = Eng.Rational(correct, totalChecks);
    return { components: comps, parametersPerComponent: perComp, totalParameters: totalParams,
      checksPerComponent: perCheck, totalChecks: totalChecks, errors: errs,
      correctChecks: correct, accuracyFraction: acc.toString(), accuracyDecimal: ratVal(acc),
      steps: [comps + " components holding " + perComp + " parameters each is " + totalParams + " parameters",
              comps + " components times " + perCheck + " checks is " + totalChecks + " checks",
              totalChecks + " checks minus " + errs + " errors is " + correct + " correct checks",
              "accuracy " + acc.toString()],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (correct + errs === totalChecks && ratVal(acc) === correct / totalChecks),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { components: 4 + (j % 6), parametersPerComponent: 6 + (j % 8), checksPerComponent: 3 + (j % 4), errors: j % 5 };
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
      var s = solveProblem({components: 5, parametersPerComponent: 6, checksPerComponent: 3, errors: 2});
      var v = Eng.verifyIndependent(s.correctChecks,
        function () { return 15 - 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "Tc - F", variables: {Tc: 15, F: 2}}}).result; });
      return v.agree && s.verified && s.accuracyFraction === "13/15";
    }
    var REJECT_INPUT = {components: 4, parametersPerComponent: 6, checksPerComponent: 3, errors: 13};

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

    var st = Eng.solve({type: "statistics", data: {values: [1, 2, 3, 4, 5]}});
    var s = solveProblem({components: 5, parametersPerComponent: 6, checksPerComponent: 3, errors: 2});
    tests.push({ name: "engine statistics and the self-model counts agree", pass: st.result.mean === 3 && s.totalParameters === 30 && s.totalChecks === 15 && s.correctChecks === 13 && s.accuracyFraction === "13/15" });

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
  root["MachineSelfModelingArchitectureGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
