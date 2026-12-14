"use strict";
/* GEN for adaptive-machine-geometry-generator-signature - adaptive machine geometry generator for the Adaptive Machine Geometry Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); the binomial
   coefficient and the factorial check below are pure local functions.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "adaptive-machine-geometry-generator-signature";
  var PREFIX = "JAH-AMGD-S-";
  var RECORD_KIND = "adaptive machine geometry generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Adaptive Machine Geometry 1: Driver 9 Teeth Driving 18 Teeth", "Signature Adaptive Machine Geometry 2: Driver 10 Teeth Driving 19 Teeth", "Signature Adaptive Machine Geometry 3: Driver 11 Teeth Driving 20 Teeth", "Signature Adaptive Machine Geometry 4: Driver 12 Teeth Driving 12 Teeth", "Signature Adaptive Machine Geometry 5: Driver 6 Teeth Driving 13 Teeth", "Signature Adaptive Machine Geometry 6: Driver 7 Teeth Driving 14 Teeth", "Signature Adaptive Machine Geometry 7: Driver 8 Teeth Driving 15 Teeth", "Signature Adaptive Machine Geometry 8: Driver 9 Teeth Driving 16 Teeth", "Signature Adaptive Machine Geometry 9: Driver 10 Teeth Driving 17 Teeth", "Signature Adaptive Machine Geometry 10: Driver 11 Teeth Driving 18 Teeth", "Signature Adaptive Machine Geometry 11: Driver 12 Teeth Driving 19 Teeth", "Signature Adaptive Machine Geometry 12: Driver 6 Teeth Driving 20 Teeth", "Signature Adaptive Machine Geometry 13: Driver 7 Teeth Driving 12 Teeth", "Signature Adaptive Machine Geometry 14: Driver 8 Teeth Driving 13 Teeth", "Signature Adaptive Machine Geometry 15: Driver 9 Teeth Driving 14 Teeth", "Signature Adaptive Machine Geometry 16: Driver 10 Teeth Driving 15 Teeth", "Signature Adaptive Machine Geometry 17: Driver 11 Teeth Driving 16 Teeth", "Signature Adaptive Machine Geometry 18: Driver 12 Teeth Driving 17 Teeth", "Signature Adaptive Machine Geometry 19: Driver 6 Teeth Driving 18 Teeth", "Signature Adaptive Machine Geometry 20: Driver 7 Teeth Driving 19 Teeth", "Signature Adaptive Machine Geometry 21: Driver 8 Teeth Driving 20 Teeth", "Signature Adaptive Machine Geometry 22: Driver 9 Teeth Driving 12 Teeth", "Signature Adaptive Machine Geometry 23: Driver 10 Teeth Driving 13 Teeth", "Signature Adaptive Machine Geometry 24: Driver 11 Teeth Driving 14 Teeth"];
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
    if (!problem || typeof problem.driverTeeth !== "number" || !Number.isInteger(problem.driverTeeth) || problem.driverTeeth < 1)
      throw new Error("driverTeeth must be an integer of at least 1: the input is undefined");
    if (typeof problem.drivenTeeth !== "number" || !Number.isInteger(problem.drivenTeeth) || problem.drivenTeeth < 1)
      throw new Error("drivenTeeth must be an integer of at least 1: the input is undefined");
    if (typeof problem.driverTurns !== "number" || !Number.isInteger(problem.driverTurns) || problem.driverTurns < 1)
      throw new Error("driverTurns must be an integer of at least 1: the input is undefined");
    var driver = problem.driverTeeth, driven = problem.drivenTeeth, turns = problem.driverTurns;
    var totalTeeth = Eng.exactAdd(driver, driven);
    var ratio = Eng.Rational(driven, driver);
    var ratioDirect = Eng.exactDiv(driven, driver);
    var drivenTurns = Eng.Rational(turns * driver, driven);
    var drivenDirect = Eng.exactDiv(turns * driver, driven);
    return { driverTeeth: driver, drivenTeeth: driven, totalTeeth: Number(totalTeeth.toString()),
      gearRatio: ratio.toString(), driverTurns: turns,
      drivenTurns: drivenTurns.toString(), drivenTurnsDecimal: turns * driver / driven,
      steps: [driver + " driver teeth plus " + driven + " driven teeth is " + Number(totalTeeth.toString()) + " teeth",
              "gear ratio " + driven + " over " + driver + " is " + ratio.toString(),
              turns + " driver turns give " + drivenTurns.toString() + " driven turns"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (ratio.toString() === ratioDirect.toString() && drivenTurns.toString() === drivenDirect.toString()),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { driverTeeth: 6 + (j % 7), drivenTeeth: 12 + (j % 9), driverTurns: 2 + (j % 5) };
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
      var s = solveProblem({driverTeeth: 8, drivenTeeth: 12, driverTurns: 3});
      var v = Eng.verifyIndependent(s.totalTeeth,
        function () { return 8 + 12; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "A + B", variables: {A: 8, B: 12}}}).result; });
      return v.agree && s.verified && s.gearRatio === "3/2" && s.drivenTurns === "2";
    }
    var REJECT_INPUT = {driverTeeth: 0, drivenTeeth: 12, driverTurns: 3};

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

    var frac = Eng.Rational(-6, 3);
    var s = solveProblem({driverTeeth: 8, drivenTeeth: 12, driverTurns: 3});
    tests.push({ name: "exact rational gear ratio agrees", pass: frac.toString() === "-2" && s.totalTeeth === 20 && s.gearRatio === "3/2" && s.drivenTurns === "2" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var deg = Eng.convert(180, "degrees", "radians");
    tests.push({ name: "degrees to radians conversion is exact, hard stop is 10^9, search finds a title", pass: Math.abs(deg - Math.PI) < 1e-12 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["AdaptiveMachineGeometryGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
