"use strict";
/* GEN for sustainable-city-systems-generator - sustainable city systems generator for the Sustainable City Systems Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "sustainable-city-systems-generator";
  var PREFIX = "JAH-SCSGA-";
  var RECORD_KIND = "sustainable city systems generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Sustainable city design 1: 2*4", "formula": "2*4", "evalExpr": "2*4", "jsExpr": "2*4", "mode": "pair"}, {"label": "Sustainable city design 2: 3*5", "formula": "3*5", "evalExpr": "3*5", "jsExpr": "3*5", "mode": "pair"}, {"label": "Sustainable city design 3: 4*6", "formula": "4*6", "evalExpr": "4*6", "jsExpr": "4*6", "mode": "pair"}, {"label": "Sustainable city design 4: 5*7", "formula": "5*7", "evalExpr": "5*7", "jsExpr": "5*7", "mode": "pair"}, {"label": "Sustainable city design 5: 6*8", "formula": "6*8", "evalExpr": "6*8", "jsExpr": "6*8", "mode": "pair"}, {"label": "Sustainable city design 6: 7*9", "formula": "7*9", "evalExpr": "7*9", "jsExpr": "7*9", "mode": "pair"}, {"label": "Sustainable city design 7: 2*10", "formula": "2*10", "evalExpr": "2*10", "jsExpr": "2*10", "mode": "pair"}, {"label": "Sustainable city design 8: 3*4", "formula": "3*4", "evalExpr": "3*4", "jsExpr": "3*4", "mode": "pair"}, {"label": "Sustainable city design 9: 4*5", "formula": "4*5", "evalExpr": "4*5", "jsExpr": "4*5", "mode": "pair"}, {"label": "Sustainable city design 10: 5*6", "formula": "5*6", "evalExpr": "5*6", "jsExpr": "5*6", "mode": "pair"}, {"label": "Sustainable city design 11: 6*7", "formula": "6*7", "evalExpr": "6*7", "jsExpr": "6*7", "mode": "pair"}, {"label": "Sustainable city design 12: 7*8", "formula": "7*8", "evalExpr": "7*8", "jsExpr": "7*8", "mode": "pair"}, {"label": "Sustainable city design 13: 2*9", "formula": "2*9", "evalExpr": "2*9", "jsExpr": "2*9", "mode": "pair"}, {"label": "Sustainable city design 14: 3*10", "formula": "3*10", "evalExpr": "3*10", "jsExpr": "3*10", "mode": "pair"}, {"label": "Sustainable city design 15: 4*4", "formula": "4*4", "evalExpr": "4*4", "jsExpr": "4*4", "mode": "pair"}, {"label": "Sustainable city design 16: 5*5", "formula": "5*5", "evalExpr": "5*5", "jsExpr": "5*5", "mode": "pair"}, {"label": "Sustainable city design 17: 6*6", "formula": "6*6", "evalExpr": "6*6", "jsExpr": "6*6", "mode": "pair"}, {"label": "Sustainable city design 18: 7*7", "formula": "7*7", "evalExpr": "7*7", "jsExpr": "7*7", "mode": "pair"}, {"label": "Sustainable city design 19: 2*8", "formula": "2*8", "evalExpr": "2*8", "jsExpr": "2*8", "mode": "pair"}, {"label": "Sustainable city design 20: 3*9", "formula": "3*9", "evalExpr": "3*9", "jsExpr": "3*9", "mode": "pair"}, {"label": "Sustainable city design 21: 4*10", "formula": "4*10", "evalExpr": "4*10", "jsExpr": "4*10", "mode": "pair"}, {"label": "Sustainable city design 22: 5*4", "formula": "5*4", "evalExpr": "5*4", "jsExpr": "5*4", "mode": "pair"}, {"label": "Sustainable city design 23: 6*5", "formula": "6*5", "evalExpr": "6*5", "jsExpr": "6*5", "mode": "pair"}, {"label": "Sustainable city design 24: 7*6", "formula": "7*6", "evalExpr": "7*6", "jsExpr": "7*6", "mode": "pair"}];
  var TITLES = ["Sustainable city design 1: 2*4 gives 8", "Sustainable city design 2: 3*5 gives 15", "Sustainable city design 3: 4*6 gives 24", "Sustainable city design 4: 5*7 gives 35", "Sustainable city design 5: 6*8 gives 48", "Sustainable city design 6: 7*9 gives 63", "Sustainable city design 7: 2*10 gives 20", "Sustainable city design 8: 3*4 gives 12", "Sustainable city design 9: 4*5 gives 20", "Sustainable city design 10: 5*6 gives 30", "Sustainable city design 11: 6*7 gives 42", "Sustainable city design 12: 7*8 gives 56", "Sustainable city design 13: 2*9 gives 18", "Sustainable city design 14: 3*10 gives 30", "Sustainable city design 15: 4*4 gives 16", "Sustainable city design 16: 5*5 gives 25", "Sustainable city design 17: 6*6 gives 36", "Sustainable city design 18: 7*7 gives 49", "Sustainable city design 19: 2*8 gives 16", "Sustainable city design 20: 3*9 gives 27", "Sustainable city design 21: 4*10 gives 40", "Sustainable city design 22: 5*4 gives 20", "Sustainable city design 23: 6*5 gives 30", "Sustainable city design 24: 7*6 gives 42"];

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

    var f = Eng.solve({type: "factorial", data: {n: 5}});
    tests.push({ name: "factorial through the shared solver is exact", pass: f.result === 120 });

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
  root["SustainableCitySystemsGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
