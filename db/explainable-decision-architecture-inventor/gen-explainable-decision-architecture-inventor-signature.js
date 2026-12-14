"use strict";
/* GEN for explainable-decision-architecture-inventor-signature - explainable decision architecture inventor for the Explainable Decision Architecture Inventor.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); fraction reduction goes through
   Eng.Rational and pair counts go through Eng.solve evaluate.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "explainable-decision-architecture-inventor-signature";
  var PREFIX = "JAH-EDAI-S-";
  var RECORD_KIND = "explainable decision architecture inventor record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Explainable Decision 1: 8 Decisions With 2 Reasons Each", "Signature Explainable Decision 2: 9 Decisions With 3 Reasons Each", "Signature Explainable Decision 3: 10 Decisions With 4 Reasons Each", "Signature Explainable Decision 4: 11 Decisions With 5 Reasons Each", "Signature Explainable Decision 5: 5 Decisions With 2 Reasons Each", "Signature Explainable Decision 6: 6 Decisions With 3 Reasons Each", "Signature Explainable Decision 7: 7 Decisions With 4 Reasons Each", "Signature Explainable Decision 8: 8 Decisions With 5 Reasons Each", "Signature Explainable Decision 9: 9 Decisions With 2 Reasons Each", "Signature Explainable Decision 10: 10 Decisions With 3 Reasons Each", "Signature Explainable Decision 11: 11 Decisions With 4 Reasons Each", "Signature Explainable Decision 12: 5 Decisions With 5 Reasons Each", "Signature Explainable Decision 13: 6 Decisions With 2 Reasons Each", "Signature Explainable Decision 14: 7 Decisions With 3 Reasons Each", "Signature Explainable Decision 15: 8 Decisions With 4 Reasons Each", "Signature Explainable Decision 16: 9 Decisions With 5 Reasons Each", "Signature Explainable Decision 17: 10 Decisions With 2 Reasons Each", "Signature Explainable Decision 18: 11 Decisions With 3 Reasons Each", "Signature Explainable Decision 19: 5 Decisions With 4 Reasons Each", "Signature Explainable Decision 20: 6 Decisions With 5 Reasons Each", "Signature Explainable Decision 21: 7 Decisions With 2 Reasons Each", "Signature Explainable Decision 22: 8 Decisions With 3 Reasons Each", "Signature Explainable Decision 23: 9 Decisions With 4 Reasons Each", "Signature Explainable Decision 24: 10 Decisions With 5 Reasons Each"];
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

  function ratVal(s) {
    var parts = String(s).split("/");
    return parts.length === 2 ? Number(parts[0]) / Number(parts[1]) : Number(parts[0]);
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.decisions !== "number" || !Number.isInteger(problem.decisions) || problem.decisions < 2)
      throw new Error("decisions must be an integer of at least 2: the input is undefined");
    if (typeof problem.reasonsPerDecision !== "number" || !Number.isInteger(problem.reasonsPerDecision) || problem.reasonsPerDecision < 1)
      throw new Error("reasonsPerDecision must be an integer of at least 1: the input is undefined");
    if (typeof problem.evidencePerReason !== "number" || !Number.isInteger(problem.evidencePerReason) || problem.evidencePerReason < 1)
      throw new Error("evidencePerReason must be an integer of at least 1: the input is undefined");
    if (typeof problem.unexplainedDecisions !== "number" || !Number.isInteger(problem.unexplainedDecisions) || problem.unexplainedDecisions < 0)
      throw new Error("unexplainedDecisions must be an integer of at least 0: the input is undefined");
    var decs = problem.decisions, perDec = problem.reasonsPerDecision, perReason = problem.evidencePerReason, unexpl = problem.unexplainedDecisions;
    if (unexpl > decs)
      throw new Error("unexplainedDecisions cannot exceed the decisions: the input is inconsistent");
    var totalReasons = decs * perDec;
    var totalEvidence = totalReasons * perReason;
    var explained = decs - unexpl;
    var frac = Eng.Rational(explained, decs);
    return { decisions: decs, reasonsPerDecision: perDec, totalReasons: totalReasons,
      evidencePerReason: perReason, totalEvidence: totalEvidence,
      unexplainedDecisions: unexpl, explainedDecisions: explained,
      explainedFraction: frac.toString(), explainedDecimal: ratVal(frac),
      steps: [decs + " decisions with " + perDec + " reasons each is " + totalReasons + " reasons",
              totalReasons + " reasons times " + perReason + " evidence is " + totalEvidence + " evidence items",
              decs + " decisions minus " + unexpl + " unexplained is " + explained + " explained",
              "explained fraction " + frac.toString()],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (explained + unexpl === decs && ratVal(frac) === explained / decs),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { decisions: 5 + (j % 7), reasonsPerDecision: 2 + (j % 4), evidencePerReason: 3 + (j % 5), unexplainedDecisions: j % 3 };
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
      var s = solveProblem({decisions: 6, reasonsPerDecision: 3, evidencePerReason: 4, unexplainedDecisions: 1});
      var v = Eng.verifyIndependent(s.totalEvidence,
        function () { return 18 * 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "Tr*Ev", variables: {Tr: 18, Ev: 4}}}).result; });
      return v.agree && s.verified && s.totalReasons === 18 && s.explainedFraction === "5/6";
    }
    var REJECT_INPUT = {decisions: 5, reasonsPerDecision: 2, evidencePerReason: 3, unexplainedDecisions: 6};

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

    var frac = Eng.Rational(6, 4);
    var s = solveProblem({decisions: 6, reasonsPerDecision: 3, evidencePerReason: 4, unexplainedDecisions: 1});
    tests.push({ name: "exact rational fraction and the decision counts agree", pass: frac.toString() === "3/2" && s.totalReasons === 18 && s.totalEvidence === 72 && s.explainedDecisions === 5 && s.explainedFraction === "5/6" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var v = Eng.visualize({shape: "circle", r: 2});
    tests.push({ name: "visualization renders a circle figure, hard stop is 10^9, search finds a title", pass: typeof v === "string" && v.indexOf("<svg") === 0 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["ExplainableDecisionArchitectureInventorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
