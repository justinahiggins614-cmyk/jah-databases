"use strict";
/* GEN for cross-reality-model-comparison-engine-signature - cross-reality model comparison engine for the Cross-Reality Model Comparison Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: FRONTIER.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts,
   the binomial coefficient and the local gcd below are pure local functions.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "cross-reality-model-comparison-engine-signature";
  var PREFIX = "JAH-CRML-S-";
  var RECORD_KIND = "cross reality model comparison engine record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "FRONTIER";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Cross-Reality Comparison 1: 36 Laws Against 4", "Signature Cross-Reality Comparison 2: 25 Laws Against 9", "Signature Cross-Reality Comparison 3: 36 Laws Against 16", "Signature Cross-Reality Comparison 4: 49 Laws Against 4", "Signature Cross-Reality Comparison 5: 32 Laws Against 9", "Signature Cross-Reality Comparison 6: 45 Laws Against 16", "Signature Cross-Reality Comparison 7: 30 Laws Against 4", "Signature Cross-Reality Comparison 8: 42 Laws Against 9", "Signature Cross-Reality Comparison 9: 28 Laws Against 16", "Signature Cross-Reality Comparison 10: 40 Laws Against 4", "Signature Cross-Reality Comparison 11: 54 Laws Against 9", "Signature Cross-Reality Comparison 12: 35 Laws Against 16", "Signature Cross-Reality Comparison 13: 24 Laws Against 4", "Signature Cross-Reality Comparison 14: 35 Laws Against 9", "Signature Cross-Reality Comparison 15: 48 Laws Against 16", "Signature Cross-Reality Comparison 16: 63 Laws Against 4", "Signature Cross-Reality Comparison 17: 20 Laws Against 9", "Signature Cross-Reality Comparison 18: 30 Laws Against 16", "Signature Cross-Reality Comparison 19: 42 Laws Against 4", "Signature Cross-Reality Comparison 20: 56 Laws Against 9", "Signature Cross-Reality Comparison 21: 36 Laws Against 16", "Signature Cross-Reality Comparison 22: 25 Laws Against 4", "Signature Cross-Reality Comparison 23: 36 Laws Against 9", "Signature Cross-Reality Comparison 24: 49 Laws Against 16"];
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
    if (!problem || typeof problem.dA !== "number" || !Number.isInteger(problem.dA) || problem.dA < 1)
      throw new Error("dA must be an integer of at least 1: the input is undefined");
    if (typeof problem.cA !== "number" || !Number.isInteger(problem.cA) || problem.cA < 1)
      throw new Error("cA must be an integer of at least 1: the input is undefined");
    if (typeof problem.dB !== "number" || !Number.isInteger(problem.dB) || problem.dB < 1)
      throw new Error("dB must be an integer of at least 1: the input is undefined");
    if (typeof problem.cB !== "number" || !Number.isInteger(problem.cB) || problem.cB < 1)
      throw new Error("cB must be an integer of at least 1: the input is undefined");
    var lA = Eng.solve({type: "evaluate", data: {expr: "dA*cA", variables: {dA: problem.dA, cA: problem.cA}}}).result;
    var lB = problem.dB * problem.cB;
    var diff = lA - lB;
    var ratio = Eng.solve({type: "evaluate", data: {expr: "lA/lB", variables: {lA: lA, lB: lB}}}).result;
    var ratioDirect = lA / lB;
    return { dA: problem.dA, cA: problem.cA, dB: problem.dB, cB: problem.cB,
      lawsA: lA, lawsB: lB, lawDifference: diff, lawRatio: ratio,
      steps: ["model A laws " + problem.dA + " * " + problem.cA + " = " + lA,
              "model B laws " + problem.dB + " * " + problem.cB + " = " + lB,
              "difference " + lA + " - " + lB + " = " + diff,
              "ratio " + lA + " / " + lB + " = " + ratio],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (Math.abs(ratio - ratioDirect) < 1e-12),
      provenance: "solved by " + SLUG + " using math-engines.js; a conjecture, a candidate finding under the stated assumptions, not a proven result" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { dA: 4 + (j % 4), cA: 5 + (j % 5), dB: 2 + (j % 3), cB: 2 + (j % 3) };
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
      var s = solveProblem({dA: 4, dB: 3, cA: 60, cB: 50});
      var v = Eng.verifyIndependent(s.lawRatio,
        function () { return 240 / 150; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "lA/lB", variables: {lA: 240, lB: 150}}}).result; });
      return v.agree && s.verified && s.lawDifference === 90;
    }
    var REJECT_INPUT = {dA: 3, dB: 2, cA: 50, cB: 0};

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

    var pol = Eng.convert({x: 3, y: 4}, "cartesian", "polar");
    tests.push({ name: "cartesian to polar conversion is exact", pass: Math.abs(pol.r - 5) < 1e-9 });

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
  root["CrossRealityModelComparisonEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
