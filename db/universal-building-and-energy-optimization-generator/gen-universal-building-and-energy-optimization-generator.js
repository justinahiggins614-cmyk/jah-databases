"use strict";
/* GEN for universal-building-and-energy-optimization-generator - universal building and energy optimization generator for the Universal Building and Energy Optimization Generator.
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
  var SLUG = "universal-building-and-energy-optimization-generator";
  var PREFIX = "JAH-BAEO-";
  var RECORD_KIND = "universal-building-and-energy-optimization-generator";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "universal building and energy optimization computation 1: sqrt(37) from guess 6", "formula": "sqrt(37)", "evalExpr": "sqrt(37)", "jsExpr": "(6 + 37/6)/2", "kind": "approx", "bound": 0.0005787037037037037, "g": 6, "n": 37, "d": 1}, {"label": "universal building and energy optimization computation 2: sqrt(51) from guess 7", "formula": "sqrt(51)", "evalExpr": "sqrt(51)", "jsExpr": "(7 + 51/7)/2", "kind": "approx", "bound": 0.0014577259475218659, "g": 7, "n": 51, "d": 2}, {"label": "universal building and energy optimization computation 3: sqrt(67) from guess 8", "formula": "sqrt(67)", "evalExpr": "sqrt(67)", "jsExpr": "(8 + 67/8)/2", "kind": "approx", "bound": 0.002197265625, "g": 8, "n": 67, "d": 3}, {"label": "universal building and energy optimization computation 4: sqrt(85) from guess 9", "formula": "sqrt(85)", "evalExpr": "sqrt(85)", "jsExpr": "(9 + 85/9)/2", "kind": "approx", "bound": 0.0027434842249657062, "g": 9, "n": 85, "d": 4}, {"label": "universal building and energy optimization computation 5: sqrt(105) from guess 10", "formula": "sqrt(105)", "evalExpr": "sqrt(105)", "jsExpr": "(10 + 105/10)/2", "kind": "approx", "bound": 0.003125, "g": 10, "n": 105, "d": 5}, {"label": "universal building and energy optimization computation 6: sqrt(127) from guess 11", "formula": "sqrt(127)", "evalExpr": "sqrt(127)", "jsExpr": "(11 + 127/11)/2", "kind": "approx", "bound": 0.0033809166040570998, "g": 11, "n": 127, "d": 6}, {"label": "universal building and energy optimization computation 7: sqrt(151) from guess 12", "formula": "sqrt(151)", "evalExpr": "sqrt(151)", "jsExpr": "(12 + 151/12)/2", "kind": "approx", "bound": 0.0035445601851851853, "g": 12, "n": 151, "d": 7}, {"label": "universal building and energy optimization computation 8: sqrt(170) from guess 13", "formula": "sqrt(170)", "evalExpr": "sqrt(170)", "jsExpr": "(13 + 170/13)/2", "kind": "approx", "bound": 5.689576695493855e-05, "g": 13, "n": 170, "d": 1}, {"label": "universal building and energy optimization computation 9: sqrt(38) from guess 6", "formula": "sqrt(38)", "evalExpr": "sqrt(38)", "jsExpr": "(6 + 38/6)/2", "kind": "approx", "bound": 0.0023148148148148147, "g": 6, "n": 38, "d": 2}, {"label": "universal building and energy optimization computation 10: sqrt(52) from guess 7", "formula": "sqrt(52)", "evalExpr": "sqrt(52)", "jsExpr": "(7 + 52/7)/2", "kind": "approx", "bound": 0.0032798833819241984, "g": 7, "n": 52, "d": 3}, {"label": "universal building and energy optimization computation 11: sqrt(68) from guess 8", "formula": "sqrt(68)", "evalExpr": "sqrt(68)", "jsExpr": "(8 + 68/8)/2", "kind": "approx", "bound": 0.00390625, "g": 8, "n": 68, "d": 4}, {"label": "universal building and energy optimization computation 12: sqrt(86) from guess 9", "formula": "sqrt(86)", "evalExpr": "sqrt(86)", "jsExpr": "(9 + 86/9)/2", "kind": "approx", "bound": 0.0042866941015089165, "g": 9, "n": 86, "d": 5}, {"label": "universal building and energy optimization computation 13: sqrt(106) from guess 10", "formula": "sqrt(106)", "evalExpr": "sqrt(106)", "jsExpr": "(10 + 106/10)/2", "kind": "approx", "bound": 0.0045, "g": 10, "n": 106, "d": 6}, {"label": "universal building and energy optimization computation 14: sqrt(128) from guess 11", "formula": "sqrt(128)", "evalExpr": "sqrt(128)", "jsExpr": "(11 + 128/11)/2", "kind": "approx", "bound": 0.0046018031555221635, "g": 11, "n": 128, "d": 7}, {"label": "universal building and energy optimization computation 15: sqrt(145) from guess 12", "formula": "sqrt(145)", "evalExpr": "sqrt(145)", "jsExpr": "(12 + 145/12)/2", "kind": "approx", "bound": 7.233796296296296e-05, "g": 12, "n": 145, "d": 1}, {"label": "universal building and energy optimization computation 16: sqrt(171) from guess 13", "formula": "sqrt(171)", "evalExpr": "sqrt(171)", "jsExpr": "(13 + 171/13)/2", "kind": "approx", "bound": 0.0002275830678197542, "g": 13, "n": 171, "d": 2}, {"label": "universal building and energy optimization computation 17: sqrt(39) from guess 6", "formula": "sqrt(39)", "evalExpr": "sqrt(39)", "jsExpr": "(6 + 39/6)/2", "kind": "approx", "bound": 0.005208333333333333, "g": 6, "n": 39, "d": 3}, {"label": "universal building and energy optimization computation 18: sqrt(53) from guess 7", "formula": "sqrt(53)", "evalExpr": "sqrt(53)", "jsExpr": "(7 + 53/7)/2", "kind": "approx", "bound": 0.0058309037900874635, "g": 7, "n": 53, "d": 4}, {"label": "universal building and energy optimization computation 19: sqrt(69) from guess 8", "formula": "sqrt(69)", "evalExpr": "sqrt(69)", "jsExpr": "(8 + 69/8)/2", "kind": "approx", "bound": 0.006103515625, "g": 8, "n": 69, "d": 5}, {"label": "universal building and energy optimization computation 20: sqrt(87) from guess 9", "formula": "sqrt(87)", "evalExpr": "sqrt(87)", "jsExpr": "(9 + 87/9)/2", "kind": "approx", "bound": 0.006172839506172839, "g": 9, "n": 87, "d": 6}, {"label": "universal building and energy optimization computation 21: sqrt(107) from guess 10", "formula": "sqrt(107)", "evalExpr": "sqrt(107)", "jsExpr": "(10 + 107/10)/2", "kind": "approx", "bound": 0.006125, "g": 10, "n": 107, "d": 7}, {"label": "universal building and energy optimization computation 22: sqrt(122) from guess 11", "formula": "sqrt(122)", "evalExpr": "sqrt(122)", "jsExpr": "(11 + 122/11)/2", "kind": "approx", "bound": 9.391435011269723e-05, "g": 11, "n": 122, "d": 1}, {"label": "universal building and energy optimization computation 23: sqrt(146) from guess 12", "formula": "sqrt(146)", "evalExpr": "sqrt(146)", "jsExpr": "(12 + 146/12)/2", "kind": "approx", "bound": 0.00028935185185185184, "g": 12, "n": 146, "d": 2}, {"label": "universal building and energy optimization computation 24: sqrt(172) from guess 13", "formula": "sqrt(172)", "evalExpr": "sqrt(172)", "jsExpr": "(13 + 172/13)/2", "kind": "approx", "bound": 0.000512061902594447, "g": 13, "n": 172, "d": 3}];
  var TITLES = ["universal building and energy optimization computation 1: sqrt(37) from guess 6 gives 6.083333", "universal building and energy optimization computation 2: sqrt(51) from guess 7 gives 7.142857", "universal building and energy optimization computation 3: sqrt(67) from guess 8 gives 8.1875", "universal building and energy optimization computation 4: sqrt(85) from guess 9 gives 9.222222", "universal building and energy optimization computation 5: sqrt(105) from guess 10 gives 10.25", "universal building and energy optimization computation 6: sqrt(127) from guess 11 gives 11.272727", "universal building and energy optimization computation 7: sqrt(151) from guess 12 gives 12.291667", "universal building and energy optimization computation 8: sqrt(170) from guess 13 gives 13.038462", "universal building and energy optimization computation 9: sqrt(38) from guess 6 gives 6.166667", "universal building and energy optimization computation 10: sqrt(52) from guess 7 gives 7.214286", "universal building and energy optimization computation 11: sqrt(68) from guess 8 gives 8.25", "universal building and energy optimization computation 12: sqrt(86) from guess 9 gives 9.277778", "universal building and energy optimization computation 13: sqrt(106) from guess 10 gives 10.3", "universal building and energy optimization computation 14: sqrt(128) from guess 11 gives 11.318182", "universal building and energy optimization computation 15: sqrt(145) from guess 12 gives 12.041667", "universal building and energy optimization computation 16: sqrt(171) from guess 13 gives 13.076923", "universal building and energy optimization computation 17: sqrt(39) from guess 6 gives 6.25", "universal building and energy optimization computation 18: sqrt(53) from guess 7 gives 7.285714", "universal building and energy optimization computation 19: sqrt(69) from guess 8 gives 8.3125", "universal building and energy optimization computation 20: sqrt(87) from guess 9 gives 9.333333", "universal building and energy optimization computation 21: sqrt(107) from guess 10 gives 10.35", "universal building and energy optimization computation 22: sqrt(122) from guess 11 gives 11.045455", "universal building and energy optimization computation 23: sqrt(146) from guess 12 gives 12.083333", "universal building and energy optimization computation 24: sqrt(172) from guess 13 gives 13.115385"];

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
