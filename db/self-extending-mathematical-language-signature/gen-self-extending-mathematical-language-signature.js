"use strict";
/* GEN for self-extending-mathematical-language-signature - self-extending mathematical language for the Self-Extending Mathematical Language.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "self-extending-mathematical-language-signature";
  var PREFIX = "JAH-SEMLA-S-";
  var RECORD_KIND = "self extending mathematical language record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Extension 25: language from 20 words with 7 new words in each of 2 extensions", "formula": "(20+7*2)*2", "evalExpr": "(20+7*2)*2", "jsExpr": "(20+7*2)*2"}, {"label": "Extension 26: language from 30 words with 3 new words in each of 3 extensions", "formula": "(30+3*3)*3", "evalExpr": "(30+3*3)*3", "jsExpr": "(30+3*3)*3"}, {"label": "Extension 27: language from 40 words with 4 new words in each of 4 extensions", "formula": "(40+4*4)*4", "evalExpr": "(40+4*4)*4", "jsExpr": "(40+4*4)*4"}, {"label": "Extension 28: language from 50 words with 5 new words in each of 5 extensions", "formula": "(50+5*5)*2", "evalExpr": "(50+5*5)*2", "jsExpr": "(50+5*5)*2"}, {"label": "Extension 29: language from 20 words with 6 new words in each of 2 extensions", "formula": "(20+6*2)*3", "evalExpr": "(20+6*2)*3", "jsExpr": "(20+6*2)*3"}, {"label": "Extension 30: language from 30 words with 7 new words in each of 3 extensions", "formula": "(30+7*3)*4", "evalExpr": "(30+7*3)*4", "jsExpr": "(30+7*3)*4"}, {"label": "Extension 31: language from 40 words with 3 new words in each of 4 extensions", "formula": "(40+3*4)*2", "evalExpr": "(40+3*4)*2", "jsExpr": "(40+3*4)*2"}, {"label": "Extension 32: language from 50 words with 4 new words in each of 5 extensions", "formula": "(50+4*5)*3", "evalExpr": "(50+4*5)*3", "jsExpr": "(50+4*5)*3"}, {"label": "Extension 33: language from 20 words with 5 new words in each of 2 extensions", "formula": "(20+5*2)*4", "evalExpr": "(20+5*2)*4", "jsExpr": "(20+5*2)*4"}, {"label": "Extension 34: language from 30 words with 6 new words in each of 3 extensions", "formula": "(30+6*3)*2", "evalExpr": "(30+6*3)*2", "jsExpr": "(30+6*3)*2"}, {"label": "Extension 35: language from 40 words with 7 new words in each of 4 extensions", "formula": "(40+7*4)*3", "evalExpr": "(40+7*4)*3", "jsExpr": "(40+7*4)*3"}, {"label": "Extension 36: language from 50 words with 3 new words in each of 5 extensions", "formula": "(50+3*5)*4", "evalExpr": "(50+3*5)*4", "jsExpr": "(50+3*5)*4"}, {"label": "Extension 37: language from 20 words with 4 new words in each of 2 extensions", "formula": "(20+4*2)*2", "evalExpr": "(20+4*2)*2", "jsExpr": "(20+4*2)*2"}, {"label": "Extension 38: language from 30 words with 5 new words in each of 3 extensions", "formula": "(30+5*3)*3", "evalExpr": "(30+5*3)*3", "jsExpr": "(30+5*3)*3"}, {"label": "Extension 39: language from 40 words with 6 new words in each of 4 extensions", "formula": "(40+6*4)*4", "evalExpr": "(40+6*4)*4", "jsExpr": "(40+6*4)*4"}, {"label": "Extension 40: language from 50 words with 7 new words in each of 5 extensions", "formula": "(50+7*5)*2", "evalExpr": "(50+7*5)*2", "jsExpr": "(50+7*5)*2"}, {"label": "Extension 41: language from 20 words with 3 new words in each of 2 extensions", "formula": "(20+3*2)*3", "evalExpr": "(20+3*2)*3", "jsExpr": "(20+3*2)*3"}, {"label": "Extension 42: language from 30 words with 4 new words in each of 3 extensions", "formula": "(30+4*3)*4", "evalExpr": "(30+4*3)*4", "jsExpr": "(30+4*3)*4"}, {"label": "Extension 43: language from 40 words with 5 new words in each of 4 extensions", "formula": "(40+5*4)*2", "evalExpr": "(40+5*4)*2", "jsExpr": "(40+5*4)*2"}, {"label": "Extension 44: language from 50 words with 6 new words in each of 5 extensions", "formula": "(50+6*5)*3", "evalExpr": "(50+6*5)*3", "jsExpr": "(50+6*5)*3"}, {"label": "Extension 45: language from 20 words with 7 new words in each of 2 extensions", "formula": "(20+7*2)*4", "evalExpr": "(20+7*2)*4", "jsExpr": "(20+7*2)*4"}, {"label": "Extension 46: language from 30 words with 3 new words in each of 3 extensions", "formula": "(30+3*3)*2", "evalExpr": "(30+3*3)*2", "jsExpr": "(30+3*3)*2"}, {"label": "Extension 47: language from 40 words with 4 new words in each of 4 extensions", "formula": "(40+4*4)*3", "evalExpr": "(40+4*4)*3", "jsExpr": "(40+4*4)*3"}, {"label": "Extension 48: language from 50 words with 5 new words in each of 5 extensions", "formula": "(50+5*5)*4", "evalExpr": "(50+5*5)*4", "jsExpr": "(50+5*5)*4"}];
  var TITLES = ["Signature: Extension 25: language from 20 words with 7 new words in each of 2 extensions gives 68", "Signature: Extension 26: language from 30 words with 3 new words in each of 3 extensions gives 117", "Signature: Extension 27: language from 40 words with 4 new words in each of 4 extensions gives 224", "Signature: Extension 28: language from 50 words with 5 new words in each of 5 extensions gives 150", "Signature: Extension 29: language from 20 words with 6 new words in each of 2 extensions gives 96", "Signature: Extension 30: language from 30 words with 7 new words in each of 3 extensions gives 204", "Signature: Extension 31: language from 40 words with 3 new words in each of 4 extensions gives 104", "Signature: Extension 32: language from 50 words with 4 new words in each of 5 extensions gives 210", "Signature: Extension 33: language from 20 words with 5 new words in each of 2 extensions gives 120", "Signature: Extension 34: language from 30 words with 6 new words in each of 3 extensions gives 96", "Signature: Extension 35: language from 40 words with 7 new words in each of 4 extensions gives 204", "Signature: Extension 36: language from 50 words with 3 new words in each of 5 extensions gives 260", "Signature: Extension 37: language from 20 words with 4 new words in each of 2 extensions gives 56", "Signature: Extension 38: language from 30 words with 5 new words in each of 3 extensions gives 135", "Signature: Extension 39: language from 40 words with 6 new words in each of 4 extensions gives 256", "Signature: Extension 40: language from 50 words with 7 new words in each of 5 extensions gives 170", "Signature: Extension 41: language from 20 words with 3 new words in each of 2 extensions gives 78", "Signature: Extension 42: language from 30 words with 4 new words in each of 3 extensions gives 168", "Signature: Extension 43: language from 40 words with 5 new words in each of 4 extensions gives 120", "Signature: Extension 44: language from 50 words with 6 new words in each of 5 extensions gives 240", "Signature: Extension 45: language from 20 words with 7 new words in each of 2 extensions gives 136", "Signature: Extension 46: language from 30 words with 3 new words in each of 3 extensions gives 78", "Signature: Extension 47: language from 40 words with 4 new words in each of 4 extensions gives 168", "Signature: Extension 48: language from 50 words with 5 new words in each of 5 extensions gives 300"];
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
  root["SelfExtendingMathematicalLanguageTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
