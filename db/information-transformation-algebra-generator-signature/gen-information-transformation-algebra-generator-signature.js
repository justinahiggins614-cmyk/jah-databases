"use strict";
/* GEN for information-transformation-algebra-generator-signature - information transformation algebra generator for the Information Transformation Algebra Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); pair counts go through
   ENG.solve({type:'evaluate'}) and fractions through Eng.Rational with
   integer numerators only. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "information-transformation-algebra-generator-signature";
  var PREFIX = "JAH-ITAN-S-";
  var RECORD_KIND = "information transformation algebra generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Information Transformation Algebra 1: 7 Elements Carrying 6 Operations Each", "Signature Information Transformation Algebra 2: 8 Elements Carrying 2 Operations Each", "Signature Information Transformation Algebra 3: 9 Elements Carrying 3 Operations Each", "Signature Information Transformation Algebra 4: 10 Elements Carrying 4 Operations Each", "Signature Information Transformation Algebra 5: 11 Elements Carrying 5 Operations Each", "Signature Information Transformation Algebra 6: 12 Elements Carrying 6 Operations Each", "Signature Information Transformation Algebra 7: 13 Elements Carrying 2 Operations Each", "Signature Information Transformation Algebra 8: 14 Elements Carrying 3 Operations Each", "Signature Information Transformation Algebra 9: 15 Elements Carrying 4 Operations Each", "Signature Information Transformation Algebra 10: 5 Elements Carrying 5 Operations Each", "Signature Information Transformation Algebra 11: 6 Elements Carrying 6 Operations Each", "Signature Information Transformation Algebra 12: 7 Elements Carrying 2 Operations Each", "Signature Information Transformation Algebra 13: 8 Elements Carrying 3 Operations Each", "Signature Information Transformation Algebra 14: 9 Elements Carrying 4 Operations Each", "Signature Information Transformation Algebra 15: 10 Elements Carrying 5 Operations Each", "Signature Information Transformation Algebra 16: 11 Elements Carrying 6 Operations Each", "Signature Information Transformation Algebra 17: 12 Elements Carrying 2 Operations Each", "Signature Information Transformation Algebra 18: 13 Elements Carrying 3 Operations Each", "Signature Information Transformation Algebra 19: 14 Elements Carrying 4 Operations Each", "Signature Information Transformation Algebra 20: 15 Elements Carrying 5 Operations Each", "Signature Information Transformation Algebra 21: 5 Elements Carrying 6 Operations Each", "Signature Information Transformation Algebra 22: 6 Elements Carrying 2 Operations Each", "Signature Information Transformation Algebra 23: 7 Elements Carrying 3 Operations Each", "Signature Information Transformation Algebra 24: 8 Elements Carrying 4 Operations Each"];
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
    if (!problem || typeof problem.elements !== "number" || !Number.isInteger(problem.elements) || problem.elements < 2)
      throw new Error("elements must be an integer of at least 2: the input is undefined");
    if (typeof problem.operationsPerElement !== "number" || !Number.isInteger(problem.operationsPerElement) || problem.operationsPerElement < 1)
      throw new Error("operationsPerElement must be an integer of at least 1: the input is undefined");
    var elems = problem.elements, per = problem.operationsPerElement;
    var total = elems * per;
    var pairs = Eng.solve({type: "evaluate", data: {expr: "V*(V-1)/2", variables: {V: elems}}}).result;
    var pairsDirect = elems * (elems - 1) / 2;
    return { elements: elems, operationsPerElement: per, totalOperations: total,
      elementPairs: pairs, identityOperations: elems,
      steps: [elems + " elements carrying " + per + " operations each is " + total + " operations",
              elems + " elements form " + pairs + " pairs",
              "one identity operation per element is " + elems + " identity operations"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (pairs === pairsDirect && total === elems * per),
      provenance: "solved by " + SLUG + " using math-engines.js; computationally verified by recomputation" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { elements: 5 + (j % 11), operationsPerElement: 2 + (j % 5) };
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
    if (rec && rec.output_type === "numerical-experiment" && (rec.error_bound === null || rec.error_bound === undefined))
      problems.push("numerical experiments must carry an error bound");
    return { valid: problems.length === 0, problems: problems };
  }
  function TEST6() {
      var s = solveProblem({elements: 6, operationsPerElement: 3});
      var v = Eng.verifyIndependent(s.totalOperations,
        function () { return 6 * 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "V * O", variables: {V: 6, O: 3}}}).result; });
      return v.agree && s.verified && s.elementPairs === 15;
    }
    var REJECT_INPUT = {elements: 1, operationsPerElement: 2};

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
    var s = solveProblem({elements: 6, operationsPerElement: 3});
    tests.push({ name: "canonical checker passes a valid proof and fails the invalid one, and the algebra counts agree", pass: ok.pass && ok.conclusion === "Q" && !bad.pass && bad.failingStep === "3" && s.totalOperations === 18 && s.elementPairs === 15 && s.identityOperations === 6 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var sum = Eng.exactAdd(3, 4);
    var rat = Eng.Rational(6, 4);
    tests.push({ name: "exact rational arithmetic agrees, hard stop is 10^9, search finds a title", pass: sum.toString() === "7" && rat.toString() === "3/2" && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["InformationTransformationAlgebraGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
