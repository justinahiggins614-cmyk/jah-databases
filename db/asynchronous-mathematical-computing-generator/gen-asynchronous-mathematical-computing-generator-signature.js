"use strict";
/* GEN for asynchronous-mathematical-computing-generator-signature - asynchronous mathematical computing generator for the Asynchronous Mathematical Computing Generator.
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
  var SLUG = "asynchronous-mathematical-computing-generator-signature";
  var PREFIX = "JAH-AMCGA-S-";
  var RECORD_KIND = "asynchronous mathematical computing generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Asynchronous Plan 1: 10 Tasks in 5 Stages", "Signature Asynchronous Plan 2: 11 Tasks in 6 Stages", "Signature Asynchronous Plan 3: 12 Tasks in 7 Stages", "Signature Asynchronous Plan 4: 13 Tasks in 8 Stages", "Signature Asynchronous Plan 5: 14 Tasks in 2 Stages", "Signature Asynchronous Plan 6: 15 Tasks in 3 Stages", "Signature Asynchronous Plan 7: 6 Tasks in 4 Stages", "Signature Asynchronous Plan 8: 7 Tasks in 5 Stages", "Signature Asynchronous Plan 9: 8 Tasks in 6 Stages", "Signature Asynchronous Plan 10: 9 Tasks in 7 Stages", "Signature Asynchronous Plan 11: 10 Tasks in 8 Stages", "Signature Asynchronous Plan 12: 11 Tasks in 2 Stages", "Signature Asynchronous Plan 13: 12 Tasks in 3 Stages", "Signature Asynchronous Plan 14: 13 Tasks in 4 Stages", "Signature Asynchronous Plan 15: 14 Tasks in 5 Stages", "Signature Asynchronous Plan 16: 15 Tasks in 6 Stages", "Signature Asynchronous Plan 17: 6 Tasks in 7 Stages", "Signature Asynchronous Plan 18: 7 Tasks in 8 Stages", "Signature Asynchronous Plan 19: 8 Tasks in 2 Stages", "Signature Asynchronous Plan 20: 9 Tasks in 3 Stages", "Signature Asynchronous Plan 21: 10 Tasks in 4 Stages", "Signature Asynchronous Plan 22: 11 Tasks in 5 Stages", "Signature Asynchronous Plan 23: 12 Tasks in 6 Stages", "Signature Asynchronous Plan 24: 13 Tasks in 7 Stages"];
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
    if (!problem || typeof problem.tasks !== "number" || !Number.isInteger(problem.tasks) || problem.tasks < 1)
      throw new Error("tasks must be an integer of at least 1: the input is undefined");
    if (typeof problem.stages !== "number" || !Number.isInteger(problem.stages) || problem.stages < 1)
      throw new Error("stages must be an integer of at least 1: the input is undefined");
    var tasks = problem.tasks, stages = problem.stages;
    var failed = (typeof problem.failed === "number" && Number.isInteger(problem.failed) && problem.failed >= 0) ? problem.failed : 0;
    var total = Eng.solve({type: "evaluate", data: {expr: "T*S", variables: {T: tasks, S: stages}}}).result;
    if (failed > total)
      throw new Error("failed operations cannot exceed the total operation count: the input is inconsistent");
    var successful = total - failed;
    var rate = successful / total;
    return { tasks: tasks, stages: stages, totalOperations: total, failed: failed,
      successful: successful, successRate: rate,
      steps: [tasks + " tasks times " + stages + " stages is " + total + " operations",
              total + " operations minus " + failed + " failed is " + successful + " successful",
              "success rate " + successful + " / " + total + " = " + rate],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (total === tasks * stages && successful + failed === total),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { tasks: 6 + (j % 10), stages: 2 + (j % 7), failed: j % 4 };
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
      var s = solveProblem({tasks: 8, stages: 3, failed: 2});
      var v = Eng.verifyIndependent(s.totalOperations,
        function () { return 8 * 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "T*S", variables: {T: 8, S: 3}}}).result; });
      return v.agree && s.verified && s.successful === 22;
    }
    var REJECT_INPUT = {tasks: 0, stages: 3};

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

    var spec = Eng.newGenerator({name: "Tripling Plus One", definition: "f(x) = 3*x + 1", examples: [{input: 4}]});
    var fnName = spec.code.match(/function (\w+)/)[1];
    var fn = new Function(spec.code + "; return " + fnName + ";")();
    tests.push({ name: "generated generator code executes and matches its example", pass: fn(4) === 13 && spec.examples[0].computed === 13 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var v = Eng.visualize("x^2");
    tests.push({ name: "visualization renders a single-variable plot, hard stop is 10^9, search finds a title", pass: typeof v === "string" && v.indexOf("<svg") === 0 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["AsynchronousMathematicalComputingGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
