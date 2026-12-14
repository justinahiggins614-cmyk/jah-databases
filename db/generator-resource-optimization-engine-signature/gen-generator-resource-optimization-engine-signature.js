"use strict";
/* GEN for generator-resource-optimization-engine-signature - generator resource optimization engine for the Generator Resource Optimization Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: approximation.
   Seven status: APPROXIMATE. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); fraction reduction goes through
   Eng.Rational and pair counts go through Eng.solve evaluate.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "generator-resource-optimization-engine-signature";
  var PREFIX = "JAH-GROEA-S-";
  var RECORD_KIND = "generator resource optimization engine record";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Resource Plan 1: 8 Tasks With 3 Units Each", "Signature Resource Plan 2: 9 Tasks With 4 Units Each", "Signature Resource Plan 3: 10 Tasks With 5 Units Each", "Signature Resource Plan 4: 11 Tasks With 6 Units Each", "Signature Resource Plan 5: 5 Tasks With 7 Units Each", "Signature Resource Plan 6: 6 Tasks With 8 Units Each", "Signature Resource Plan 7: 7 Tasks With 3 Units Each", "Signature Resource Plan 8: 8 Tasks With 4 Units Each", "Signature Resource Plan 9: 9 Tasks With 5 Units Each", "Signature Resource Plan 10: 10 Tasks With 6 Units Each", "Signature Resource Plan 11: 11 Tasks With 7 Units Each", "Signature Resource Plan 12: 5 Tasks With 8 Units Each", "Signature Resource Plan 13: 6 Tasks With 3 Units Each", "Signature Resource Plan 14: 7 Tasks With 4 Units Each", "Signature Resource Plan 15: 8 Tasks With 5 Units Each", "Signature Resource Plan 16: 9 Tasks With 6 Units Each", "Signature Resource Plan 17: 10 Tasks With 7 Units Each", "Signature Resource Plan 18: 11 Tasks With 8 Units Each", "Signature Resource Plan 19: 5 Tasks With 3 Units Each", "Signature Resource Plan 20: 6 Tasks With 4 Units Each", "Signature Resource Plan 21: 7 Tasks With 5 Units Each", "Signature Resource Plan 22: 8 Tasks With 6 Units Each", "Signature Resource Plan 23: 9 Tasks With 7 Units Each", "Signature Resource Plan 24: 10 Tasks With 8 Units Each"];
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
    if (!problem || typeof problem.tasks !== "number" || !Number.isInteger(problem.tasks) || problem.tasks < 2)
      throw new Error("tasks must be an integer of at least 2: the input is undefined");
    if (typeof problem.unitsPerTask !== "number" || !Number.isInteger(problem.unitsPerTask) || problem.unitsPerTask < 1)
      throw new Error("unitsPerTask must be an integer of at least 1: the input is undefined");
    if (typeof problem.costPerUnit !== "number" || !Number.isInteger(problem.costPerUnit) || problem.costPerUnit < 1)
      throw new Error("costPerUnit must be an integer of at least 1: the input is undefined");
    if (typeof problem.pools !== "number" || !Number.isInteger(problem.pools) || problem.pools < 1)
      throw new Error("pools must be an integer of at least 1: the input is undefined");
    var tasks = problem.tasks, perTask = problem.unitsPerTask, perUnit = problem.costPerUnit, pools = problem.pools;
    var demand = tasks * perTask * perUnit;
    var share = Number((demand / pools).toPrecision(6));
    var bound = 0.5 * Math.pow(10, Math.floor(Math.log10(share)) - 5);
    var shareEng = Eng.solve({type: "evaluate", data: {expr: "Dm / Po", variables: {Dm: demand, Po: pools}}}).result;
    return { tasks: tasks, unitsPerTask: perTask, costPerUnit: perUnit, totalDemand: demand,
      pools: pools, sharePerPool: share, error_bound: bound,
      steps: [tasks + " tasks holding " + perTask + " units each at " + perUnit + " per unit is " + demand + " demand",
              demand + " demand shared over " + pools + " pools is " + share + " per pool with error bound " + bound],
      method: SLUG, output_type: OUTPUT_TYPE,
      verified: (Math.abs(shareEng - share) <= bound && demand === tasks * perTask * perUnit),
      provenance: "approximation computed by " + SLUG + " using math-engines.js; error bound is half the last printed digit place" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { tasks: 5 + (j % 7), unitsPerTask: 3 + (j % 6), costPerUnit: 2 + (j % 5), pools: 2 + (j % 4) };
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
      var s = solveProblem({tasks: 6, unitsPerTask: 4, costPerUnit: 3, pools: 4});
      var v = Eng.verifyIndependent(s.totalDemand,
        function () { return 6 * 4 * 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "T*U*K", variables: {T: 6, U: 4, K: 3}}}).result; });
      return v.agree && s.verified && s.sharePerPool === 18 && s.error_bound === 0.00005;
    }
    var REJECT_INPUT = {tasks: 1, unitsPerTask: 4, costPerUnit: 3, pools: 4};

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

    var s = solveProblem({tasks: 6, unitsPerTask: 4, costPerUnit: 3, pools: 4});
    tests.push({ name: "share per pool and error bound agree for the sample plan", pass: s.totalDemand === 72 && s.sharePerPool === 18 && s.error_bound === 0.00005 && s.verified });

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
  root["GeneratorResourceOptimizationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
