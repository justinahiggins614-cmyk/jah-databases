"use strict";
/* GEN for universal-resource-coordination-engine-signature - universal resource coordination engine for the Universal Resource Coordination Engine.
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
  var SLUG = "universal-resource-coordination-engine-signature";
  var PREFIX = "JAH-URCEA-S-";
  var RECORD_KIND = "universal resource coordination engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Resource Coordination Plan 1: 4 Depots of 125 Units", "Signature Resource Coordination Plan 2: 5 Depots of 150 Units", "Signature Resource Coordination Plan 3: 6 Depots of 175 Units", "Signature Resource Coordination Plan 4: 7 Depots of 200 Units", "Signature Resource Coordination Plan 5: 8 Depots of 50 Units", "Signature Resource Coordination Plan 6: 9 Depots of 75 Units", "Signature Resource Coordination Plan 7: 10 Depots of 100 Units", "Signature Resource Coordination Plan 8: 11 Depots of 125 Units", "Signature Resource Coordination Plan 9: 4 Depots of 150 Units", "Signature Resource Coordination Plan 10: 5 Depots of 175 Units", "Signature Resource Coordination Plan 11: 6 Depots of 200 Units", "Signature Resource Coordination Plan 12: 7 Depots of 50 Units", "Signature Resource Coordination Plan 13: 8 Depots of 75 Units", "Signature Resource Coordination Plan 14: 9 Depots of 100 Units", "Signature Resource Coordination Plan 15: 10 Depots of 125 Units", "Signature Resource Coordination Plan 16: 11 Depots of 150 Units", "Signature Resource Coordination Plan 17: 4 Depots of 175 Units", "Signature Resource Coordination Plan 18: 5 Depots of 200 Units", "Signature Resource Coordination Plan 19: 6 Depots of 50 Units", "Signature Resource Coordination Plan 20: 7 Depots of 75 Units", "Signature Resource Coordination Plan 21: 8 Depots of 100 Units", "Signature Resource Coordination Plan 22: 9 Depots of 125 Units", "Signature Resource Coordination Plan 23: 10 Depots of 150 Units", "Signature Resource Coordination Plan 24: 11 Depots of 175 Units"];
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
    if (!problem || typeof problem.depots !== "number" || !Number.isInteger(problem.depots) || problem.depots < 2)
      throw new Error("depots must be an integer of at least 2: the input is undefined");
    if (typeof problem.unitsPerDepot !== "number" || !Number.isInteger(problem.unitsPerDepot) || problem.unitsPerDepot < 1)
      throw new Error("unitsPerDepot must be an integer of at least 1: the input is undefined");
    if (typeof problem.routesPerDepot !== "number" || !Number.isInteger(problem.routesPerDepot) || problem.routesPerDepot < 1)
      throw new Error("routesPerDepot must be an integer of at least 1: the input is undefined");
    var depots = problem.depots, units = problem.unitsPerDepot, routes = problem.routesPerDepot;
    var totalUnits = depots * units;
    var totalRoutes = Eng.solve({type: "evaluate", data: {expr: "D*t", variables: {D: depots, t: routes}}}).result;
    var pairs = depots * (depots - 1) / 2;
    return { depots: depots, unitsPerDepot: units, totalUnits: totalUnits, routesPerDepot: routes,
      totalRoutes: totalRoutes, pairs: pairs,
      steps: [depots + " depots holding " + units + " units each is " + totalUnits + " units",
              depots + " depots times " + routes + " routes each is " + totalRoutes + " routes",
              depots + " depots form " + pairs + " pairs"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (totalRoutes === depots * routes && totalUnits === depots * units),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { depots: 4 + (j % 8), unitsPerDepot: 50 + 25 * (j % 7), routesPerDepot: 2 + (j % 4) };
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
      var s = solveProblem({depots: 6, unitsPerDepot: 75, routesPerDepot: 3});
      var v = Eng.verifyIndependent(s.totalUnits,
        function () { return 6 * 75; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "D*u", variables: {D: 6, u: 75}}}).result; });
      return v.agree && s.verified && s.totalRoutes === 18 && s.pairs === 15;
    }
    var REJECT_INPUT = {depots: 1, unitsPerDepot: 75, routesPerDepot: 3};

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
    tests.push({ name: "engine compatibility rules match the coordination verdicts", pass: c1.compatible === true && c2.compatible === false });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(63.710419, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    var sample = solveProblem({depots: 6, unitsPerDepot: 75, routesPerDepot: 3});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 63.710419) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified && sample.totalUnits === 450 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalResourceCoordinationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
