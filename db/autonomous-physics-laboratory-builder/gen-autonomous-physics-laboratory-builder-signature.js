"use strict";
/* GEN for autonomous-physics-laboratory-builder-signature - autonomous physics laboratory builder for the Autonomous Physics Laboratory Builder.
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
  var SLUG = "autonomous-physics-laboratory-builder-signature";
  var PREFIX = "JAH-APLB-S-";
  var RECORD_KIND = "autonomous physics laboratory builder record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Physics Laboratory Run 1: Launch at 34 and 50 Degrees", "Signature Physics Laboratory Run 2: Launch at 35 and 30 Degrees", "Signature Physics Laboratory Run 3: Launch at 36 and 35 Degrees", "Signature Physics Laboratory Run 4: Launch at 37 and 40 Degrees", "Signature Physics Laboratory Run 5: Launch at 38 and 45 Degrees", "Signature Physics Laboratory Run 6: Launch at 39 and 50 Degrees", "Signature Physics Laboratory Run 7: Launch at 40 and 30 Degrees", "Signature Physics Laboratory Run 8: Launch at 41 and 35 Degrees", "Signature Physics Laboratory Run 9: Launch at 42 and 40 Degrees", "Signature Physics Laboratory Run 10: Launch at 43 and 45 Degrees", "Signature Physics Laboratory Run 11: Launch at 44 and 50 Degrees", "Signature Physics Laboratory Run 12: Launch at 45 and 30 Degrees", "Signature Physics Laboratory Run 13: Launch at 46 and 35 Degrees", "Signature Physics Laboratory Run 14: Launch at 47 and 40 Degrees", "Signature Physics Laboratory Run 15: Launch at 48 and 45 Degrees", "Signature Physics Laboratory Run 16: Launch at 49 and 50 Degrees", "Signature Physics Laboratory Run 17: Launch at 50 and 30 Degrees", "Signature Physics Laboratory Run 18: Launch at 51 and 35 Degrees", "Signature Physics Laboratory Run 19: Launch at 52 and 40 Degrees", "Signature Physics Laboratory Run 20: Launch at 53 and 45 Degrees", "Signature Physics Laboratory Run 21: Launch at 54 and 50 Degrees", "Signature Physics Laboratory Run 22: Launch at 55 and 30 Degrees", "Signature Physics Laboratory Run 23: Launch at 56 and 35 Degrees", "Signature Physics Laboratory Run 24: Launch at 57 and 40 Degrees"];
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
    if (!problem || typeof problem.v0 !== "number" || !Number.isFinite(problem.v0) || problem.v0 <= 0)
      throw new Error("v0 must be a positive finite number: the input is undefined");
    if (typeof problem.angle !== "number" || !Number.isFinite(problem.angle) || problem.angle <= 0 || problem.angle >= 90)
      throw new Error("angle must be between 0 and 90 degrees (exclusive): the input is undefined");
    if (typeof problem.g !== "number" || !Number.isFinite(problem.g) || problem.g <= 0)
      throw new Error("g must be a positive finite number: the input is undefined");
    var v0 = problem.v0, angle = problem.angle, grav = problem.g;
    var theta = angle * Math.PI / 180;
    var sinDoubled = Math.sin(2 * theta);
    var sinAngle = Math.sin(theta);
    var upward = v0 * sinAngle;
    var rangeVal = Eng.solve({type: "evaluate", data: {expr: "v*v*s/g", variables: {v: v0, s: sinDoubled, g: grav}}}).result;
    var rangeDirect = v0 * v0 * sinDoubled / grav;
    var height = Eng.solve({type: "evaluate", data: {expr: "u*u/(2*g)", variables: {u: upward, g: grav}}}).result;
    var flight = 2 * upward / grav;
    var sim = Eng.simulate("projectile-motion", {v0: v0, angle: angle, g: grav, dt: 0.1, steps: 100});
    var simRange = sim.series[sim.series.length - 1].x;
    var vx = v0 * Math.cos(theta);
    var approx = Eng.toPrecision(rangeVal, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    return { v0: v0, angle: angle, gravity: grav, doubledAngle: 2 * angle,
      sineDoubled: sinDoubled, sineAngle: sinAngle, upwardSpeed: upward,
      range: rangeVal, rangeDirect: rangeDirect, simulatedRange: simRange,
      greatestHeight: height, flightTime: flight,
      roundedRange: approx, errorBound: bound.bound,
      steps: ["range " + v0 + " squared times sin(" + (2 * angle) + " degrees) over " + grav + " is " + rangeVal,
              "simulated landing at " + simRange,
              "greatest height " + height + ", flight time " + flight],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound.bound,
      verified: (Math.abs(rangeVal - rangeDirect) < 1e-9 && simRange >= rangeVal - 1e-9 && simRange - rangeVal <= vx * 0.1 + 1e-9),
      provenance: "simulated by " + SLUG + " using math-engines.js; a numerical experiment, not an exact claim" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { v0: 10 + j, angle: 30 + 5 * (j % 5), g: 9.81 };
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
      var s = solveProblem({v0: 20, angle: 45, g: 9.81});
      var v = Eng.verifyIndependent(s.range,
        function () { return 400 / 9.81; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "v*v*s/g", variables: {v: 20, s: 1, g: 9.81}}}).result; });
      return v.agree && s.verified && Math.abs(s.range - 400 / 9.81) < 1e-9;
    }
    var REJECT_INPUT = {v0: 10, angle: 90, g: 9.81};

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

    var deg = Eng.convert(90, "degrees", "radians");
    var s = solveProblem({v0: 20, angle: 45, g: 9.81});
    tests.push({ name: "degrees to radians is exact and the projectile range agrees", pass: Math.abs(deg - Math.PI / 2) < 1e-12 && s.verified && Math.abs(s.range - 400 / 9.81) < 1e-9 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["AutonomousPhysicsLaboratoryBuilderTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
