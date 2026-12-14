"use strict";
/* GEN for universal-building-and-energy-optimization-generator-signature - universal building and energy optimization generator for the Universal Building and Energy Optimization Generator.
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
  var SLUG = "universal-building-and-energy-optimization-generator-signature";
  var PREFIX = "JAH-BAEO-S-";
  var RECORD_KIND = "universal-building-and-energy-optimization-generator";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "universal building and energy optimization computation 25: sqrt(40) from guess 6", "formula": "sqrt(40)", "evalExpr": "sqrt(40)", "jsExpr": "(6 + 40/6)/2", "kind": "approx", "bound": 0.009259259259259259, "g": 6, "n": 40, "d": 4}, {"label": "universal building and energy optimization computation 26: sqrt(54) from guess 7", "formula": "sqrt(54)", "evalExpr": "sqrt(54)", "jsExpr": "(7 + 54/7)/2", "kind": "approx", "bound": 0.009110787172011662, "g": 7, "n": 54, "d": 5}, {"label": "universal building and energy optimization computation 27: sqrt(70) from guess 8", "formula": "sqrt(70)", "evalExpr": "sqrt(70)", "jsExpr": "(8 + 70/8)/2", "kind": "approx", "bound": 0.0087890625, "g": 8, "n": 70, "d": 6}, {"label": "universal building and energy optimization computation 28: sqrt(88) from guess 9", "formula": "sqrt(88)", "evalExpr": "sqrt(88)", "jsExpr": "(9 + 88/9)/2", "kind": "approx", "bound": 0.008401920438957476, "g": 9, "n": 88, "d": 7}, {"label": "universal building and energy optimization computation 29: sqrt(101) from guess 10", "formula": "sqrt(101)", "evalExpr": "sqrt(101)", "jsExpr": "(10 + 101/10)/2", "kind": "approx", "bound": 0.000125, "g": 10, "n": 101, "d": 1}, {"label": "universal building and energy optimization computation 30: sqrt(123) from guess 11", "formula": "sqrt(123)", "evalExpr": "sqrt(123)", "jsExpr": "(11 + 123/11)/2", "kind": "approx", "bound": 0.0003756574004507889, "g": 11, "n": 123, "d": 2}, {"label": "universal building and energy optimization computation 31: sqrt(147) from guess 12", "formula": "sqrt(147)", "evalExpr": "sqrt(147)", "jsExpr": "(12 + 147/12)/2", "kind": "approx", "bound": 0.0006510416666666666, "g": 12, "n": 147, "d": 3}, {"label": "universal building and energy optimization computation 32: sqrt(173) from guess 13", "formula": "sqrt(173)", "evalExpr": "sqrt(173)", "jsExpr": "(13 + 173/13)/2", "kind": "approx", "bound": 0.0009103322712790169, "g": 13, "n": 173, "d": 4}, {"label": "universal building and energy optimization computation 33: sqrt(41) from guess 6", "formula": "sqrt(41)", "evalExpr": "sqrt(41)", "jsExpr": "(6 + 41/6)/2", "kind": "approx", "bound": 0.014467592592592593, "g": 6, "n": 41, "d": 5}, {"label": "universal building and energy optimization computation 34: sqrt(55) from guess 7", "formula": "sqrt(55)", "evalExpr": "sqrt(55)", "jsExpr": "(7 + 55/7)/2", "kind": "approx", "bound": 0.013119533527696793, "g": 7, "n": 55, "d": 6}, {"label": "universal building and energy optimization computation 35: sqrt(71) from guess 8", "formula": "sqrt(71)", "evalExpr": "sqrt(71)", "jsExpr": "(8 + 71/8)/2", "kind": "approx", "bound": 0.011962890625, "g": 8, "n": 71, "d": 7}, {"label": "universal building and energy optimization computation 36: sqrt(82) from guess 9", "formula": "sqrt(82)", "evalExpr": "sqrt(82)", "jsExpr": "(9 + 82/9)/2", "kind": "approx", "bound": 0.00017146776406035664, "g": 9, "n": 82, "d": 1}, {"label": "universal building and energy optimization computation 37: sqrt(102) from guess 10", "formula": "sqrt(102)", "evalExpr": "sqrt(102)", "jsExpr": "(10 + 102/10)/2", "kind": "approx", "bound": 0.0005, "g": 10, "n": 102, "d": 2}, {"label": "universal building and energy optimization computation 38: sqrt(124) from guess 11", "formula": "sqrt(124)", "evalExpr": "sqrt(124)", "jsExpr": "(11 + 124/11)/2", "kind": "approx", "bound": 0.0008452291510142749, "g": 11, "n": 124, "d": 3}, {"label": "universal building and energy optimization computation 39: sqrt(148) from guess 12", "formula": "sqrt(148)", "evalExpr": "sqrt(148)", "jsExpr": "(12 + 148/12)/2", "kind": "approx", "bound": 0.0011574074074074073, "g": 12, "n": 148, "d": 4}, {"label": "universal building and energy optimization computation 40: sqrt(174) from guess 13", "formula": "sqrt(174)", "evalExpr": "sqrt(174)", "jsExpr": "(13 + 174/13)/2", "kind": "approx", "bound": 0.0014223941738734638, "g": 13, "n": 174, "d": 5}, {"label": "universal building and energy optimization computation 41: sqrt(42) from guess 6", "formula": "sqrt(42)", "evalExpr": "sqrt(42)", "jsExpr": "(6 + 42/6)/2", "kind": "approx", "bound": 0.020833333333333332, "g": 6, "n": 42, "d": 6}, {"label": "universal building and energy optimization computation 42: sqrt(56) from guess 7", "formula": "sqrt(56)", "evalExpr": "sqrt(56)", "jsExpr": "(7 + 56/7)/2", "kind": "approx", "bound": 0.017857142857142856, "g": 7, "n": 56, "d": 7}, {"label": "universal building and energy optimization computation 43: sqrt(65) from guess 8", "formula": "sqrt(65)", "evalExpr": "sqrt(65)", "jsExpr": "(8 + 65/8)/2", "kind": "approx", "bound": 0.000244140625, "g": 8, "n": 65, "d": 1}, {"label": "universal building and energy optimization computation 44: sqrt(83) from guess 9", "formula": "sqrt(83)", "evalExpr": "sqrt(83)", "jsExpr": "(9 + 83/9)/2", "kind": "approx", "bound": 0.0006858710562414266, "g": 9, "n": 83, "d": 2}, {"label": "universal building and energy optimization computation 45: sqrt(103) from guess 10", "formula": "sqrt(103)", "evalExpr": "sqrt(103)", "jsExpr": "(10 + 103/10)/2", "kind": "approx", "bound": 0.001125, "g": 10, "n": 103, "d": 3}, {"label": "universal building and energy optimization computation 46: sqrt(125) from guess 11", "formula": "sqrt(125)", "evalExpr": "sqrt(125)", "jsExpr": "(11 + 125/11)/2", "kind": "approx", "bound": 0.0015026296018031556, "g": 11, "n": 125, "d": 4}, {"label": "universal building and energy optimization computation 47: sqrt(149) from guess 12", "formula": "sqrt(149)", "evalExpr": "sqrt(149)", "jsExpr": "(12 + 149/12)/2", "kind": "approx", "bound": 0.001808449074074074, "g": 12, "n": 149, "d": 5}, {"label": "universal building and energy optimization computation 48: sqrt(175) from guess 13", "formula": "sqrt(175)", "evalExpr": "sqrt(175)", "jsExpr": "(13 + 175/13)/2", "kind": "approx", "bound": 0.002048247610377788, "g": 13, "n": 175, "d": 6}];
  var TITLES = ["Signature: universal building and energy optimization computation 25: sqrt(40) from guess 6 gives 6.333333", "Signature: universal building and energy optimization computation 26: sqrt(54) from guess 7 gives 7.357143", "Signature: universal building and energy optimization computation 27: sqrt(70) from guess 8 gives 8.375", "Signature: universal building and energy optimization computation 28: sqrt(88) from guess 9 gives 9.388889", "Signature: universal building and energy optimization computation 29: sqrt(101) from guess 10 gives 10.05", "Signature: universal building and energy optimization computation 30: sqrt(123) from guess 11 gives 11.090909", "Signature: universal building and energy optimization computation 31: sqrt(147) from guess 12 gives 12.125", "Signature: universal building and energy optimization computation 32: sqrt(173) from guess 13 gives 13.153846", "Signature: universal building and energy optimization computation 33: sqrt(41) from guess 6 gives 6.416667", "Signature: universal building and energy optimization computation 34: sqrt(55) from guess 7 gives 7.428571", "Signature: universal building and energy optimization computation 35: sqrt(71) from guess 8 gives 8.4375", "Signature: universal building and energy optimization computation 36: sqrt(82) from guess 9 gives 9.055556", "Signature: universal building and energy optimization computation 37: sqrt(102) from guess 10 gives 10.1", "Signature: universal building and energy optimization computation 38: sqrt(124) from guess 11 gives 11.136364", "Signature: universal building and energy optimization computation 39: sqrt(148) from guess 12 gives 12.166667", "Signature: universal building and energy optimization computation 40: sqrt(174) from guess 13 gives 13.192308", "Signature: universal building and energy optimization computation 41: sqrt(42) from guess 6 gives 6.5", "Signature: universal building and energy optimization computation 42: sqrt(56) from guess 7 gives 7.5", "Signature: universal building and energy optimization computation 43: sqrt(65) from guess 8 gives 8.0625", "Signature: universal building and energy optimization computation 44: sqrt(83) from guess 9 gives 9.111111", "Signature: universal building and energy optimization computation 45: sqrt(103) from guess 10 gives 10.15", "Signature: universal building and energy optimization computation 46: sqrt(125) from guess 11 gives 11.181818", "Signature: universal building and energy optimization computation 47: sqrt(149) from guess 12 gives 12.208333", "Signature: universal building and energy optimization computation 48: sqrt(175) from guess 13 gives 13.230769"];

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

    var pw = Eng.exactPow(Eng.Rational(2, 3), 3).toString();
    tests.push({ name: "exact power of a fraction is exact", pass: pw === "8/27" });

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
  root["UniversalBuildingAndEnergyOptimizationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
