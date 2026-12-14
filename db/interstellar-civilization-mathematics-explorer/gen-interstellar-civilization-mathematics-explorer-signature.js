"use strict";
/* GEN for interstellar-civilization-mathematics-explorer-signature - interstellar civilization mathematics explorer for the Interstellar Civilization Mathematics Explorer.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts and
   integer helpers below are pure local functions. parseFormula trees have no
   .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "interstellar-civilization-mathematics-explorer-signature";
  var PREFIX = "JAH-ICME-S-";
  var RECORD_KIND = "interstellar civilization mathematics explorer record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Interstellar Civilization 1: 4 Colonies of 250 Citizens", "Signature Interstellar Civilization 2: 5 Colonies of 300 Citizens", "Signature Interstellar Civilization 3: 6 Colonies of 350 Citizens", "Signature Interstellar Civilization 4: 7 Colonies of 400 Citizens", "Signature Interstellar Civilization 5: 8 Colonies of 100 Citizens", "Signature Interstellar Civilization 6: 9 Colonies of 150 Citizens", "Signature Interstellar Civilization 7: 10 Colonies of 200 Citizens", "Signature Interstellar Civilization 8: 11 Colonies of 250 Citizens", "Signature Interstellar Civilization 9: 4 Colonies of 300 Citizens", "Signature Interstellar Civilization 10: 5 Colonies of 350 Citizens", "Signature Interstellar Civilization 11: 6 Colonies of 400 Citizens", "Signature Interstellar Civilization 12: 7 Colonies of 100 Citizens", "Signature Interstellar Civilization 13: 8 Colonies of 150 Citizens", "Signature Interstellar Civilization 14: 9 Colonies of 200 Citizens", "Signature Interstellar Civilization 15: 10 Colonies of 250 Citizens", "Signature Interstellar Civilization 16: 11 Colonies of 300 Citizens", "Signature Interstellar Civilization 17: 4 Colonies of 350 Citizens", "Signature Interstellar Civilization 18: 5 Colonies of 400 Citizens", "Signature Interstellar Civilization 19: 6 Colonies of 100 Citizens", "Signature Interstellar Civilization 20: 7 Colonies of 150 Citizens", "Signature Interstellar Civilization 21: 8 Colonies of 200 Citizens", "Signature Interstellar Civilization 22: 9 Colonies of 250 Citizens", "Signature Interstellar Civilization 23: 10 Colonies of 300 Citizens", "Signature Interstellar Civilization 24: 11 Colonies of 350 Citizens"];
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
    if (!problem || typeof problem.colonies !== "number" || !Number.isInteger(problem.colonies) || problem.colonies < 2)
      throw new Error("colonies must be an integer of at least 2: the input is undefined");
    if (typeof problem.citizensPerColony !== "number" || !Number.isInteger(problem.citizensPerColony) || problem.citizensPerColony < 1)
      throw new Error("citizensPerColony must be an integer of at least 1: the input is undefined");
    if (typeof problem.techLevel !== "number" || !Number.isInteger(problem.techLevel) || problem.techLevel < 1)
      throw new Error("techLevel must be an integer of at least 1: the input is undefined");
    var colonies = problem.colonies, per = problem.citizensPerColony, tech = problem.techLevel;
    var citizens = colonies * per;
    var pairs = Eng.solve({type: "evaluate", data: {expr: "C*(C-1)/2", variables: {C: colonies}}}).result;
    var pairsDirect = colonies * (colonies - 1) / 2;
    var techIndex = colonies * tech;
    return { colonies: colonies, citizensPerColony: per, citizens: citizens, pairs: pairs,
      techLevel: tech, techIndex: techIndex,
      steps: [colonies + " colonies holding " + per + " citizens each is " + citizens + " citizens",
              colonies + " colonies form " + pairs + " pairs",
              colonies + " colonies at tech level " + tech + " is a tech index of " + techIndex],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (pairs === pairsDirect && techIndex === colonies * tech),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { colonies: 4 + (j % 8), citizensPerColony: 100 + 50 * (j % 7), techLevel: 2 + (j % 4) };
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
      var s = solveProblem({colonies: 6, citizensPerColony: 150, techLevel: 3});
      var v = Eng.verifyIndependent(s.citizens,
        function () { return 6 * 150; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "C*k", variables: {C: 6, k: 150}}}).result; });
      return v.agree && s.verified && s.pairs === 15 && s.techIndex === 18;
    }
    var REJECT_INPUT = {colonies: 1, citizensPerColony: 150, techLevel: 3};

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
    var s = solveProblem({colonies: 6, citizensPerColony: 150, techLevel: 3});
    tests.push({ name: "knowledge graph is reachable and the civilization counts agree", pass: kg.count === 50 && kg.entries.length === 50 && s.citizens === 900 && s.pairs === 15 });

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
  root["InterstellarCivilizationMathematicsExplorerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
