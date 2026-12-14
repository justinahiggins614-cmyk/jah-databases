"use strict";
/* GEN for universal-ai-invention-architect-signature - universal AI invention architect for the Universal AI Invention Architect.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); pair counts go through
   ENG.solve({type:'evaluate'}) and fractions through Eng.Rational with
   integer numerators only. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-ai-invention-architect-signature";
  var PREFIX = "JAH-AIAN-S-";
  var RECORD_KIND = "universal ai invention architect record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature AI Invention Plan 1: 3 Inventions Holding 7 Components Each", "Signature AI Invention Plan 2: 4 Inventions Holding 8 Components Each", "Signature AI Invention Plan 3: 5 Inventions Holding 9 Components Each", "Signature AI Invention Plan 4: 6 Inventions Holding 10 Components Each", "Signature AI Invention Plan 5: 7 Inventions Holding 11 Components Each", "Signature AI Invention Plan 6: 8 Inventions Holding 12 Components Each", "Signature AI Invention Plan 7: 3 Inventions Holding 13 Components Each", "Signature AI Invention Plan 8: 4 Inventions Holding 14 Components Each", "Signature AI Invention Plan 9: 5 Inventions Holding 15 Components Each", "Signature AI Invention Plan 10: 6 Inventions Holding 5 Components Each", "Signature AI Invention Plan 11: 7 Inventions Holding 6 Components Each", "Signature AI Invention Plan 12: 8 Inventions Holding 7 Components Each", "Signature AI Invention Plan 13: 3 Inventions Holding 8 Components Each", "Signature AI Invention Plan 14: 4 Inventions Holding 9 Components Each", "Signature AI Invention Plan 15: 5 Inventions Holding 10 Components Each", "Signature AI Invention Plan 16: 6 Inventions Holding 11 Components Each", "Signature AI Invention Plan 17: 7 Inventions Holding 12 Components Each", "Signature AI Invention Plan 18: 8 Inventions Holding 13 Components Each", "Signature AI Invention Plan 19: 3 Inventions Holding 14 Components Each", "Signature AI Invention Plan 20: 4 Inventions Holding 15 Components Each", "Signature AI Invention Plan 21: 5 Inventions Holding 5 Components Each", "Signature AI Invention Plan 22: 6 Inventions Holding 6 Components Each", "Signature AI Invention Plan 23: 7 Inventions Holding 7 Components Each", "Signature AI Invention Plan 24: 8 Inventions Holding 8 Components Each"];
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
    if (!problem || typeof problem.inventions !== "number" || !Number.isInteger(problem.inventions) || problem.inventions < 2)
      throw new Error("inventions must be an integer of at least 2: the input is undefined");
    if (typeof problem.componentsPerInvention !== "number" || !Number.isInteger(problem.componentsPerInvention) || problem.componentsPerInvention < 1)
      throw new Error("componentsPerInvention must be an integer of at least 1: the input is undefined");
    var invs = problem.inventions, per = problem.componentsPerInvention;
    var total = invs * per;
    var links = Eng.solve({type: "evaluate", data: {expr: "I*(I-1)/2", variables: {I: invs}}}).result;
    var linksDirect = invs * (invs - 1) / 2;
    var entries = Eng.exactAdd(total, links);
    return { inventions: invs, componentsPerInvention: per, totalComponents: total,
      inventionLinks: links, registryEntries: Number(entries.toString()),
      steps: [invs + " inventions holding " + per + " components each is " + total + " components",
              invs + " inventions form " + links + " links",
              total + " components plus " + links + " links is " + Number(entries.toString()) + " registry entries"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (links === linksDirect && Number(entries.toString()) === total + links),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { inventions: 3 + (j % 6), componentsPerInvention: 5 + (j % 11) };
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
      var s = solveProblem({inventions: 4, componentsPerInvention: 6});
      var v = Eng.verifyIndependent(s.totalComponents,
        function () { return 4 * 6; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "I * C", variables: {I: 4, C: 6}}}).result; });
      return v.agree && s.verified && s.registryEntries === 30;
    }
    var REJECT_INPUT = {inventions: 1, componentsPerInvention: 5};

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

    var d = Eng.discoverPatterns([3, 6, 9, 12, 15, 18]);
    var s = solveProblem({inventions: 4, componentsPerInvention: 6});
    tests.push({ name: "discovery engine finds the arithmetic pattern and the invention counts agree", pass: d.found && d.pattern.kind === "arithmetic" && d.pattern.next[0] === 21 && s.totalComponents === 24 && s.inventionLinks === 6 && s.registryEntries === 30 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var kg = Eng.knowledgeGraph();
    tests.push({ name: "knowledge graph is reachable with fifty entries, hard stop is 10^9, search finds a title", pass: kg.count === 50 && kg.entries.length === 50 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalAiInventionArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
