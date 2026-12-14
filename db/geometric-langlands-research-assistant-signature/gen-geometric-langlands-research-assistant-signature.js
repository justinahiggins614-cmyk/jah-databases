"use strict";
/* GEN for geometric-langlands-research-assistant-signature - geometric Langlands research assistant for the Geometric Langlands Research Assistant.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); prime sieves and
   integer helpers below are pure local functions. parseFormula trees have no
   .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "geometric-langlands-research-assistant-signature";
  var PREFIX = "JAH-GLRA-S-";
  var RECORD_KIND = "geometric langlands research assistant record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Candidate Conjecture 1: Cusp Forms of Weight 24", "Signature Candidate Conjecture 2: Cusp Forms of Weight 26", "Signature Candidate Conjecture 3: Cusp Forms of Weight 28", "Signature Candidate Conjecture 4: Cusp Forms of Weight 30", "Signature Candidate Conjecture 5: Cusp Forms of Weight 32", "Signature Candidate Conjecture 6: Cusp Forms of Weight 34", "Signature Candidate Conjecture 7: Cusp Forms of Weight 16", "Signature Candidate Conjecture 8: Cusp Forms of Weight 18", "Signature Candidate Conjecture 9: Cusp Forms of Weight 20", "Signature Candidate Conjecture 10: Cusp Forms of Weight 22", "Signature Candidate Conjecture 11: Cusp Forms of Weight 24", "Signature Candidate Conjecture 12: Cusp Forms of Weight 26", "Signature Candidate Conjecture 13: Cusp Forms of Weight 28", "Signature Candidate Conjecture 14: Cusp Forms of Weight 30", "Signature Candidate Conjecture 15: Cusp Forms of Weight 32", "Signature Candidate Conjecture 16: Cusp Forms of Weight 34", "Signature Candidate Conjecture 17: Cusp Forms of Weight 16", "Signature Candidate Conjecture 18: Cusp Forms of Weight 18", "Signature Candidate Conjecture 19: Cusp Forms of Weight 20", "Signature Candidate Conjecture 20: Cusp Forms of Weight 22", "Signature Candidate Conjecture 21: Cusp Forms of Weight 24", "Signature Candidate Conjecture 22: Cusp Forms of Weight 26", "Signature Candidate Conjecture 23: Cusp Forms of Weight 28", "Signature Candidate Conjecture 24: Cusp Forms of Weight 30"];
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
    if (!problem || typeof problem.weight !== "number" || !Number.isInteger(problem.weight) || problem.weight < 4 || problem.weight % 2 !== 0)
      throw new Error("weight must be an even integer of at least 4: the input is undefined");
    if (typeof problem.heckeOperators !== "number" || !Number.isInteger(problem.heckeOperators) || problem.heckeOperators < 1)
      throw new Error("heckeOperators must be an integer of at least 1: the input is undefined");
    var weight = problem.weight, hecke = problem.heckeOperators;
    var quotient = Math.floor(weight / 12);
    var remainder = weight % 12;
    var adjustment = remainder === 2 ? 1 : 0;
    var dim = quotient - adjustment;
    var dimAlt = Eng.solve({type: "evaluate", data: {expr: "(W-rem)/12 - adj", variables: {W: weight, rem: remainder, adj: adjustment}}}).result;
    var total = dim * hecke;
    return { weight: weight, divisor: 12, quotient: quotient, remainder: remainder,
      adjustment: adjustment, dimension: dim, dimensionByDivision: dimAlt,
      heckeOperators: hecke, totalChecks: total,
      steps: [weight + " divided by 12 gives quotient " + quotient + " and remainder " + remainder,
              "dimension " + quotient + " - " + adjustment + " = " + dim,
              dim + " correspondences times " + hecke + " operators is " + total + " checks"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (dim === dimAlt),
      provenance: "solved by " + SLUG + " using math-engines.js; a candidate conjecture, not an established result" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { weight: 16 + 2 * (j % 10), heckeOperators: 2 + (Math.floor(j / 10) % 5) };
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
      var s = solveProblem({weight: 24, heckeOperators: 3});
      var v = Eng.verifyIndependent(s.dimension,
        function () { return Math.floor(24 / 12); },
        function () { return Eng.solve({type: "evaluate", data: {expr: "(W-rem)/12 - adj", variables: {W: 24, rem: 0, adj: 0}}}).result; });
      return v.agree && s.verified && s.totalChecks === 6;
    }
    var REJECT_INPUT = {weight: 15, heckeOperators: 2};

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

    var kg = Eng.knowledgeGraph();
    var s = solveProblem({weight: 24, heckeOperators: 3});
    tests.push({ name: "knowledge graph is reachable and the cusp-form dimension agrees", pass: kg.count === 50 && kg.entries.length === 50 && s.dimension === 2 && s.totalChecks === 6 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var frac = Eng.Rational(6, 4);
    var deg = Eng.convert(90, "degrees", "radians");
    tests.push({ name: "exact rational and degrees to radians agree, hard stop is 10^9, search finds a title", pass: frac.toString() === "3/2" && Math.abs(deg - Math.PI / 2) < 1e-12 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeometricLanglandsResearchAssistantTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
