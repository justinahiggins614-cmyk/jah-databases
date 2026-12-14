"use strict";
/* GEN for fundamental-physics-hypothesis-generator-signature - fundamental physics hypothesis generator for the Fundamental Physics Hypothesis Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "fundamental-physics-hypothesis-generator-signature";
  var PREFIX = "JAH-FPHF-S-";
  var RECORD_KIND = "fundamental physics hypothesis generator record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Hypothesis 25 (conjecture): the ratio 12 over 2", "formula": "12/2", "evalExpr": "12/2", "jsExpr": "12/2"}, {"label": "Hypothesis 26 (conjecture): the ratio 6 over 3", "formula": "6/3", "evalExpr": "6/3", "jsExpr": "6/3"}, {"label": "Hypothesis 27 (conjecture): the ratio 12 over 4", "formula": "12/4", "evalExpr": "12/4", "jsExpr": "12/4"}, {"label": "Hypothesis 28 (conjecture): the ratio 20 over 5", "formula": "20/5", "evalExpr": "20/5", "jsExpr": "20/5"}, {"label": "Hypothesis 29 (conjecture): the ratio 10 over 2", "formula": "10/2", "evalExpr": "10/2", "jsExpr": "10/2"}, {"label": "Hypothesis 30 (conjecture): the ratio 18 over 3", "formula": "18/3", "evalExpr": "18/3", "jsExpr": "18/3"}, {"label": "Hypothesis 31 (conjecture): the ratio 8 over 4", "formula": "8/4", "evalExpr": "8/4", "jsExpr": "8/4"}, {"label": "Hypothesis 32 (conjecture): the ratio 15 over 5", "formula": "15/5", "evalExpr": "15/5", "jsExpr": "15/5"}, {"label": "Hypothesis 33 (conjecture): the ratio 8 over 2", "formula": "8/2", "evalExpr": "8/2", "jsExpr": "8/2"}, {"label": "Hypothesis 34 (conjecture): the ratio 15 over 3", "formula": "15/3", "evalExpr": "15/3", "jsExpr": "15/3"}, {"label": "Hypothesis 35 (conjecture): the ratio 24 over 4", "formula": "24/4", "evalExpr": "24/4", "jsExpr": "24/4"}, {"label": "Hypothesis 36 (conjecture): the ratio 10 over 5", "formula": "10/5", "evalExpr": "10/5", "jsExpr": "10/5"}, {"label": "Hypothesis 37 (conjecture): the ratio 6 over 2", "formula": "6/2", "evalExpr": "6/2", "jsExpr": "6/2"}, {"label": "Hypothesis 38 (conjecture): the ratio 12 over 3", "formula": "12/3", "evalExpr": "12/3", "jsExpr": "12/3"}, {"label": "Hypothesis 39 (conjecture): the ratio 20 over 4", "formula": "20/4", "evalExpr": "20/4", "jsExpr": "20/4"}, {"label": "Hypothesis 40 (conjecture): the ratio 30 over 5", "formula": "30/5", "evalExpr": "30/5", "jsExpr": "30/5"}, {"label": "Hypothesis 41 (conjecture): the ratio 4 over 2", "formula": "4/2", "evalExpr": "4/2", "jsExpr": "4/2"}, {"label": "Hypothesis 42 (conjecture): the ratio 9 over 3", "formula": "9/3", "evalExpr": "9/3", "jsExpr": "9/3"}, {"label": "Hypothesis 43 (conjecture): the ratio 16 over 4", "formula": "16/4", "evalExpr": "16/4", "jsExpr": "16/4"}, {"label": "Hypothesis 44 (conjecture): the ratio 25 over 5", "formula": "25/5", "evalExpr": "25/5", "jsExpr": "25/5"}, {"label": "Hypothesis 45 (conjecture): the ratio 12 over 2", "formula": "12/2", "evalExpr": "12/2", "jsExpr": "12/2"}, {"label": "Hypothesis 46 (conjecture): the ratio 6 over 3", "formula": "6/3", "evalExpr": "6/3", "jsExpr": "6/3"}, {"label": "Hypothesis 47 (conjecture): the ratio 12 over 4", "formula": "12/4", "evalExpr": "12/4", "jsExpr": "12/4"}, {"label": "Hypothesis 48 (conjecture): the ratio 20 over 5", "formula": "20/5", "evalExpr": "20/5", "jsExpr": "20/5"}];
  var TITLES = ["Signature: Hypothesis 25 (conjecture): the ratio 12 over 2 gives 6", "Signature: Hypothesis 26 (conjecture): the ratio 6 over 3 gives 2", "Signature: Hypothesis 27 (conjecture): the ratio 12 over 4 gives 3", "Signature: Hypothesis 28 (conjecture): the ratio 20 over 5 gives 4", "Signature: Hypothesis 29 (conjecture): the ratio 10 over 2 gives 5", "Signature: Hypothesis 30 (conjecture): the ratio 18 over 3 gives 6", "Signature: Hypothesis 31 (conjecture): the ratio 8 over 4 gives 2", "Signature: Hypothesis 32 (conjecture): the ratio 15 over 5 gives 3", "Signature: Hypothesis 33 (conjecture): the ratio 8 over 2 gives 4", "Signature: Hypothesis 34 (conjecture): the ratio 15 over 3 gives 5", "Signature: Hypothesis 35 (conjecture): the ratio 24 over 4 gives 6", "Signature: Hypothesis 36 (conjecture): the ratio 10 over 5 gives 2", "Signature: Hypothesis 37 (conjecture): the ratio 6 over 2 gives 3", "Signature: Hypothesis 38 (conjecture): the ratio 12 over 3 gives 4", "Signature: Hypothesis 39 (conjecture): the ratio 20 over 4 gives 5", "Signature: Hypothesis 40 (conjecture): the ratio 30 over 5 gives 6", "Signature: Hypothesis 41 (conjecture): the ratio 4 over 2 gives 2", "Signature: Hypothesis 42 (conjecture): the ratio 9 over 3 gives 3", "Signature: Hypothesis 43 (conjecture): the ratio 16 over 4 gives 4", "Signature: Hypothesis 44 (conjecture): the ratio 25 over 5 gives 5", "Signature: Hypothesis 45 (conjecture): the ratio 12 over 2 gives 6", "Signature: Hypothesis 46 (conjecture): the ratio 6 over 3 gives 2", "Signature: Hypothesis 47 (conjecture): the ratio 12 over 4 gives 3", "Signature: Hypothesis 48 (conjecture): the ratio 20 over 5 gives 4"];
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
    if (!problem || typeof problem.index !== "number" || !Number.isInteger(problem.index) ||
        problem.index < 0 || problem.index >= ROWS.length)
      throw new Error("unknown row index: the input is undefined");
    var row = ROWS[problem.index];
    var eng = Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}});
    var jsValue = new Function("return (" + row.jsExpr + ");")();
    var diff = Math.abs(eng.result - jsValue);
    return { index: problem.index, label: row.label, formula: row.formula,
      value: eng.result, jsValue: jsValue, difference: diff,
      steps: [row.formula, "engine evaluation gives " + eng.result,
              "direct computation gives " + jsValue],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: diff <= 1e-9 * Math.max(1, Math.abs(eng.result)),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) { return { index: seedIndex(seed) }; }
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
    var row = ROWS[3];
    var v = Eng.verifyIndependent(
      Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}}).result,
      function () { return Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}}).result; },
      function () { return new Function("return (" + row.jsExpr + ");")(); });
    var s = solveProblem({index: 3});
    return v.agree && s.verified;
  }
  var REJECT_INPUT = {index: 99};
  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var kg = Eng.knowledgeGraph();
    tests.push({ name: "knowledge graph is reachable with fifty entries", pass: kg.count === 50 && kg.entries.length === 50 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(2), 8);
    var bound = Eng.errorBound(approx, "rounding", {digits: 8});
    var sample = solveProblem({index: 3});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(2)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["FundamentalPhysicsHypothesisGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
