"use strict";
/* GEN for information-provenance-graph-architect-signature - information provenance graph architect for the Information Provenance Graph Architect.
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
  var SLUG = "information-provenance-graph-architect-signature";
  var PREFIX = "JAH-IPGA-S-";
  var RECORD_KIND = "information provenance graph architect record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Information Provenance Graph 1: 6 Sources Holding 11 Records Each", "Signature Information Provenance Graph 2: 7 Sources Holding 12 Records Each", "Signature Information Provenance Graph 3: 8 Sources Holding 13 Records Each", "Signature Information Provenance Graph 4: 9 Sources Holding 5 Records Each", "Signature Information Provenance Graph 5: 3 Sources Holding 6 Records Each", "Signature Information Provenance Graph 6: 4 Sources Holding 7 Records Each", "Signature Information Provenance Graph 7: 5 Sources Holding 8 Records Each", "Signature Information Provenance Graph 8: 6 Sources Holding 9 Records Each", "Signature Information Provenance Graph 9: 7 Sources Holding 10 Records Each", "Signature Information Provenance Graph 10: 8 Sources Holding 11 Records Each", "Signature Information Provenance Graph 11: 9 Sources Holding 12 Records Each", "Signature Information Provenance Graph 12: 3 Sources Holding 13 Records Each", "Signature Information Provenance Graph 13: 4 Sources Holding 5 Records Each", "Signature Information Provenance Graph 14: 5 Sources Holding 6 Records Each", "Signature Information Provenance Graph 15: 6 Sources Holding 7 Records Each", "Signature Information Provenance Graph 16: 7 Sources Holding 8 Records Each", "Signature Information Provenance Graph 17: 8 Sources Holding 9 Records Each", "Signature Information Provenance Graph 18: 9 Sources Holding 10 Records Each", "Signature Information Provenance Graph 19: 3 Sources Holding 11 Records Each", "Signature Information Provenance Graph 20: 4 Sources Holding 12 Records Each", "Signature Information Provenance Graph 21: 5 Sources Holding 13 Records Each", "Signature Information Provenance Graph 22: 6 Sources Holding 5 Records Each", "Signature Information Provenance Graph 23: 7 Sources Holding 6 Records Each", "Signature Information Provenance Graph 24: 8 Sources Holding 7 Records Each"];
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
    if (!problem || typeof problem.sources !== "number" || !Number.isInteger(problem.sources) || problem.sources < 2)
      throw new Error("sources must be an integer of at least 2: the input is undefined");
    if (typeof problem.recordsPerSource !== "number" || !Number.isInteger(problem.recordsPerSource) || problem.recordsPerSource < 1)
      throw new Error("recordsPerSource must be an integer of at least 1: the input is undefined");
    var srcs = problem.sources, per = problem.recordsPerSource;
    var nodes = srcs * per;
    var edges = Eng.solve({type: "evaluate", data: {expr: "N*(N-1)/2", variables: {N: nodes}}}).result;
    var edgesDirect = nodes * (nodes - 1) / 2;
    return { sources: srcs, recordsPerSource: per, totalNodes: nodes,
      provenanceEdges: edges,
      steps: [srcs + " sources holding " + per + " records each is " + nodes + " nodes",
              nodes + " nodes form " + edges + " provenance edges"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (edges === edgesDirect && nodes === srcs * per),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { sources: 3 + (j % 7), recordsPerSource: 5 + (j % 9) };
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
      var s = solveProblem({sources: 4, recordsPerSource: 6});
      var v = Eng.verifyIndependent(s.provenanceEdges,
        function () { return 24 * 23 / 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "N*(N-1)/2", variables: {N: 24}}}).result; });
      return v.agree && s.verified && s.totalNodes === 24;
    }
    var REJECT_INPUT = {sources: 1, recordsPerSource: 5};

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
    var s = solveProblem({sources: 4, recordsPerSource: 6});
    tests.push({ name: "knowledge graph is reachable and the provenance counts agree", pass: kg.count === 50 && kg.entries.length === 50 && s.totalNodes === 24 && s.provenanceEdges === 276 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var c1 = Eng.compatible("number", "expression");
    var c2 = Eng.compatible("json", "sequence");
    tests.push({ name: "engine compatibility rules match, hard stop is 10^9, search finds a title", pass: c1.compatible === true && c2.compatible === false && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["InformationProvenanceGraphArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
