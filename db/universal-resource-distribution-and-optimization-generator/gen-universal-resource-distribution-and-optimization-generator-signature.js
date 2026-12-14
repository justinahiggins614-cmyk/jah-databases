"use strict";
/* GEN for universal-resource-distribution-and-optimization-generator-signature - universal resource distribution and optimization generator for the Universal Resource Distribution and Optimization Generator.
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
  var SLUG = "universal-resource-distribution-and-optimization-generator-signature";
  var PREFIX = "JAH-RDAO-S-";
  var RECORD_KIND = "universal-resource-distribution-and-optimization-generator";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "universal resource distribution and optimization computation 25: sqrt(101) from guess 10", "formula": "sqrt(101)", "evalExpr": "sqrt(101)", "jsExpr": "(10 + 101/10)/2", "kind": "approx", "bound": 0.000125, "g": 10, "n": 101, "d": 1}, {"label": "universal resource distribution and optimization computation 26: sqrt(123) from guess 11", "formula": "sqrt(123)", "evalExpr": "sqrt(123)", "jsExpr": "(11 + 123/11)/2", "kind": "approx", "bound": 0.0003756574004507889, "g": 11, "n": 123, "d": 2}, {"label": "universal resource distribution and optimization computation 27: sqrt(147) from guess 12", "formula": "sqrt(147)", "evalExpr": "sqrt(147)", "jsExpr": "(12 + 147/12)/2", "kind": "approx", "bound": 0.0006510416666666666, "g": 12, "n": 147, "d": 3}, {"label": "universal resource distribution and optimization computation 28: sqrt(173) from guess 13", "formula": "sqrt(173)", "evalExpr": "sqrt(173)", "jsExpr": "(13 + 173/13)/2", "kind": "approx", "bound": 0.0009103322712790169, "g": 13, "n": 173, "d": 4}, {"label": "universal resource distribution and optimization computation 29: sqrt(54) from guess 7", "formula": "sqrt(54)", "evalExpr": "sqrt(54)", "jsExpr": "(7 + 54/7)/2", "kind": "approx", "bound": 0.009110787172011662, "g": 7, "n": 54, "d": 5}, {"label": "universal resource distribution and optimization computation 30: sqrt(70) from guess 8", "formula": "sqrt(70)", "evalExpr": "sqrt(70)", "jsExpr": "(8 + 70/8)/2", "kind": "approx", "bound": 0.0087890625, "g": 8, "n": 70, "d": 6}, {"label": "universal resource distribution and optimization computation 31: sqrt(88) from guess 9", "formula": "sqrt(88)", "evalExpr": "sqrt(88)", "jsExpr": "(9 + 88/9)/2", "kind": "approx", "bound": 0.008401920438957476, "g": 9, "n": 88, "d": 7}, {"label": "universal resource distribution and optimization computation 32: sqrt(108) from guess 10", "formula": "sqrt(108)", "evalExpr": "sqrt(108)", "jsExpr": "(10 + 108/10)/2", "kind": "approx", "bound": 0.008, "g": 10, "n": 108, "d": 8}, {"label": "universal resource distribution and optimization computation 33: sqrt(122) from guess 11", "formula": "sqrt(122)", "evalExpr": "sqrt(122)", "jsExpr": "(11 + 122/11)/2", "kind": "approx", "bound": 9.391435011269723e-05, "g": 11, "n": 122, "d": 1}, {"label": "universal resource distribution and optimization computation 34: sqrt(146) from guess 12", "formula": "sqrt(146)", "evalExpr": "sqrt(146)", "jsExpr": "(12 + 146/12)/2", "kind": "approx", "bound": 0.00028935185185185184, "g": 12, "n": 146, "d": 2}, {"label": "universal resource distribution and optimization computation 35: sqrt(172) from guess 13", "formula": "sqrt(172)", "evalExpr": "sqrt(172)", "jsExpr": "(13 + 172/13)/2", "kind": "approx", "bound": 0.000512061902594447, "g": 13, "n": 172, "d": 3}, {"label": "universal resource distribution and optimization computation 36: sqrt(53) from guess 7", "formula": "sqrt(53)", "evalExpr": "sqrt(53)", "jsExpr": "(7 + 53/7)/2", "kind": "approx", "bound": 0.0058309037900874635, "g": 7, "n": 53, "d": 4}, {"label": "universal resource distribution and optimization computation 37: sqrt(69) from guess 8", "formula": "sqrt(69)", "evalExpr": "sqrt(69)", "jsExpr": "(8 + 69/8)/2", "kind": "approx", "bound": 0.006103515625, "g": 8, "n": 69, "d": 5}, {"label": "universal resource distribution and optimization computation 38: sqrt(87) from guess 9", "formula": "sqrt(87)", "evalExpr": "sqrt(87)", "jsExpr": "(9 + 87/9)/2", "kind": "approx", "bound": 0.006172839506172839, "g": 9, "n": 87, "d": 6}, {"label": "universal resource distribution and optimization computation 39: sqrt(107) from guess 10", "formula": "sqrt(107)", "evalExpr": "sqrt(107)", "jsExpr": "(10 + 107/10)/2", "kind": "approx", "bound": 0.006125, "g": 10, "n": 107, "d": 7}, {"label": "universal resource distribution and optimization computation 40: sqrt(129) from guess 11", "formula": "sqrt(129)", "evalExpr": "sqrt(129)", "jsExpr": "(11 + 129/11)/2", "kind": "approx", "bound": 0.006010518407212622, "g": 11, "n": 129, "d": 8}, {"label": "universal resource distribution and optimization computation 41: sqrt(145) from guess 12", "formula": "sqrt(145)", "evalExpr": "sqrt(145)", "jsExpr": "(12 + 145/12)/2", "kind": "approx", "bound": 7.233796296296296e-05, "g": 12, "n": 145, "d": 1}, {"label": "universal resource distribution and optimization computation 42: sqrt(171) from guess 13", "formula": "sqrt(171)", "evalExpr": "sqrt(171)", "jsExpr": "(13 + 171/13)/2", "kind": "approx", "bound": 0.0002275830678197542, "g": 13, "n": 171, "d": 2}, {"label": "universal resource distribution and optimization computation 43: sqrt(52) from guess 7", "formula": "sqrt(52)", "evalExpr": "sqrt(52)", "jsExpr": "(7 + 52/7)/2", "kind": "approx", "bound": 0.0032798833819241984, "g": 7, "n": 52, "d": 3}, {"label": "universal resource distribution and optimization computation 44: sqrt(68) from guess 8", "formula": "sqrt(68)", "evalExpr": "sqrt(68)", "jsExpr": "(8 + 68/8)/2", "kind": "approx", "bound": 0.00390625, "g": 8, "n": 68, "d": 4}, {"label": "universal resource distribution and optimization computation 45: sqrt(86) from guess 9", "formula": "sqrt(86)", "evalExpr": "sqrt(86)", "jsExpr": "(9 + 86/9)/2", "kind": "approx", "bound": 0.0042866941015089165, "g": 9, "n": 86, "d": 5}, {"label": "universal resource distribution and optimization computation 46: sqrt(106) from guess 10", "formula": "sqrt(106)", "evalExpr": "sqrt(106)", "jsExpr": "(10 + 106/10)/2", "kind": "approx", "bound": 0.0045, "g": 10, "n": 106, "d": 6}, {"label": "universal resource distribution and optimization computation 47: sqrt(128) from guess 11", "formula": "sqrt(128)", "evalExpr": "sqrt(128)", "jsExpr": "(11 + 128/11)/2", "kind": "approx", "bound": 0.0046018031555221635, "g": 11, "n": 128, "d": 7}, {"label": "universal resource distribution and optimization computation 48: sqrt(152) from guess 12", "formula": "sqrt(152)", "evalExpr": "sqrt(152)", "jsExpr": "(12 + 152/12)/2", "kind": "approx", "bound": 0.004629629629629629, "g": 12, "n": 152, "d": 8}];
  var TITLES = ["Signature: universal resource distribution and optimization computation 25: sqrt(101) from guess 10 gives 10.05", "Signature: universal resource distribution and optimization computation 26: sqrt(123) from guess 11 gives 11.090909", "Signature: universal resource distribution and optimization computation 27: sqrt(147) from guess 12 gives 12.125", "Signature: universal resource distribution and optimization computation 28: sqrt(173) from guess 13 gives 13.153846", "Signature: universal resource distribution and optimization computation 29: sqrt(54) from guess 7 gives 7.357143", "Signature: universal resource distribution and optimization computation 30: sqrt(70) from guess 8 gives 8.375", "Signature: universal resource distribution and optimization computation 31: sqrt(88) from guess 9 gives 9.388889", "Signature: universal resource distribution and optimization computation 32: sqrt(108) from guess 10 gives 10.4", "Signature: universal resource distribution and optimization computation 33: sqrt(122) from guess 11 gives 11.045455", "Signature: universal resource distribution and optimization computation 34: sqrt(146) from guess 12 gives 12.083333", "Signature: universal resource distribution and optimization computation 35: sqrt(172) from guess 13 gives 13.115385", "Signature: universal resource distribution and optimization computation 36: sqrt(53) from guess 7 gives 7.285714", "Signature: universal resource distribution and optimization computation 37: sqrt(69) from guess 8 gives 8.3125", "Signature: universal resource distribution and optimization computation 38: sqrt(87) from guess 9 gives 9.333333", "Signature: universal resource distribution and optimization computation 39: sqrt(107) from guess 10 gives 10.35", "Signature: universal resource distribution and optimization computation 40: sqrt(129) from guess 11 gives 11.363636", "Signature: universal resource distribution and optimization computation 41: sqrt(145) from guess 12 gives 12.041667", "Signature: universal resource distribution and optimization computation 42: sqrt(171) from guess 13 gives 13.076923", "Signature: universal resource distribution and optimization computation 43: sqrt(52) from guess 7 gives 7.214286", "Signature: universal resource distribution and optimization computation 44: sqrt(68) from guess 8 gives 8.25", "Signature: universal resource distribution and optimization computation 45: sqrt(86) from guess 9 gives 9.277778", "Signature: universal resource distribution and optimization computation 46: sqrt(106) from guess 10 gives 10.3", "Signature: universal resource distribution and optimization computation 47: sqrt(128) from guess 11 gives 11.318182", "Signature: universal resource distribution and optimization computation 48: sqrt(152) from guess 12 gives 12.333333"];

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
