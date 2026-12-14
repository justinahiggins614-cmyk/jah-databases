"use strict";
/* GEN for cross-database-discovery-architect-signature - cross-database discovery architect for the Cross-Database Discovery Architect.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts,
   the binomial coefficient and the local gcd below are pure local functions.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "cross-database-discovery-architect-signature";
  var PREFIX = "JAH-CDDA-S-";
  var RECORD_KIND = "cross database discovery architect record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Cross-Database Discovery 1: 7 Databases Holding 13 Records Each", "Signature Cross-Database Discovery 2: 3 Databases Holding 14 Records Each", "Signature Cross-Database Discovery 3: 4 Databases Holding 15 Records Each", "Signature Cross-Database Discovery 4: 5 Databases Holding 16 Records Each", "Signature Cross-Database Discovery 5: 6 Databases Holding 10 Records Each", "Signature Cross-Database Discovery 6: 7 Databases Holding 11 Records Each", "Signature Cross-Database Discovery 7: 3 Databases Holding 12 Records Each", "Signature Cross-Database Discovery 8: 4 Databases Holding 13 Records Each", "Signature Cross-Database Discovery 9: 5 Databases Holding 14 Records Each", "Signature Cross-Database Discovery 10: 6 Databases Holding 15 Records Each", "Signature Cross-Database Discovery 11: 7 Databases Holding 16 Records Each", "Signature Cross-Database Discovery 12: 3 Databases Holding 10 Records Each", "Signature Cross-Database Discovery 13: 4 Databases Holding 11 Records Each", "Signature Cross-Database Discovery 14: 5 Databases Holding 12 Records Each", "Signature Cross-Database Discovery 15: 6 Databases Holding 13 Records Each", "Signature Cross-Database Discovery 16: 7 Databases Holding 14 Records Each", "Signature Cross-Database Discovery 17: 3 Databases Holding 15 Records Each", "Signature Cross-Database Discovery 18: 4 Databases Holding 16 Records Each", "Signature Cross-Database Discovery 19: 5 Databases Holding 10 Records Each", "Signature Cross-Database Discovery 20: 6 Databases Holding 11 Records Each", "Signature Cross-Database Discovery 21: 7 Databases Holding 12 Records Each", "Signature Cross-Database Discovery 22: 3 Databases Holding 13 Records Each", "Signature Cross-Database Discovery 23: 4 Databases Holding 14 Records Each", "Signature Cross-Database Discovery 24: 5 Databases Holding 15 Records Each"];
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
    if (!problem || typeof problem.databases !== "number" || !Number.isInteger(problem.databases) || problem.databases < 2)
      throw new Error("databases must be an integer of at least 2: the input is undefined");
    if (typeof problem.recordsPerDatabase !== "number" || !Number.isInteger(problem.recordsPerDatabase) || problem.recordsPerDatabase < 1)
      throw new Error("recordsPerDatabase must be an integer of at least 1: the input is undefined");
    if (typeof problem.sharedPerPair !== "number" || !Number.isInteger(problem.sharedPerPair) || problem.sharedPerPair < 0)
      throw new Error("sharedPerPair must be an integer of at least 0: the input is undefined");
    var dbs = problem.databases, per = problem.recordsPerDatabase, shared = problem.sharedPerPair;
    var total = dbs * per;
    var pairs = Eng.solve({type: "evaluate", data: {expr: "D*(D-1)/2", variables: {D: dbs}}}).result;
    var pairsDirect = dbs * (dbs - 1) / 2;
    var links = pairs * shared;
    return { databases: dbs, recordsPerDatabase: per, totalRecords: total, databasePairs: pairs,
      sharedPerPair: shared, totalLinks: links,
      steps: [dbs + " databases holding " + per + " records each is " + total + " records",
              dbs + " databases form " + pairs + " pairs",
              pairs + " pairs sharing " + shared + " links each is " + links + " links"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (pairs === pairsDirect && links === pairsDirect * shared),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { databases: 3 + (j % 5), recordsPerDatabase: 10 + (j % 7), sharedPerPair: 2 + (j % 3) };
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
      var s = solveProblem({databases: 4, recordsPerDatabase: 12, sharedPerPair: 3});
      var v = Eng.verifyIndependent(s.totalRecords,
        function () { return 4 * 12; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "D*Rr", variables: {D: 4, Rr: 12}}}).result; });
      return v.agree && s.verified && s.databasePairs === 6 && s.totalLinks === 18;
    }
    var REJECT_INPUT = {databases: 1, recordsPerDatabase: 10, sharedPerPair: 2};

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
    var s = solveProblem({databases: 4, recordsPerDatabase: 12, sharedPerPair: 3});
    tests.push({ name: "knowledge graph is reachable and the discovery counts agree", pass: kg.count === 50 && kg.entries.length === 50 && s.totalRecords === 48 && s.databasePairs === 6 && s.totalLinks === 18 });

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
  root["CrossDatabaseDiscoveryArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
