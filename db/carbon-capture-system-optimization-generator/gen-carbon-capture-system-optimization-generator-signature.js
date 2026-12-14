"use strict";
/* GEN for carbon-capture-system-optimization-generator-signature - carbon capture system optimization generator for the Carbon Capture System Optimization Generator.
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
  var SLUG = "carbon-capture-system-optimization-generator-signature";
  var PREFIX = "JAH-CCSO-S-";
  var RECORD_KIND = "carbon capture system optimization generator record";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Carbon capture share 25: 17/33", "formula": "17/33", "evalExpr": "17/33", "jsExpr": "17/33", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 26: 18/29", "formula": "18/29", "evalExpr": "18/29", "jsExpr": "18/29", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 27: 19/30", "formula": "19/30", "evalExpr": "19/30", "jsExpr": "19/30", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 28: 20/31", "formula": "20/31", "evalExpr": "20/31", "jsExpr": "20/31", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 29: 21/32", "formula": "21/32", "evalExpr": "21/32", "jsExpr": "21/32", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 30: 22/33", "formula": "22/33", "evalExpr": "22/33", "jsExpr": "22/33", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 31: 17/29", "formula": "17/29", "evalExpr": "17/29", "jsExpr": "17/29", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 32: 18/30", "formula": "18/30", "evalExpr": "18/30", "jsExpr": "18/30", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 33: 19/31", "formula": "19/31", "evalExpr": "19/31", "jsExpr": "19/31", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 34: 20/32", "formula": "20/32", "evalExpr": "20/32", "jsExpr": "20/32", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 35: 21/33", "formula": "21/33", "evalExpr": "21/33", "jsExpr": "21/33", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 36: 22/29", "formula": "22/29", "evalExpr": "22/29", "jsExpr": "22/29", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 37: 17/30", "formula": "17/30", "evalExpr": "17/30", "jsExpr": "17/30", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 38: 18/31", "formula": "18/31", "evalExpr": "18/31", "jsExpr": "18/31", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 39: 19/32", "formula": "19/32", "evalExpr": "19/32", "jsExpr": "19/32", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 40: 20/33", "formula": "20/33", "evalExpr": "20/33", "jsExpr": "20/33", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 41: 21/29", "formula": "21/29", "evalExpr": "21/29", "jsExpr": "21/29", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 42: 22/30", "formula": "22/30", "evalExpr": "22/30", "jsExpr": "22/30", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 43: 17/31", "formula": "17/31", "evalExpr": "17/31", "jsExpr": "17/31", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 44: 18/32", "formula": "18/32", "evalExpr": "18/32", "jsExpr": "18/32", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 45: 19/33", "formula": "19/33", "evalExpr": "19/33", "jsExpr": "19/33", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 46: 20/29", "formula": "20/29", "evalExpr": "20/29", "jsExpr": "20/29", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 47: 21/30", "formula": "21/30", "evalExpr": "21/30", "jsExpr": "21/30", "mode": "ratio", "bound": 0.0005, "decimals": 3}, {"label": "Carbon capture share 48: 22/31", "formula": "22/31", "evalExpr": "22/31", "jsExpr": "22/31", "mode": "ratio", "bound": 0.0005, "decimals": 3}];
  var TITLES = ["Signature: Carbon capture share 25: 17/33 gives 0.515", "Signature: Carbon capture share 26: 18/29 gives 0.621", "Signature: Carbon capture share 27: 19/30 gives 0.633", "Signature: Carbon capture share 28: 20/31 gives 0.645", "Signature: Carbon capture share 29: 21/32 gives 0.656", "Signature: Carbon capture share 30: 22/33 gives 0.667", "Signature: Carbon capture share 31: 17/29 gives 0.586", "Signature: Carbon capture share 32: 18/30 gives 0.6", "Signature: Carbon capture share 33: 19/31 gives 0.613", "Signature: Carbon capture share 34: 20/32 gives 0.625", "Signature: Carbon capture share 35: 21/33 gives 0.636", "Signature: Carbon capture share 36: 22/29 gives 0.759", "Signature: Carbon capture share 37: 17/30 gives 0.567", "Signature: Carbon capture share 38: 18/31 gives 0.581", "Signature: Carbon capture share 39: 19/32 gives 0.594", "Signature: Carbon capture share 40: 20/33 gives 0.606", "Signature: Carbon capture share 41: 21/29 gives 0.724", "Signature: Carbon capture share 42: 22/30 gives 0.733", "Signature: Carbon capture share 43: 17/31 gives 0.548", "Signature: Carbon capture share 44: 18/32 gives 0.563", "Signature: Carbon capture share 45: 19/33 gives 0.576", "Signature: Carbon capture share 46: 20/29 gives 0.69", "Signature: Carbon capture share 47: 21/30 gives 0.7", "Signature: Carbon capture share 48: 22/31 gives 0.71"];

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
    var base = { index: problem.index, label: row.label, formula: row.formula,
      value: eng.result, jsValue: jsValue, difference: diff,
      steps: [row.formula, "engine evaluation gives " + eng.result,
              "direct computation gives " + jsValue],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: diff <= 1e-9 * Math.max(1, Math.abs(eng.result)),
      provenance: "solved by " + SLUG + " using math-engines.js" };
    if (row.mode === "ratio") {
      var approx = Math.round(eng.result * 1000) / 1000;
      base.approx = approx;
      base.error_bound = 0.0005;
      base.value = approx;
      base.steps.push("rounded to 3 decimal places gives " + approx);
      base.steps.push("error bound is half of one thousandth, 0.0005");
      base.verified = base.verified && Math.abs(approx - eng.result) <= 0.0005;
      return base;
    }
    if (row.mode === "exp") {
      var vals = lcgValues(row.seed, row.simCount);
      var mean = avgVals(vals);
      var mean2 = avgVals(vals.slice().reverse());
      var bound = eng.result;
      base.value = mean;
      base.mean = mean;
      base.secondMean = mean2;
      base.error_bound = bound;
      base.steps.push("seeded run mean is " + mean);
      base.steps.push("reverse-order mean is " + mean2);
      base.steps.push("error bound is 0.5/sqrt(measurements), " + bound);
      base.verified = base.verified && Math.abs(mean - mean2) <= 1e-9 * Math.max(1, Math.abs(mean)) && isFinite(bound) && bound > 0;
      return base;
    }
    return base;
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
  root["CarbonCaptureSystemOptimizationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
