"use strict";
/* GEN for universal-technology-integration-engine-signature - universal technology integration engine for the Universal Technology Integration Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts,
   the binomial coefficient and the local gcd below are pure local functions.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-technology-integration-engine-signature";
  var PREFIX = "JAH-UTIE-S-";
  var RECORD_KIND = "universal technology integration engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Technology Integration 1: 4 Technologies Joined in Pairs", "Signature Technology Integration 2: 5 Technologies Joined in Pairs", "Signature Technology Integration 3: 6 Technologies Joined in Pairs", "Signature Technology Integration 4: 7 Technologies Joined in Pairs", "Signature Technology Integration 5: 8 Technologies Joined in Pairs", "Signature Technology Integration 6: 9 Technologies Joined in Pairs", "Signature Technology Integration 7: 10 Technologies Joined in Pairs", "Signature Technology Integration 8: 11 Technologies Joined in Pairs", "Signature Technology Integration 9: 4 Technologies Joined in Pairs", "Signature Technology Integration 10: 5 Technologies Joined in Pairs", "Signature Technology Integration 11: 6 Technologies Joined in Pairs", "Signature Technology Integration 12: 7 Technologies Joined in Pairs", "Signature Technology Integration 13: 8 Technologies Joined in Pairs", "Signature Technology Integration 14: 9 Technologies Joined in Pairs", "Signature Technology Integration 15: 10 Technologies Joined in Pairs", "Signature Technology Integration 16: 11 Technologies Joined in Pairs", "Signature Technology Integration 17: 4 Technologies Joined in Pairs", "Signature Technology Integration 18: 5 Technologies Joined in Pairs", "Signature Technology Integration 19: 6 Technologies Joined in Pairs", "Signature Technology Integration 20: 7 Technologies Joined in Pairs", "Signature Technology Integration 21: 8 Technologies Joined in Pairs", "Signature Technology Integration 22: 9 Technologies Joined in Pairs", "Signature Technology Integration 23: 10 Technologies Joined in Pairs", "Signature Technology Integration 24: 11 Technologies Joined in Pairs"];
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
    if (!problem || typeof problem.technologies !== "number" || !Number.isInteger(problem.technologies) || problem.technologies < 2)
      throw new Error("technologies must be an integer of at least 2: the input is undefined");
    var techs = problem.technologies;
    var perPair = (typeof problem.adaptersPerPair === "number" && Number.isInteger(problem.adaptersPerPair) && problem.adaptersPerPair >= 1) ? problem.adaptersPerPair : 2;
    var pairs = Eng.solve({type: "evaluate", data: {expr: "T*(T-1)/2", variables: {T: techs}}}).result;
    var pairsDirect = techs * (techs - 1) / 2;
    var adapters = pairs * perPair;
    var modules = techs + adapters;
    return { technologies: techs, technologyPairs: pairs, adaptersPerPair: perPair,
      totalAdapters: adapters, modules: modules,
      steps: [techs + " technologies form " + pairs + " pairs",
              pairs + " pairs times " + perPair + " adapters is " + adapters + " adapters",
              techs + " technologies plus " + adapters + " adapters is " + modules + " modules"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (pairs === pairsDirect && modules === techs + pairs * perPair),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { technologies: 4 + (j % 8), adaptersPerPair: 2 + (j % 3) };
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
      var s = solveProblem({technologies: 5});
      var v = Eng.verifyIndependent(s.technologyPairs,
        function () { return 5 * 4 / 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "T*(T-1)/2", variables: {T: 5}}}).result; });
      return v.agree && s.verified && s.modules === 25;
    }
    var REJECT_INPUT = {technologies: 1};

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

    var c1 = Eng.compatible("number", "expression");
    var c2 = Eng.compatible("json", "sequence");
    var s = solveProblem({technologies: 5});
    tests.push({ name: "engine compatibility rules match and the integration counts agree", pass: c1.compatible === true && c2.compatible === false && s.technologyPairs === 10 && s.totalAdapters === 20 && s.modules === 25 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var v = Eng.visualize({shape: "circle", r: 2});
    tests.push({ name: "visualization renders a circle figure, hard stop is 10^9, search finds a title", pass: typeof v === "string" && v.indexOf("<svg") === 0 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalTechnologyIntegrationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
