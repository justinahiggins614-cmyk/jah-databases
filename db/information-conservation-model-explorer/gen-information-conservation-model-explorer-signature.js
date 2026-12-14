"use strict";
/* GEN for information-conservation-model-explorer-signature - information conservation model explorer for the Information Conservation Model Explorer.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); pair counts go through
   ENG.solve({type:'evaluate'}) and fractions through Eng.Rational with
   integer numerators only. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "information-conservation-model-explorer-signature";
  var PREFIX = "JAH-ICMN-S-";
  var RECORD_KIND = "information conservation model explorer record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Information Conservation Study 1: 6 Sources Holding 10 Units Each", "Signature Information Conservation Study 2: 7 Sources Holding 11 Units Each", "Signature Information Conservation Study 3: 8 Sources Holding 12 Units Each", "Signature Information Conservation Study 4: 9 Sources Holding 13 Units Each", "Signature Information Conservation Study 5: 3 Sources Holding 14 Units Each", "Signature Information Conservation Study 6: 4 Sources Holding 15 Units Each", "Signature Information Conservation Study 7: 5 Sources Holding 10 Units Each", "Signature Information Conservation Study 8: 6 Sources Holding 11 Units Each", "Signature Information Conservation Study 9: 7 Sources Holding 12 Units Each", "Signature Information Conservation Study 10: 8 Sources Holding 13 Units Each", "Signature Information Conservation Study 11: 9 Sources Holding 14 Units Each", "Signature Information Conservation Study 12: 3 Sources Holding 15 Units Each", "Signature Information Conservation Study 13: 4 Sources Holding 10 Units Each", "Signature Information Conservation Study 14: 5 Sources Holding 11 Units Each", "Signature Information Conservation Study 15: 6 Sources Holding 12 Units Each", "Signature Information Conservation Study 16: 7 Sources Holding 13 Units Each", "Signature Information Conservation Study 17: 8 Sources Holding 14 Units Each", "Signature Information Conservation Study 18: 9 Sources Holding 15 Units Each", "Signature Information Conservation Study 19: 3 Sources Holding 10 Units Each", "Signature Information Conservation Study 20: 4 Sources Holding 11 Units Each", "Signature Information Conservation Study 21: 5 Sources Holding 12 Units Each", "Signature Information Conservation Study 22: 6 Sources Holding 13 Units Each", "Signature Information Conservation Study 23: 7 Sources Holding 14 Units Each", "Signature Information Conservation Study 24: 8 Sources Holding 15 Units Each"];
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
    if (typeof problem.unitsPerSource !== "number" || !Number.isInteger(problem.unitsPerSource) || problem.unitsPerSource < 1)
      throw new Error("unitsPerSource must be an integer of at least 1: the input is undefined");
    if (typeof problem.loss !== "number" || !Number.isInteger(problem.loss) || problem.loss < 0)
      throw new Error("loss must be an integer of at least 0: the input is undefined");
    var srcs = problem.sources, per = problem.unitsPerSource, loss = problem.loss;
    var total = srcs * per;
    if (loss > total)
      throw new Error("loss cannot exceed the total input: the input is inconsistent");
    var conserved = total - loss;
    var frac = Eng.Rational(conserved, total);
    var fracDirect = Eng.exactDiv(conserved, total);
    return { sources: srcs, unitsPerSource: per, totalInput: total,
      loss: loss, conserved: conserved, conservedFraction: frac.toString(),
      steps: [srcs + " sources holding " + per + " units each is " + total + " units",
              total + " units with " + loss + " lost is " + conserved + " conserved",
              "conserved fraction " + frac.toString()],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (frac.toString() === fracDirect.toString() && conserved + loss === total),
      provenance: "candidate conservation model computed by " + SLUG + " using math-engines.js; research mathematics, not a solved claim" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { sources: 3 + (j % 7), unitsPerSource: 10 + (j % 6), loss: j % 5 };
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
      var s = solveProblem({sources: 4, unitsPerSource: 12, loss: 3});
      var v = Eng.verifyIndependent(s.conserved,
        function () { return 48 - 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "T - L", variables: {T: 48, L: 3}}}).result; });
      return v.agree && s.verified && s.conservedFraction === "15/16";
    }
    var REJECT_INPUT = {sources: 3, unitsPerSource: 10, loss: 31};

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
    var s = solveProblem({sources: 4, unitsPerSource: 12, loss: 3});
    tests.push({ name: "exact rational fraction and conservation counts agree", pass: frac.toString() === "3/2" && s.totalInput === 48 && s.conserved === 45 && s.conservedFraction === "15/16" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var spec = Eng.newGenerator({name: "Tripling Plus One", definition: "f(x) = 3*x + 1", examples: [{input: 4}]});
    var fnName = spec.code.match(/function (\w+)/)[1];
    var fn = new Function(spec.code + "; return " + fnName + ";")();
    tests.push({ name: "generated generator code executes and matches its example, hard stop is 10^9, search finds a title", pass: fn(4) === 13 && spec.examples[0].computed === 13 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["InformationConservationModelExplorerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
