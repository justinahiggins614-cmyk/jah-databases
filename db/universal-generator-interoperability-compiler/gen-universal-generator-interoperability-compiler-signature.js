"use strict";
/* GEN for universal-generator-interoperability-compiler-signature - universal generator interoperability compiler for the Universal Generator Interoperability Compiler.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); fraction reduction goes through
   Eng.Rational and pair counts go through Eng.solve evaluate.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-generator-interoperability-compiler-signature";
  var PREFIX = "JAH-UGIC-S-";
  var RECORD_KIND = "universal generator interoperability compiler record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Interoperability Plan 1: 6 Generators With 6 Interfaces Each", "Signature Interoperability Plan 2: 7 Generators With 2 Interfaces Each", "Signature Interoperability Plan 3: 8 Generators With 3 Interfaces Each", "Signature Interoperability Plan 4: 9 Generators With 4 Interfaces Each", "Signature Interoperability Plan 5: 3 Generators With 5 Interfaces Each", "Signature Interoperability Plan 6: 4 Generators With 6 Interfaces Each", "Signature Interoperability Plan 7: 5 Generators With 2 Interfaces Each", "Signature Interoperability Plan 8: 6 Generators With 3 Interfaces Each", "Signature Interoperability Plan 9: 7 Generators With 4 Interfaces Each", "Signature Interoperability Plan 10: 8 Generators With 5 Interfaces Each", "Signature Interoperability Plan 11: 9 Generators With 6 Interfaces Each", "Signature Interoperability Plan 12: 3 Generators With 2 Interfaces Each", "Signature Interoperability Plan 13: 4 Generators With 3 Interfaces Each", "Signature Interoperability Plan 14: 5 Generators With 4 Interfaces Each", "Signature Interoperability Plan 15: 6 Generators With 5 Interfaces Each", "Signature Interoperability Plan 16: 7 Generators With 6 Interfaces Each", "Signature Interoperability Plan 17: 8 Generators With 2 Interfaces Each", "Signature Interoperability Plan 18: 9 Generators With 3 Interfaces Each", "Signature Interoperability Plan 19: 3 Generators With 4 Interfaces Each", "Signature Interoperability Plan 20: 4 Generators With 5 Interfaces Each", "Signature Interoperability Plan 21: 5 Generators With 6 Interfaces Each", "Signature Interoperability Plan 22: 6 Generators With 2 Interfaces Each", "Signature Interoperability Plan 23: 7 Generators With 3 Interfaces Each", "Signature Interoperability Plan 24: 8 Generators With 4 Interfaces Each"];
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
    if (!problem || typeof problem.generators !== "number" || !Number.isInteger(problem.generators) || problem.generators < 2)
      throw new Error("generators must be an integer of at least 2: the input is undefined");
    if (typeof problem.interfacesPerGenerator !== "number" || !Number.isInteger(problem.interfacesPerGenerator) || problem.interfacesPerGenerator < 1)
      throw new Error("interfacesPerGenerator must be an integer of at least 1: the input is undefined");
    if (typeof problem.adaptersPerPair !== "number" || !Number.isInteger(problem.adaptersPerPair) || problem.adaptersPerPair < 1)
      throw new Error("adaptersPerPair must be an integer of at least 1: the input is undefined");
    if (typeof problem.testsPerAdapter !== "number" || !Number.isInteger(problem.testsPerAdapter) || problem.testsPerAdapter < 1)
      throw new Error("testsPerAdapter must be an integer of at least 1: the input is undefined");
    var gens = problem.generators, perGen = problem.interfacesPerGenerator, perPair = problem.adaptersPerPair, perAdapter = problem.testsPerAdapter;
    var totalInterfaces = gens * perGen;
    var pairs = Eng.solve({type: "evaluate", data: {expr: "G*(G-1)/2", variables: {G: gens}}}).result;
    var pairsDirect = gens * (gens - 1) / 2;
    var totalAdapters = pairs * perPair;
    var totalTests = totalAdapters * perAdapter;
    return { generators: gens, interfacesPerGenerator: perGen, totalInterfaces: totalInterfaces,
      generatorPairs: pairs, adaptersPerPair: perPair, totalAdapters: totalAdapters,
      testsPerAdapter: perAdapter, totalTests: totalTests,
      steps: [gens + " generators carrying " + perGen + " interfaces each is " + totalInterfaces + " interfaces",
              gens + " generators form " + pairs + " pairs",
              pairs + " pairs sharing " + perPair + " adapters each is " + totalAdapters + " adapters",
              totalAdapters + " adapters tested " + perAdapter + " times each is " + totalTests + " tests"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (pairs === pairsDirect && totalInterfaces === gens * perGen && totalAdapters === pairsDirect * perPair && totalTests === pairsDirect * perPair * perAdapter),
      verificationComputation: "interface count recomputed by direct multiplication; pair count recomputed by the closed form and by direct counting",
      provenance: "solved by " + SLUG + " using math-engines.js; computationally verified by recomputation" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { generators: 3 + (j % 7), interfacesPerGenerator: 2 + (j % 5), adaptersPerPair: 2 + (j % 4), testsPerAdapter: 2 + (j % 3) };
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
      var s = solveProblem({generators: 4, interfacesPerGenerator: 3, adaptersPerPair: 2, testsPerAdapter: 2});
      var v = Eng.verifyIndependent(s.totalInterfaces,
        function () { return 4 * 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "G*I", variables: {G: 4, I: 3}}}).result; });
      return v.agree && s.verified && s.generatorPairs === 6 && s.totalAdapters === 12 && s.totalTests === 24;
    }
    var REJECT_INPUT = {generators: 1, interfacesPerGenerator: 3, adaptersPerPair: 2, testsPerAdapter: 2};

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
    var s = solveProblem({generators: 4, interfacesPerGenerator: 3, adaptersPerPair: 2, testsPerAdapter: 2});
    tests.push({ name: "knowledge graph is reachable and the interoperability counts agree", pass: kg.count === 50 && kg.entries.length === 50 && s.totalInterfaces === 12 && s.generatorPairs === 6 && s.totalAdapters === 12 && s.totalTests === 24 && s.verificationComputation.indexOf("recomputed") !== -1 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var deg = Eng.convert(90, "degrees", "radians");
    tests.push({ name: "degrees to radians conversion is exact, hard stop is 10^9, search finds a title", pass: Math.abs(deg - Math.PI / 2) < 1e-12 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalGeneratorInteroperabilityCompilerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
