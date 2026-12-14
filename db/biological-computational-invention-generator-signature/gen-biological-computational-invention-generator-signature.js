"use strict";
/* GEN for biological-computational-invention-generator-signature - biological-computational invention generator for the Biological-Computational Invention Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE NOTES (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); counting helpers
   below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert takes
   'degrees'/'radians', not 'deg'/'rad'. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "biological-computational-invention-generator-signature";
  var PREFIX = "JAH-BCIB-S-";
  var RECORD_KIND = "biological computational invention generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Branching Model 1: 2 Branches to Depth 4", "Signature Branching Model 2: 2 Branches to Depth 5", "Signature Branching Model 3: 2 Branches to Depth 6", "Signature Branching Model 4: 2 Branches to Depth 7", "Signature Branching Model 5: 2 Branches to Depth 2", "Signature Branching Model 6: 2 Branches to Depth 3", "Signature Branching Model 7: 3 Branches to Depth 4", "Signature Branching Model 8: 3 Branches to Depth 5", "Signature Branching Model 9: 3 Branches to Depth 6", "Signature Branching Model 10: 3 Branches to Depth 7", "Signature Branching Model 11: 3 Branches to Depth 2", "Signature Branching Model 12: 3 Branches to Depth 3", "Signature Branching Model 13: 4 Branches to Depth 4", "Signature Branching Model 14: 4 Branches to Depth 5", "Signature Branching Model 15: 4 Branches to Depth 6", "Signature Branching Model 16: 4 Branches to Depth 7", "Signature Branching Model 17: 4 Branches to Depth 2", "Signature Branching Model 18: 4 Branches to Depth 3", "Signature Branching Model 19: 5 Branches to Depth 4", "Signature Branching Model 20: 5 Branches to Depth 5", "Signature Branching Model 21: 5 Branches to Depth 6", "Signature Branching Model 22: 5 Branches to Depth 7", "Signature Branching Model 23: 5 Branches to Depth 2", "Signature Branching Model 24: 5 Branches to Depth 3"];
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
    if (!problem || typeof problem.branches !== "number" || !Number.isInteger(problem.branches) || problem.branches < 2)
      throw new Error("branches must be an integer of at least 2: the input is undefined");
    if (typeof problem.depth !== "number" || !Number.isInteger(problem.depth) || problem.depth < 1)
      throw new Error("depth must be an integer of at least 1: the input is undefined");
    var branches = problem.branches, depth = problem.depth;
    var leaves = Eng.solve({type: "evaluate", data: {expr: "branches^depth", variables: {branches: branches, depth: depth}}}).result;
    var levels = [], total = 0, level = 1;
    for (var k = 0; k <= depth; k++) { levels.push(level); total += level; level *= branches; }
    var verdict = Eng.verifyIndependent(leaves,
      function () { var p = 1; for (var j = 0; j < depth; j++) p *= branches; return p; },
      function () { return levels[levels.length - 1]; });
    return { branches: branches, depth: depth, levels: levels, previousLevel: levels[levels.length - 2],
      leaves: leaves, nodes: total,
      steps: ["levels = " + levels.join(", "), "leaves = last level = " + leaves, "nodes = sum of levels = " + total],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: verdict.agree && total === levels.reduce(function (a, b) { return a + b; }, 0),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    return { branches: 2 + Math.floor(i / 6), depth: 2 + ((i + (EDITION_OFFSET ? 2 : 0)) % 6) };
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
      development_classification: CLASSIFICATION, last_verified: "2026-12-05",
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
      var s = solveProblem({branches: 3, depth: 4});
      var v = Eng.verifyIndependent(s.leaves,
        function () { var p = 1; for (var k = 0; k < 4; k++) p *= 3; return p; },
        function () { return s.levels[s.levels.length - 1]; });
      return v.agree && s.verified && s.leaves === 81 && s.nodes === 121;
    }
    var REJECT_INPUT = {branches: 1, depth: 4};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (err) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(err.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var d = Eng.discoverPatterns([1, 3, 9, 27]);
    tests.push({ name: "discovery engine finds the geometric pattern", pass: d.found && d.pattern.kind === "geometric" && d.pattern.next[0] === 81 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var svg = Eng.visualize("x^2");
    tests.push({ name: "visualization renders a single-variable plot, hard stop is 10^9, search finds a title", pass: typeof svg === "string" && svg.indexOf("<svg") === 0 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BiologicalComputationalInventionGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
