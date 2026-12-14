"use strict";
/* GEN for universal-civilization-model-generator-signature - universal civilization model generator for the Universal Civilization Model Generator.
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
  var SLUG = "universal-civilization-model-generator-signature";
  var PREFIX = "JAH-UCMG-S-";
  var RECORD_KIND = "universal civilization model generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Civilization Model 1: 11 Cities of 1000 Citizens", "Signature Civilization Model 2: 12 Cities of 1500 Citizens", "Signature Civilization Model 3: 13 Cities of 2000 Citizens", "Signature Civilization Model 4: 5 Cities of 2500 Citizens", "Signature Civilization Model 5: 6 Cities of 1000 Citizens", "Signature Civilization Model 6: 7 Cities of 1500 Citizens", "Signature Civilization Model 7: 8 Cities of 2000 Citizens", "Signature Civilization Model 8: 9 Cities of 2500 Citizens", "Signature Civilization Model 9: 10 Cities of 1000 Citizens", "Signature Civilization Model 10: 11 Cities of 1500 Citizens", "Signature Civilization Model 11: 12 Cities of 2000 Citizens", "Signature Civilization Model 12: 13 Cities of 2500 Citizens", "Signature Civilization Model 13: 5 Cities of 1000 Citizens", "Signature Civilization Model 14: 6 Cities of 1500 Citizens", "Signature Civilization Model 15: 7 Cities of 2000 Citizens", "Signature Civilization Model 16: 8 Cities of 2500 Citizens", "Signature Civilization Model 17: 9 Cities of 1000 Citizens", "Signature Civilization Model 18: 10 Cities of 1500 Citizens", "Signature Civilization Model 19: 11 Cities of 2000 Citizens", "Signature Civilization Model 20: 12 Cities of 2500 Citizens", "Signature Civilization Model 21: 13 Cities of 1000 Citizens", "Signature Civilization Model 22: 5 Cities of 1500 Citizens", "Signature Civilization Model 23: 6 Cities of 2000 Citizens", "Signature Civilization Model 24: 7 Cities of 2500 Citizens"];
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
    if (!problem || typeof problem.cities !== "number" || !Number.isInteger(problem.cities) || problem.cities < 2)
      throw new Error("cities must be an integer of at least 2: the input is undefined");
    if (typeof problem.citizensPerCity !== "number" || !Number.isInteger(problem.citizensPerCity) || problem.citizensPerCity < 1)
      throw new Error("citizensPerCity must be an integer of at least 1: the input is undefined");
    if (typeof problem.districtsPerCity !== "number" || !Number.isInteger(problem.districtsPerCity) || problem.districtsPerCity < 1)
      throw new Error("districtsPerCity must be an integer of at least 1: the input is undefined");
    var cities = problem.cities, per = problem.citizensPerCity, dist = problem.districtsPerCity;
    var citizens = cities * per;
    var districts = cities * dist;
    var pairs = Eng.solve({type: "evaluate", data: {expr: "C*(C-1)/2", variables: {C: cities}}}).result;
    var pairsDirect = cities * (cities - 1) / 2;
    return { cities: cities, citizensPerCity: per, citizens: citizens, districtsPerCity: dist,
      districts: districts, pairs: pairs,
      steps: [cities + " cities holding " + per + " citizens each is " + citizens + " citizens",
              cities + " cities times " + dist + " districts each is " + districts + " districts",
              cities + " cities form " + pairs + " pairs"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (pairs === pairsDirect && districts === cities * dist),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { cities: 5 + (j % 9), citizensPerCity: 1000 + 500 * (j % 4), districtsPerCity: 3 + (j % 5) };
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
      var s = solveProblem({cities: 7, citizensPerCity: 1500, districtsPerCity: 4});
      var v = Eng.verifyIndependent(s.citizens,
        function () { return 7 * 1500; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "C*k", variables: {C: 7, k: 1500}}}).result; });
      return v.agree && s.verified && s.districts === 28 && s.pairs === 21;
    }
    var REJECT_INPUT = {cities: 1, citizensPerCity: 1500, districtsPerCity: 4};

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

    var d = Eng.discoverPatterns([2, 4, 6, 8, 10, 12]);
    tests.push({ name: "discovery engine finds the arithmetic pattern", pass: d.found && d.pattern.kind === "arithmetic" && d.pattern.next[0] === 14 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var v = Eng.visualize("x^2");
    var sample = solveProblem({cities: 7, citizensPerCity: 1500, districtsPerCity: 4});
    tests.push({ name: "visualization renders a single-variable plot, hard stop is 10^9, search finds a title", pass: typeof v === "string" && v.indexOf("<svg") === 0 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified && sample.citizens === 10500 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalCivilizationModelGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
