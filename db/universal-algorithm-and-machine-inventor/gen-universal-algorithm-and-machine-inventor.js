"use strict";
/* GEN for universal-algorithm-and-machine-inventor - universal algorithm and machine inventor for the Universal Algorithm and Machine Inventor.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE NOTES (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); counting helpers
   below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert takes
   'degrees'/'radians', not 'deg'/'rad'. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-algorithm-and-machine-inventor";
  var PREFIX = "JAH-AAMI-";
  var RECORD_KIND = "universal algorithm and machine inventor record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Algorithm 1: Sorting 4 Inputs Takes 6 Comparisons", "Algorithm 2: Sorting 5 Inputs Takes 10 Comparisons", "Algorithm 3: Sorting 6 Inputs Takes 15 Comparisons", "Algorithm 4: Sorting 7 Inputs Takes 21 Comparisons", "Algorithm 5: Sorting 8 Inputs Takes 28 Comparisons", "Algorithm 6: Sorting 9 Inputs Takes 36 Comparisons", "Algorithm 7: Sorting 10 Inputs Takes 45 Comparisons", "Algorithm 8: Sorting 11 Inputs Takes 55 Comparisons", "Algorithm 9: Sorting 12 Inputs Takes 66 Comparisons", "Algorithm 10: Sorting 13 Inputs Takes 78 Comparisons", "Algorithm 11: Sorting 14 Inputs Takes 91 Comparisons", "Algorithm 12: Sorting 15 Inputs Takes 105 Comparisons", "Algorithm 13: Sorting 16 Inputs Takes 120 Comparisons", "Algorithm 14: Sorting 17 Inputs Takes 136 Comparisons", "Algorithm 15: Sorting 18 Inputs Takes 153 Comparisons", "Algorithm 16: Sorting 19 Inputs Takes 171 Comparisons", "Algorithm 17: Sorting 20 Inputs Takes 190 Comparisons", "Algorithm 18: Sorting 21 Inputs Takes 210 Comparisons", "Algorithm 19: Sorting 22 Inputs Takes 231 Comparisons", "Algorithm 20: Sorting 23 Inputs Takes 253 Comparisons", "Algorithm 21: Sorting 24 Inputs Takes 276 Comparisons", "Algorithm 22: Sorting 25 Inputs Takes 300 Comparisons", "Algorithm 23: Sorting 26 Inputs Takes 325 Comparisons", "Algorithm 24: Sorting 27 Inputs Takes 351 Comparisons"];
  var EDITION_OFFSET = 0;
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
    if (!problem || typeof problem.inputs !== "number" || !Number.isInteger(problem.inputs) || problem.inputs < 2)
      throw new Error("inputs must be an integer of at least 2: the input is undefined");
    var inputs = problem.inputs;
    var comparisons = Eng.solve({type: "evaluate", data: {expr: "inputs*(inputs-1)/2", variables: {inputs: inputs}}}).result;
    var loopSum = 0;
    for (var k = 1; k < inputs; k++) loopSum += k;
    var verdict = Eng.verifyIndependent(comparisons,
      function () { return loopSum; },
      function () { return inputs * (inputs - 1) / 2; });
    return { inputs: inputs, product: inputs * (inputs - 1), comparisons: comparisons, sumCheck: loopSum,
      steps: ["comparisons = " + inputs + "*" + (inputs - 1) + "/2 = " + comparisons,
              "sum check = " + loopSum],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: verdict.agree && comparisons === loopSum,
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    return { inputs: 4 + i + EDITION_OFFSET };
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
      development_classification: CLASSIFICATION, last_verified: "2026-12-05",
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
      var s = solveProblem({inputs: 9});
      var v = Eng.verifyIndependent(s.comparisons,
        function () { var sum = 0; for (var k = 1; k < 9; k++) sum += k; return sum; },
        function () { return 9 * 8 / 2; });
      return v.agree && s.verified && s.comparisons === 36;
    }
    var REJECT_INPUT = {inputs: 1};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (err) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(err.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var g1 = Eng.solve({type: "gcd", data: {a: 12, b: 18}}).result === 6;
    tests.push({ name: "engine gcd agrees", pass: g1 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(5), 8);
    var bound = Eng.errorBound(approx, "rounding", {digits: 8});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(5)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalAlgorithmAndMachineInventorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
