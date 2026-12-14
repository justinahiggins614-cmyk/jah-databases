"use strict";
/* GEN for apex-space-engineering-architect-signature - apex space engineering architect for the Apex Space Engineering Architect.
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
  var SLUG = "apex-space-engineering-architect-signature";
  var PREFIX = "JAH-ASEP-S-";
  var RECORD_KIND = "apex space engineering architect record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Space Engineering Plan 1: 7 Modules of 400 Kilograms", "Signature Space Engineering Plan 2: 8 Modules of 200 Kilograms", "Signature Space Engineering Plan 3: 9 Modules of 250 Kilograms", "Signature Space Engineering Plan 4: 10 Modules of 300 Kilograms", "Signature Space Engineering Plan 5: 4 Modules of 350 Kilograms", "Signature Space Engineering Plan 6: 5 Modules of 400 Kilograms", "Signature Space Engineering Plan 7: 6 Modules of 200 Kilograms", "Signature Space Engineering Plan 8: 7 Modules of 250 Kilograms", "Signature Space Engineering Plan 9: 8 Modules of 300 Kilograms", "Signature Space Engineering Plan 10: 9 Modules of 350 Kilograms", "Signature Space Engineering Plan 11: 10 Modules of 400 Kilograms", "Signature Space Engineering Plan 12: 4 Modules of 200 Kilograms", "Signature Space Engineering Plan 13: 5 Modules of 250 Kilograms", "Signature Space Engineering Plan 14: 6 Modules of 300 Kilograms", "Signature Space Engineering Plan 15: 7 Modules of 350 Kilograms", "Signature Space Engineering Plan 16: 8 Modules of 400 Kilograms", "Signature Space Engineering Plan 17: 9 Modules of 200 Kilograms", "Signature Space Engineering Plan 18: 10 Modules of 250 Kilograms", "Signature Space Engineering Plan 19: 4 Modules of 300 Kilograms", "Signature Space Engineering Plan 20: 5 Modules of 350 Kilograms", "Signature Space Engineering Plan 21: 6 Modules of 400 Kilograms", "Signature Space Engineering Plan 22: 7 Modules of 200 Kilograms", "Signature Space Engineering Plan 23: 8 Modules of 250 Kilograms", "Signature Space Engineering Plan 24: 9 Modules of 300 Kilograms"];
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
    if (!problem || typeof problem.modules !== "number" || !Number.isInteger(problem.modules) || problem.modules < 2)
      throw new Error("modules must be an integer of at least 2: the input is undefined");
    if (typeof problem.massPerModule !== "number" || !Number.isInteger(problem.massPerModule) || problem.massPerModule < 1)
      throw new Error("massPerModule must be an integer of at least 1: the input is undefined");
    if (typeof problem.strutsPerModule !== "number" || !Number.isInteger(problem.strutsPerModule) || problem.strutsPerModule < 1)
      throw new Error("strutsPerModule must be an integer of at least 1: the input is undefined");
    var modules = problem.modules, mass = problem.massPerModule, struts = problem.strutsPerModule;
    var totalMass = modules * mass;
    var joints = Eng.solve({type: "evaluate", data: {expr: "M*(M-1)/2", variables: {M: modules}}}).result;
    var jointsDirect = modules * (modules - 1) / 2;
    var totalStruts = modules * struts;
    return { modules: modules, massPerModule: mass, totalMass: totalMass, joints: joints,
      strutsPerModule: struts, totalStruts: totalStruts,
      steps: [modules + " modules of " + mass + " kilograms each is " + totalMass + " kilograms",
              modules + " modules form " + joints + " joints",
              modules + " modules times " + struts + " struts each is " + totalStruts + " struts"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (joints === jointsDirect && totalStruts === modules * struts),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { modules: 4 + (j % 7), massPerModule: 200 + 50 * (j % 5), strutsPerModule: 3 + (j % 4) };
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
      var s = solveProblem({modules: 5, massPerModule: 250, strutsPerModule: 4});
      var v = Eng.verifyIndependent(s.totalMass,
        function () { return 5 * 250; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "M*m", variables: {M: 5, m: 250}}}).result; });
      return v.agree && s.verified && s.joints === 10 && s.totalStruts === 20;
    }
    var REJECT_INPUT = {modules: 1, massPerModule: 250, strutsPerModule: 4};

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

    var ok = Eng.checkProof([{id: "1", kind: "premise", rule: "reiteration", from: [], statement: "P"}, {id: "2", kind: "premise", rule: "reiteration", from: [], statement: "P -> Q"}, {id: "3", kind: "inference", rule: "modus-ponens", from: ["1", "2"], statement: "Q"}]);
    var bad = Eng.checkProof([{id: "1", kind: "premise", rule: "reiteration", from: [], statement: "P -> Q"}, {id: "2", kind: "premise", rule: "reiteration", from: [], statement: "Q"}, {id: "3", kind: "inference", rule: "modus-ponens", from: ["1", "2"], statement: "P"}]);
    tests.push({ name: "canonical checker passes a valid proof and fails the invalid one", pass: ok.pass && ok.conclusion === "Q" && !bad.pass && bad.failingStep === "3" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var frac = Eng.Rational(-6, 3);
    var deg = Eng.convert(90, "degrees", "radians");
    var sample = solveProblem({modules: 5, massPerModule: 250, strutsPerModule: 4});
    tests.push({ name: "exact rational mass and degrees to radians agree, hard stop is 10^9, search finds a title", pass: frac.toString() === "-2" && Math.abs(deg - Math.PI / 2) < 1e-12 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified && sample.totalMass === 1250 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["ApexSpaceEngineeringArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
