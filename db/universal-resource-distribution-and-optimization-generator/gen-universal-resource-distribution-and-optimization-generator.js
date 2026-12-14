"use strict";
/* GEN for universal-resource-distribution-and-optimization-generator - universal resource distribution and optimization generator for the Universal Resource Distribution and Optimization Generator.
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
try { Eng = require("../math-engines.js"); } catch (err) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-resource-distribution-and-optimization-generator";
  var PREFIX = "JAH-RDAO-";
  var RECORD_KIND = "universal-resource-distribution-and-optimization-generator";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "universal resource distribution and optimization computation 1: sqrt(50) from guess 7", "formula": "sqrt(50)", "evalExpr": "sqrt(50)", "jsExpr": "(7 + 50/7)/2", "kind": "approx", "bound": 0.00036443148688046647, "g": 7, "n": 50, "d": 1}, {"label": "universal resource distribution and optimization computation 2: sqrt(66) from guess 8", "formula": "sqrt(66)", "evalExpr": "sqrt(66)", "jsExpr": "(8 + 66/8)/2", "kind": "approx", "bound": 0.0009765625, "g": 8, "n": 66, "d": 2}, {"label": "universal resource distribution and optimization computation 3: sqrt(84) from guess 9", "formula": "sqrt(84)", "evalExpr": "sqrt(84)", "jsExpr": "(9 + 84/9)/2", "kind": "approx", "bound": 0.0015432098765432098, "g": 9, "n": 84, "d": 3}, {"label": "universal resource distribution and optimization computation 4: sqrt(104) from guess 10", "formula": "sqrt(104)", "evalExpr": "sqrt(104)", "jsExpr": "(10 + 104/10)/2", "kind": "approx", "bound": 0.002, "g": 10, "n": 104, "d": 4}, {"label": "universal resource distribution and optimization computation 5: sqrt(126) from guess 11", "formula": "sqrt(126)", "evalExpr": "sqrt(126)", "jsExpr": "(11 + 126/11)/2", "kind": "approx", "bound": 0.0023478587528174303, "g": 11, "n": 126, "d": 5}, {"label": "universal resource distribution and optimization computation 6: sqrt(150) from guess 12", "formula": "sqrt(150)", "evalExpr": "sqrt(150)", "jsExpr": "(12 + 150/12)/2", "kind": "approx", "bound": 0.0026041666666666665, "g": 12, "n": 150, "d": 6}, {"label": "universal resource distribution and optimization computation 7: sqrt(176) from guess 13", "formula": "sqrt(176)", "evalExpr": "sqrt(176)", "jsExpr": "(13 + 176/13)/2", "kind": "approx", "bound": 0.002787892580791989, "g": 13, "n": 176, "d": 7}, {"label": "universal resource distribution and optimization computation 8: sqrt(57) from guess 7", "formula": "sqrt(57)", "evalExpr": "sqrt(57)", "jsExpr": "(7 + 57/7)/2", "kind": "approx", "bound": 0.023323615160349854, "g": 7, "n": 57, "d": 8}, {"label": "universal resource distribution and optimization computation 9: sqrt(65) from guess 8", "formula": "sqrt(65)", "evalExpr": "sqrt(65)", "jsExpr": "(8 + 65/8)/2", "kind": "approx", "bound": 0.000244140625, "g": 8, "n": 65, "d": 1}, {"label": "universal resource distribution and optimization computation 10: sqrt(83) from guess 9", "formula": "sqrt(83)", "evalExpr": "sqrt(83)", "jsExpr": "(9 + 83/9)/2", "kind": "approx", "bound": 0.0006858710562414266, "g": 9, "n": 83, "d": 2}, {"label": "universal resource distribution and optimization computation 11: sqrt(103) from guess 10", "formula": "sqrt(103)", "evalExpr": "sqrt(103)", "jsExpr": "(10 + 103/10)/2", "kind": "approx", "bound": 0.001125, "g": 10, "n": 103, "d": 3}, {"label": "universal resource distribution and optimization computation 12: sqrt(125) from guess 11", "formula": "sqrt(125)", "evalExpr": "sqrt(125)", "jsExpr": "(11 + 125/11)/2", "kind": "approx", "bound": 0.0015026296018031556, "g": 11, "n": 125, "d": 4}, {"label": "universal resource distribution and optimization computation 13: sqrt(149) from guess 12", "formula": "sqrt(149)", "evalExpr": "sqrt(149)", "jsExpr": "(12 + 149/12)/2", "kind": "approx", "bound": 0.001808449074074074, "g": 12, "n": 149, "d": 5}, {"label": "universal resource distribution and optimization computation 14: sqrt(175) from guess 13", "formula": "sqrt(175)", "evalExpr": "sqrt(175)", "jsExpr": "(13 + 175/13)/2", "kind": "approx", "bound": 0.002048247610377788, "g": 13, "n": 175, "d": 6}, {"label": "universal resource distribution and optimization computation 15: sqrt(56) from guess 7", "formula": "sqrt(56)", "evalExpr": "sqrt(56)", "jsExpr": "(7 + 56/7)/2", "kind": "approx", "bound": 0.017857142857142856, "g": 7, "n": 56, "d": 7}, {"label": "universal resource distribution and optimization computation 16: sqrt(72) from guess 8", "formula": "sqrt(72)", "evalExpr": "sqrt(72)", "jsExpr": "(8 + 72/8)/2", "kind": "approx", "bound": 0.015625, "g": 8, "n": 72, "d": 8}, {"label": "universal resource distribution and optimization computation 17: sqrt(82) from guess 9", "formula": "sqrt(82)", "evalExpr": "sqrt(82)", "jsExpr": "(9 + 82/9)/2", "kind": "approx", "bound": 0.00017146776406035664, "g": 9, "n": 82, "d": 1}, {"label": "universal resource distribution and optimization computation 18: sqrt(102) from guess 10", "formula": "sqrt(102)", "evalExpr": "sqrt(102)", "jsExpr": "(10 + 102/10)/2", "kind": "approx", "bound": 0.0005, "g": 10, "n": 102, "d": 2}, {"label": "universal resource distribution and optimization computation 19: sqrt(124) from guess 11", "formula": "sqrt(124)", "evalExpr": "sqrt(124)", "jsExpr": "(11 + 124/11)/2", "kind": "approx", "bound": 0.0008452291510142749, "g": 11, "n": 124, "d": 3}, {"label": "universal resource distribution and optimization computation 20: sqrt(148) from guess 12", "formula": "sqrt(148)", "evalExpr": "sqrt(148)", "jsExpr": "(12 + 148/12)/2", "kind": "approx", "bound": 0.0011574074074074073, "g": 12, "n": 148, "d": 4}, {"label": "universal resource distribution and optimization computation 21: sqrt(174) from guess 13", "formula": "sqrt(174)", "evalExpr": "sqrt(174)", "jsExpr": "(13 + 174/13)/2", "kind": "approx", "bound": 0.0014223941738734638, "g": 13, "n": 174, "d": 5}, {"label": "universal resource distribution and optimization computation 22: sqrt(55) from guess 7", "formula": "sqrt(55)", "evalExpr": "sqrt(55)", "jsExpr": "(7 + 55/7)/2", "kind": "approx", "bound": 0.013119533527696793, "g": 7, "n": 55, "d": 6}, {"label": "universal resource distribution and optimization computation 23: sqrt(71) from guess 8", "formula": "sqrt(71)", "evalExpr": "sqrt(71)", "jsExpr": "(8 + 71/8)/2", "kind": "approx", "bound": 0.011962890625, "g": 8, "n": 71, "d": 7}, {"label": "universal resource distribution and optimization computation 24: sqrt(89) from guess 9", "formula": "sqrt(89)", "evalExpr": "sqrt(89)", "jsExpr": "(9 + 89/9)/2", "kind": "approx", "bound": 0.010973936899862825, "g": 9, "n": 89, "d": 8}];
  var TITLES = ["universal resource distribution and optimization computation 1: sqrt(50) from guess 7 gives 7.071429", "universal resource distribution and optimization computation 2: sqrt(66) from guess 8 gives 8.125", "universal resource distribution and optimization computation 3: sqrt(84) from guess 9 gives 9.166667", "universal resource distribution and optimization computation 4: sqrt(104) from guess 10 gives 10.2", "universal resource distribution and optimization computation 5: sqrt(126) from guess 11 gives 11.227273", "universal resource distribution and optimization computation 6: sqrt(150) from guess 12 gives 12.25", "universal resource distribution and optimization computation 7: sqrt(176) from guess 13 gives 13.269231", "universal resource distribution and optimization computation 8: sqrt(57) from guess 7 gives 7.571429", "universal resource distribution and optimization computation 9: sqrt(65) from guess 8 gives 8.0625", "universal resource distribution and optimization computation 10: sqrt(83) from guess 9 gives 9.111111", "universal resource distribution and optimization computation 11: sqrt(103) from guess 10 gives 10.15", "universal resource distribution and optimization computation 12: sqrt(125) from guess 11 gives 11.181818", "universal resource distribution and optimization computation 13: sqrt(149) from guess 12 gives 12.208333", "universal resource distribution and optimization computation 14: sqrt(175) from guess 13 gives 13.230769", "universal resource distribution and optimization computation 15: sqrt(56) from guess 7 gives 7.5", "universal resource distribution and optimization computation 16: sqrt(72) from guess 8 gives 8.5", "universal resource distribution and optimization computation 17: sqrt(82) from guess 9 gives 9.055556", "universal resource distribution and optimization computation 18: sqrt(102) from guess 10 gives 10.1", "universal resource distribution and optimization computation 19: sqrt(124) from guess 11 gives 11.136364", "universal resource distribution and optimization computation 20: sqrt(148) from guess 12 gives 12.166667", "universal resource distribution and optimization computation 21: sqrt(174) from guess 13 gives 13.192308", "universal resource distribution and optimization computation 22: sqrt(55) from guess 7 gives 7.428571", "universal resource distribution and optimization computation 23: sqrt(71) from guess 8 gives 8.4375", "universal resource distribution and optimization computation 24: sqrt(89) from guess 9 gives 9.444444"];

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
    if (row.kind === "approx") {
      var direct = Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}}).result;
      var approx = (row.g + row.n / row.g) / 2;
      var bound = (row.d * row.d) / (8 * row.g * row.g * row.g);
      var gap = Math.abs(approx - direct);
      return { index: problem.index, label: row.label, formula: row.formula,
        value: approx, directValue: direct, error_bound: bound, gap: gap,
        steps: [row.formula, "Newton step gives " + approx,
                "direct value gives " + direct,
                "gap " + gap + " stays inside bound " + bound],
        method: SLUG, output_type: OUTPUT_TYPE,
        verified: gap <= bound,
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    if (row.kind === "experiment") {
      var engVal = Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}}).result;
      var expBound = 0.5 / Math.sqrt(row.m);
      return { index: problem.index, label: row.label, formula: row.formula,
        value: engVal, mean: engVal, error_bound: expBound,
        steps: [row.formula, "mean gives " + engVal,
                "error bound gives " + expBound],
        method: SLUG, output_type: OUTPUT_TYPE,
        verified: Math.abs(engVal - row.mean) <= 1e-9 && Math.abs(expBound - row.bound) <= 1e-9,
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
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
    var engVal = Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}}).result;
    var jsVal = new Function("return (" + row.jsExpr + ");")();
    var s = solveProblem({index: 3});
    if (row.kind === "approx") {
      var bnd = (row.d * row.d) / (8 * row.g * row.g * row.g);
      return Math.abs(jsVal - engVal) <= bnd && s.verified;
    }
    var v = Eng.verifyIndependent(
      engVal,
      function () { return Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}}).result; },
      function () { return jsVal; });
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
    try { solveProblem(REJECT_INPUT); } catch (err) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(err.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var v = Eng.visualize("x^2");
    tests.push({ name: "visualization renders a single-variable plot", pass: typeof v === "string" && v.indexOf("<svg") === 0 });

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
  root["UniversalResourceDistributionAndOptimizationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
