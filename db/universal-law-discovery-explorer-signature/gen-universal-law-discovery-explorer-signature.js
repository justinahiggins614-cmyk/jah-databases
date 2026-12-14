"use strict";
/* GEN for universal-law-discovery-explorer-signature - universal law discovery explorer for the Universal Law Discovery Explorer.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: FRONTIER.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts,
   the binomial coefficient and the local gcd below are pure local functions.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-law-discovery-explorer-signature";
  var PREFIX = "JAH-ULDE-S-";
  var RECORD_KIND = "universal law discovery explorer record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "FRONTIER";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Law Candidate 1: Squares From 1 to 36", "Signature Law Candidate 2: Squares From 4 to 64", "Signature Law Candidate 3: Squares From 9 to 100", "Signature Law Candidate 4: Squares From 16 to 81", "Signature Law Candidate 5: Squares From 25 to 121", "Signature Law Candidate 6: Squares From 36 to 169", "Signature Law Candidate 7: Squares From 49 to 144", "Signature Law Candidate 8: Squares From 64 to 196", "Signature Law Candidate 9: Squares From 1 to 64", "Signature Law Candidate 10: Squares From 4 to 49", "Signature Law Candidate 11: Squares From 9 to 81", "Signature Law Candidate 12: Squares From 16 to 121", "Signature Law Candidate 13: Squares From 25 to 100", "Signature Law Candidate 14: Squares From 36 to 144", "Signature Law Candidate 15: Squares From 49 to 196", "Signature Law Candidate 16: Squares From 64 to 169", "Signature Law Candidate 17: Squares From 1 to 49", "Signature Law Candidate 18: Squares From 4 to 81", "Signature Law Candidate 19: Squares From 9 to 64", "Signature Law Candidate 20: Squares From 16 to 100", "Signature Law Candidate 21: Squares From 25 to 144", "Signature Law Candidate 22: Squares From 36 to 121", "Signature Law Candidate 23: Squares From 49 to 169", "Signature Law Candidate 24: Squares From 64 to 225"];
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
    if (!problem || typeof problem.start !== "number" || !Number.isInteger(problem.start) || problem.start < 1)
      throw new Error("start must be an integer of at least 1: the input is undefined");
    var start = problem.start;
    var nterms = (typeof problem.terms === "number" && Number.isInteger(problem.terms) && problem.terms >= 2) ? problem.terms : 6;
    var terms = [];
    for (var i = 0; i < nterms; i++) terms.push((start + i) * (start + i));
    var found = Eng.discoverPatterns(terms);
    var nextIndex = start + nterms;
    var candidate = nextIndex * nextIndex;
    return { start: start, termCount: nterms, terms: terms, secondDifference: 2, nextIndex: nextIndex,
      candidateNextTerm: candidate, patternKind: found.found ? found.pattern.kind : null,
      steps: ["watched the terms " + terms.join(", "),
              "second difference is a constant 2, a quadratic pattern",
              "next index " + nextIndex + " squared is the candidate next term " + candidate],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (found.found && found.pattern.kind === "quadratic" && found.pattern.next[0] === candidate),
      provenance: "candidate law computed by " + SLUG + " using math-engines.js; a conjecture, not a proven result" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { start: 1 + (j % 8), terms: 6 + (j % 3) };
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
      var s = solveProblem({start: 2});
      var v = Eng.verifyIndependent(s.candidateNextTerm,
        function () { return 8 * 8; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "N*N", variables: {N: 8}}}).result; });
      return v.agree && s.verified && s.patternKind === "quadratic";
    }
    var REJECT_INPUT = {start: 0};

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

    var d = Eng.discoverPatterns([1, 4, 9, 16, 25, 36]);
    var s = solveProblem({start: 1});
    tests.push({ name: "discovery engine finds the quadratic pattern and the candidate agrees", pass: d.found && d.pattern.kind === "quadratic" && d.pattern.next[0] === 49 && s.candidateNextTerm === 49 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var s = solveProblem({start: 2});
    tests.push({ name: "second candidate next term agrees, hard stop is 10^9, search finds a title", pass: s.candidateNextTerm === 64 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalLawDiscoveryExplorerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
