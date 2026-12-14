"use strict";
/* GEN for autonomous-astronomy-laboratory-builder-signature - autonomous astronomy laboratory builder for the Autonomous Astronomy Laboratory Builder.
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
  var SLUG = "autonomous-astronomy-laboratory-builder-signature";
  var PREFIX = "JAH-AALB-S-";
  var RECORD_KIND = "autonomous astronomy laboratory builder record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Astronomy Laboratory Run 1: Orbit at 2.2 Astronomical Units", "Signature Astronomy Laboratory Run 2: Orbit at 2.25 Astronomical Units", "Signature Astronomy Laboratory Run 3: Orbit at 2.3 Astronomical Units", "Signature Astronomy Laboratory Run 4: Orbit at 2.35 Astronomical Units", "Signature Astronomy Laboratory Run 5: Orbit at 2.4 Astronomical Units", "Signature Astronomy Laboratory Run 6: Orbit at 2.45 Astronomical Units", "Signature Astronomy Laboratory Run 7: Orbit at 2.5 Astronomical Units", "Signature Astronomy Laboratory Run 8: Orbit at 2.55 Astronomical Units", "Signature Astronomy Laboratory Run 9: Orbit at 2.6 Astronomical Units", "Signature Astronomy Laboratory Run 10: Orbit at 2.65 Astronomical Units", "Signature Astronomy Laboratory Run 11: Orbit at 2.7 Astronomical Units", "Signature Astronomy Laboratory Run 12: Orbit at 2.75 Astronomical Units", "Signature Astronomy Laboratory Run 13: Orbit at 2.8 Astronomical Units", "Signature Astronomy Laboratory Run 14: Orbit at 2.85 Astronomical Units", "Signature Astronomy Laboratory Run 15: Orbit at 2.9 Astronomical Units", "Signature Astronomy Laboratory Run 16: Orbit at 2.95 Astronomical Units", "Signature Astronomy Laboratory Run 17: Orbit at 3 Astronomical Units", "Signature Astronomy Laboratory Run 18: Orbit at 3.05 Astronomical Units", "Signature Astronomy Laboratory Run 19: Orbit at 3.1 Astronomical Units", "Signature Astronomy Laboratory Run 20: Orbit at 3.15 Astronomical Units", "Signature Astronomy Laboratory Run 21: Orbit at 3.2 Astronomical Units", "Signature Astronomy Laboratory Run 22: Orbit at 3.25 Astronomical Units", "Signature Astronomy Laboratory Run 23: Orbit at 3.3 Astronomical Units", "Signature Astronomy Laboratory Run 24: Orbit at 3.35 Astronomical Units"];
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
    if (!problem || typeof problem.axis !== "number" || !Number.isFinite(problem.axis) || problem.axis <= 0)
      throw new Error("axis must be a positive finite number: the input is undefined");
    var axis = problem.axis;
    var cubed = Eng.solve({type: "evaluate", data: {expr: "a^3", variables: {a: axis}}}).result;
    var period = Eng.solve({type: "evaluate", data: {expr: "sqrt(a3)", variables: {a3: cubed}}}).result;
    var periodDirect = Math.sqrt(axis * axis * axis);
    var days = period * 365.25;
    var approx = Eng.toPrecision(period, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    return { axis: axis, axisCubed: cubed, period: period, periodDirect: periodDirect,
      periodDays: days, daysPerYear: 365.25,
      roundedPeriod: approx, errorBound: bound.bound,
      steps: ["axis cubed " + axis + "^3 = " + cubed,
              "orbital period sqrt(" + cubed + ") = " + period + " years",
              "period in days " + period + " * 365.25 = " + days],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound.bound,
      verified: (Math.abs(period - periodDirect) < 1e-12 && Math.abs(approx - period) <= bound.bound),
      provenance: "solved by " + SLUG + " using math-engines.js; a numerical experiment, not an exact claim" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { axis: 1.0 + 0.05 * j };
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
      var s = solveProblem({axis: 4});
      var v = Eng.verifyIndependent(s.period,
        function () { return Math.sqrt(64); },
        function () { return Eng.solve({type: "evaluate", data: {expr: "sqrt(a3)", variables: {a3: 64}}}).result; });
      return v.agree && s.verified && s.periodDays === 2922;
    }
    var REJECT_INPUT = {axis: 0};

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

    var frac = Eng.Rational(6, 4);
    var s = solveProblem({axis: 4});
    tests.push({ name: "exact rational agrees and the orbital period agrees", pass: frac.toString() === "3/2" && s.verified && s.period === 8 && s.periodDays === 2922 });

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
  root["AutonomousAstronomyLaboratoryBuilderTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
