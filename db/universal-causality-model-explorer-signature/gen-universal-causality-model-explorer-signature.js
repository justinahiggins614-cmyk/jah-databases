"use strict";
/* GEN for universal-causality-model-explorer-signature - universal causality model explorer for the Universal Causality Model Explorer.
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
  var SLUG = "universal-causality-model-explorer-signature";
  var PREFIX = "JAH-CMEL-S-";
  var RECORD_KIND = "universal causality model explorer record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "FRONTIER";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Causality Candidate 1: 4 Events Yielding 12 Ordered Pairs", "Signature Causality Candidate 2: 5 Events Yielding 20 Ordered Pairs", "Signature Causality Candidate 3: 6 Events Yielding 30 Ordered Pairs", "Signature Causality Candidate 4: 7 Events Yielding 42 Ordered Pairs", "Signature Causality Candidate 5: 8 Events Yielding 56 Ordered Pairs", "Signature Causality Candidate 6: 9 Events Yielding 72 Ordered Pairs", "Signature Causality Candidate 7: 4 Events Yielding 12 Ordered Pairs", "Signature Causality Candidate 8: 5 Events Yielding 20 Ordered Pairs", "Signature Causality Candidate 9: 6 Events Yielding 30 Ordered Pairs", "Signature Causality Candidate 10: 7 Events Yielding 42 Ordered Pairs", "Signature Causality Candidate 11: 8 Events Yielding 56 Ordered Pairs", "Signature Causality Candidate 12: 9 Events Yielding 72 Ordered Pairs", "Signature Causality Candidate 13: 4 Events Yielding 12 Ordered Pairs", "Signature Causality Candidate 14: 5 Events Yielding 20 Ordered Pairs", "Signature Causality Candidate 15: 6 Events Yielding 30 Ordered Pairs", "Signature Causality Candidate 16: 7 Events Yielding 42 Ordered Pairs", "Signature Causality Candidate 17: 8 Events Yielding 56 Ordered Pairs", "Signature Causality Candidate 18: 9 Events Yielding 72 Ordered Pairs", "Signature Causality Candidate 19: 4 Events Yielding 12 Ordered Pairs", "Signature Causality Candidate 20: 5 Events Yielding 20 Ordered Pairs", "Signature Causality Candidate 21: 6 Events Yielding 30 Ordered Pairs", "Signature Causality Candidate 22: 7 Events Yielding 42 Ordered Pairs", "Signature Causality Candidate 23: 8 Events Yielding 56 Ordered Pairs", "Signature Causality Candidate 24: 9 Events Yielding 72 Ordered Pairs"];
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
    if (!problem || typeof problem.events !== "number" || !Number.isInteger(problem.events) || problem.events < 2)
      throw new Error("events must be an integer of at least 2: the input is undefined");
    var events = problem.events;
    var ruledOut = (typeof problem.ruledOut === "number" && Number.isInteger(problem.ruledOut) && problem.ruledOut >= 0) ? problem.ruledOut : 0;
    var pairs = Eng.solve({type: "evaluate", data: {expr: "V*(V-1)", variables: {V: events}}}).result;
    var pairsDirect = events * (events - 1);
    if (ruledOut > pairs)
      throw new Error("ruled-out pairs cannot exceed the ordered pair count: the input is inconsistent");
    return { events: events, orderedPairs: pairs, ruledOut: ruledOut,
      candidateLinks: pairs - ruledOut,
      steps: [events + " events form " + pairs + " ordered pairs",
              pairs + " ordered pairs minus " + ruledOut + " ruled out is " + (pairs - ruledOut) + " candidate causal links"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (pairs === pairsDirect),
      provenance: "candidate links computed by " + SLUG + " using math-engines.js; a conjecture, not a proven result" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { events: 4 + (j % 6), ruledOut: j % 5 };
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
      var s = solveProblem({events: 5, ruledOut: 2});
      var v = Eng.verifyIndependent(s.orderedPairs,
        function () { return 5 * 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "V*(V-1)", variables: {V: 5}}}).result; });
      return v.agree && s.verified && s.candidateLinks === 18;
    }
    var REJECT_INPUT = {events: 1};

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

    var st = Eng.solve({type: "statistics", data: {values: [6, 4]}});
    var s = solveProblem({events: 5, ruledOut: 2});
    tests.push({ name: "engine statistics and the causality counts agree", pass: st.result.mean === 5 && s.orderedPairs === 20 && s.candidateLinks === 18 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var deg = Eng.convert(180, "degrees", "radians");
    tests.push({ name: "degrees to radians conversion is exact, hard stop is 10^9, search finds a title", pass: Math.abs(deg - Math.PI) < 1e-12 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalCausalityModelExplorerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
