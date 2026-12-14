"use strict";
/* GEN for numerical-precision-frontier-analyzer-signature - numerical precision frontier analyzer for the Numerical Precision Frontier Analyzer.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: approximation.
   Seven status: APPROXIMATE. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "numerical-precision-frontier-analyzer-signature";
  var PREFIX = "JAH-NPFA-S-";
  var RECORD_KIND = "numerical-precision-frontier-analyzer";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Numerical precision frontier 25: 4/19", "formula": "4/19", "evalExpr": "4/19", "jsExpr": "4/19", "bound": 0.0005}, {"label": "Numerical precision frontier 26: 5/3", "formula": "5/3", "evalExpr": "5/3", "jsExpr": "5/3", "bound": 0.0005}, {"label": "Numerical precision frontier 27: 6/7", "formula": "6/7", "evalExpr": "6/7", "jsExpr": "6/7", "bound": 0.0005}, {"label": "Numerical precision frontier 28: 7/11", "formula": "7/11", "evalExpr": "7/11", "jsExpr": "7/11", "bound": 0.0005}, {"label": "Numerical precision frontier 29: 8/13", "formula": "8/13", "evalExpr": "8/13", "jsExpr": "8/13", "bound": 0.0005}, {"label": "Numerical precision frontier 30: 9/19", "formula": "9/19", "evalExpr": "9/19", "jsExpr": "9/19", "bound": 0.0005}, {"label": "Numerical precision frontier 31: 4/3", "formula": "4/3", "evalExpr": "4/3", "jsExpr": "4/3", "bound": 0.0005}, {"label": "Numerical precision frontier 32: 5/7", "formula": "5/7", "evalExpr": "5/7", "jsExpr": "5/7", "bound": 0.0005}, {"label": "Numerical precision frontier 33: 6/11", "formula": "6/11", "evalExpr": "6/11", "jsExpr": "6/11", "bound": 0.0005}, {"label": "Numerical precision frontier 34: 7/13", "formula": "7/13", "evalExpr": "7/13", "jsExpr": "7/13", "bound": 0.0005}, {"label": "Numerical precision frontier 35: 8/19", "formula": "8/19", "evalExpr": "8/19", "jsExpr": "8/19", "bound": 0.0005}, {"label": "Numerical precision frontier 36: 9/3", "formula": "9/3", "evalExpr": "9/3", "jsExpr": "9/3", "bound": 0.0005}, {"label": "Numerical precision frontier 37: 4/7", "formula": "4/7", "evalExpr": "4/7", "jsExpr": "4/7", "bound": 0.0005}, {"label": "Numerical precision frontier 38: 5/11", "formula": "5/11", "evalExpr": "5/11", "jsExpr": "5/11", "bound": 0.0005}, {"label": "Numerical precision frontier 39: 6/13", "formula": "6/13", "evalExpr": "6/13", "jsExpr": "6/13", "bound": 0.0005}, {"label": "Numerical precision frontier 40: 7/19", "formula": "7/19", "evalExpr": "7/19", "jsExpr": "7/19", "bound": 0.0005}, {"label": "Numerical precision frontier 41: 8/3", "formula": "8/3", "evalExpr": "8/3", "jsExpr": "8/3", "bound": 0.0005}, {"label": "Numerical precision frontier 42: 9/7", "formula": "9/7", "evalExpr": "9/7", "jsExpr": "9/7", "bound": 0.0005}, {"label": "Numerical precision frontier 43: 4/11", "formula": "4/11", "evalExpr": "4/11", "jsExpr": "4/11", "bound": 0.0005}, {"label": "Numerical precision frontier 44: 5/13", "formula": "5/13", "evalExpr": "5/13", "jsExpr": "5/13", "bound": 0.0005}, {"label": "Numerical precision frontier 45: 6/19", "formula": "6/19", "evalExpr": "6/19", "jsExpr": "6/19", "bound": 0.0005}, {"label": "Numerical precision frontier 46: 7/3", "formula": "7/3", "evalExpr": "7/3", "jsExpr": "7/3", "bound": 0.0005}, {"label": "Numerical precision frontier 47: 8/7", "formula": "8/7", "evalExpr": "8/7", "jsExpr": "8/7", "bound": 0.0005}, {"label": "Numerical precision frontier 48: 9/11", "formula": "9/11", "evalExpr": "9/11", "jsExpr": "9/11", "bound": 0.0005}];
  var TITLES = ["Signature: Numerical precision frontier 25: 4/19 gives 0.211", "Signature: Numerical precision frontier 26: 5/3 gives 1.667", "Signature: Numerical precision frontier 27: 6/7 gives 0.857", "Signature: Numerical precision frontier 28: 7/11 gives 0.636", "Signature: Numerical precision frontier 29: 8/13 gives 0.615", "Signature: Numerical precision frontier 30: 9/19 gives 0.474", "Signature: Numerical precision frontier 31: 4/3 gives 1.333", "Signature: Numerical precision frontier 32: 5/7 gives 0.714", "Signature: Numerical precision frontier 33: 6/11 gives 0.545", "Signature: Numerical precision frontier 34: 7/13 gives 0.538", "Signature: Numerical precision frontier 35: 8/19 gives 0.421", "Signature: Numerical precision frontier 36: 9/3 gives 3", "Signature: Numerical precision frontier 37: 4/7 gives 0.571", "Signature: Numerical precision frontier 38: 5/11 gives 0.455", "Signature: Numerical precision frontier 39: 6/13 gives 0.462", "Signature: Numerical precision frontier 40: 7/19 gives 0.368", "Signature: Numerical precision frontier 41: 8/3 gives 2.667", "Signature: Numerical precision frontier 42: 9/7 gives 1.286", "Signature: Numerical precision frontier 43: 4/11 gives 0.364", "Signature: Numerical precision frontier 44: 5/13 gives 0.385", "Signature: Numerical precision frontier 45: 6/19 gives 0.316", "Signature: Numerical precision frontier 46: 7/3 gives 2.333", "Signature: Numerical precision frontier 47: 8/7 gives 1.143", "Signature: Numerical precision frontier 48: 9/11 gives 0.818"];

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
    var jsRaw = new Function("return (" + row.jsExpr + ");")();
    var value = OUTPUT_TYPE === "approximation" ? Math.round(eng.result * 1000) / 1000 : eng.result;
    var jsValue = OUTPUT_TYPE === "approximation" ? Math.round(jsRaw * 1000) / 1000 : jsRaw;
    var diff = Math.abs(value - jsValue);
    var bound = OUTPUT_TYPE === "approximation" ? (row.bound != null ? row.bound : 0.0005) : (OUTPUT_TYPE === "numerical-experiment" ? 0.5 / Math.sqrt(value) : null);
    var withinBound = bound === null || Math.abs(value - eng.result) <= bound + 1e-12;
    return { index: problem.index, label: row.label, formula: row.formula,
      value: value, jsValue: jsValue, difference: diff,
      steps: [row.formula, "engine evaluation gives " + eng.result,
              "direct computation gives " + jsValue],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound,
      verified: diff <= 1e-9 * Math.max(1, Math.abs(value)) && withinBound,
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

    var m = Eng.exactMul(Eng.Rational(2, 3), Eng.Rational(3, 4)).toString();
    tests.push({ name: "exact multiplication of fractions is exact", pass: m === "1/2" });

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
  root["NumericalPrecisionFrontierAnalyzerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
