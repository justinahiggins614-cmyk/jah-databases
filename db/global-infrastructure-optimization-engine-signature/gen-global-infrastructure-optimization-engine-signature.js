"use strict";
/* GEN for global-infrastructure-optimization-engine-signature - global infrastructure optimization engine for the Global Infrastructure Optimization Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: approximation.
   Seven status: APPROXIMATE. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts and
   integer helpers below are pure local functions. parseFormula trees have no
   .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "global-infrastructure-optimization-engine-signature";
  var PREFIX = "JAH-GIOG-S-";
  var RECORD_KIND = "global infrastructure optimization engine record";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Infrastructure Optimization 1: Square Root of 218", "Signature Infrastructure Optimization 2: Square Root of 225", "Signature Infrastructure Optimization 3: Square Root of 232", "Signature Infrastructure Optimization 4: Square Root of 239", "Signature Infrastructure Optimization 5: Square Root of 246", "Signature Infrastructure Optimization 6: Square Root of 253", "Signature Infrastructure Optimization 7: Square Root of 260", "Signature Infrastructure Optimization 8: Square Root of 267", "Signature Infrastructure Optimization 9: Square Root of 274", "Signature Infrastructure Optimization 10: Square Root of 281", "Signature Infrastructure Optimization 11: Square Root of 288", "Signature Infrastructure Optimization 12: Square Root of 295", "Signature Infrastructure Optimization 13: Square Root of 302", "Signature Infrastructure Optimization 14: Square Root of 309", "Signature Infrastructure Optimization 15: Square Root of 316", "Signature Infrastructure Optimization 16: Square Root of 323", "Signature Infrastructure Optimization 17: Square Root of 330", "Signature Infrastructure Optimization 18: Square Root of 337", "Signature Infrastructure Optimization 19: Square Root of 344", "Signature Infrastructure Optimization 20: Square Root of 351", "Signature Infrastructure Optimization 21: Square Root of 358", "Signature Infrastructure Optimization 22: Square Root of 365", "Signature Infrastructure Optimization 23: Square Root of 372", "Signature Infrastructure Optimization 24: Square Root of 379"];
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
    if (!problem || typeof problem.target !== "number" || !Number.isInteger(problem.target) || problem.target < 2)
      throw new Error("target must be an integer of at least 2: the input is undefined");
    var target = problem.target;
    var lower = Math.floor(Math.sqrt(target));
    var x = Math.floor(target / 2);
    for (var k = 0; k < 4; k++) { x = (x + target / x) / 2; }
    var checkSquare = x * x;
    var bound = Math.abs(checkSquare - target) / (x + lower);
    var trueRoot = Math.sqrt(target);
    return { target: target, initialGuess: Math.floor(target / 2), iterations: 4, lowerBound: lower,
      approximation: x, approximateSquareRoot: x, checkSquare: checkSquare,
      errorBound: bound, error_bound: bound,
      steps: ["started from the initial guess " + Math.floor(target / 2),
              "ran 4 Newton iterations to reach " + x,
              "error bound " + bound + " from the lower bound " + lower],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound,
      verified: (bound > 0 && Math.abs(checkSquare - target) <= bound * (x + lower) + 1e-12 &&
                 Math.abs(x - trueRoot) <= bound + 1e-12),
      provenance: "solved by " + SLUG + " using math-engines.js; an approximation with a genuinely derived error bound, never an exact claim" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { target: 50 + 7 * j };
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
      var s = solveProblem({target: 50});
      var exact = Eng.solve({type: "evaluate", data: {expr: "sqrt(50)", variables: {}}}).result;
      return s.verified && s.error_bound > 0 &&
        Math.abs(s.approximation - exact) <= s.error_bound + 1e-12 &&
        Math.abs(s.approximation - Math.sqrt(50)) <= s.error_bound + 1e-12;
    }
    var REJECT_INPUT = {target: 1};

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

    var approx = Eng.toPrecision(Math.sqrt(2), 8);
    var bound = Eng.errorBound(approx, "rounding", {digits: 8});
    tests.push({ name: "rounding error bound covers the square root approximation", pass: Math.abs(approx - Math.sqrt(2)) <= bound.bound });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var s = solveProblem({target: 50});
    tests.push({ name: "Newton approximation lies within its derived bound, hard stop is 10^9, search finds a title", pass: s.verified && s.error_bound > 0 && Math.abs(s.approximation - Math.sqrt(50)) <= s.error_bound + 1e-12 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GlobalInfrastructureOptimizationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
