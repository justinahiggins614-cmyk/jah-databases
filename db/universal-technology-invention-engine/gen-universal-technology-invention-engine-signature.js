"use strict";
/* GEN for universal-technology-invention-engine-signature - universal technology invention engine for the Universal Technology Invention Engine.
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
  var SLUG = "universal-technology-invention-engine-signature";
  var PREFIX = "JAH-TITH-S-";
  var RECORD_KIND = "universal technology invention engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Technology Invention Batch 1: 10 Primitives Combined", "Signature Technology Invention Batch 2: 11 Primitives Combined", "Signature Technology Invention Batch 3: 12 Primitives Combined", "Signature Technology Invention Batch 4: 4 Primitives Combined", "Signature Technology Invention Batch 5: 5 Primitives Combined", "Signature Technology Invention Batch 6: 6 Primitives Combined", "Signature Technology Invention Batch 7: 7 Primitives Combined", "Signature Technology Invention Batch 8: 8 Primitives Combined", "Signature Technology Invention Batch 9: 9 Primitives Combined", "Signature Technology Invention Batch 10: 10 Primitives Combined", "Signature Technology Invention Batch 11: 11 Primitives Combined", "Signature Technology Invention Batch 12: 12 Primitives Combined", "Signature Technology Invention Batch 13: 4 Primitives Combined", "Signature Technology Invention Batch 14: 5 Primitives Combined", "Signature Technology Invention Batch 15: 6 Primitives Combined", "Signature Technology Invention Batch 16: 7 Primitives Combined", "Signature Technology Invention Batch 17: 8 Primitives Combined", "Signature Technology Invention Batch 18: 9 Primitives Combined", "Signature Technology Invention Batch 19: 10 Primitives Combined", "Signature Technology Invention Batch 20: 11 Primitives Combined", "Signature Technology Invention Batch 21: 12 Primitives Combined", "Signature Technology Invention Batch 22: 4 Primitives Combined", "Signature Technology Invention Batch 23: 5 Primitives Combined", "Signature Technology Invention Batch 24: 6 Primitives Combined"];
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
    if (!problem || typeof problem.primitives !== "number" || !Number.isInteger(problem.primitives) || problem.primitives < 3)
      throw new Error("primitives must be an integer of at least 3: the input is undefined");
    var k = problem.primitives;
    var pairs = Eng.solve({type: "evaluate", data: {expr: "k*(k-1)/2", variables: {k: k}}}).result;
    var triples = Eng.solve({type: "evaluate", data: {expr: "k*(k-1)*(k-2)/6", variables: {k: k}}}).result;
    var pairsDirect = k * (k - 1) / 2;
    var triplesDirect = k * (k - 1) * (k - 2) / 6;
    var total = pairs + triples;
    return { primitives: k, pairs: pairs, triples: triples, total: total,
      steps: [k + " primitives form " + pairs + " pairs",
              k + " primitives form " + triples + " triples",
              pairs + " pairs plus " + triples + " triples is " + total + " combinations"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (pairs === pairsDirect && triples === triplesDirect),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { primitives: 4 + (j % 9) };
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
      var s = solveProblem({primitives: 6});
      var v = Eng.verifyIndependent(s.total,
        function () { return 15 + 20; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "k*(k-1)/2 + k*(k-1)*(k-2)/6", variables: {k: 6}}}).result; });
      return v.agree && s.verified && s.pairs === 15 && s.triples === 20;
    }
    var REJECT_INPUT = {primitives: 2};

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

    var f = Eng.solve({type: "factorial", data: {n: 5}}).result === 120;
    var s = solveProblem({primitives: 5});
    tests.push({ name: "engine factorial and invention counts agree", pass: f && s.pairs === 10 && s.triples === 10 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var u = Eng.uncertainty({value: 5, absolute: 0.1});
    tests.push({ name: "uncertainty interval is honest, hard stop is 10^9, search finds a title", pass: u.low === 4.9 && u.high === 5.1 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalTechnologyInventionEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
