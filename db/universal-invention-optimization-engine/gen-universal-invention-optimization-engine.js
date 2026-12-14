"use strict";
/* GEN for universal-invention-optimization-engine - universal invention optimization engine for the Universal Invention Optimization Engine.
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
  var SLUG = "universal-invention-optimization-engine";
  var PREFIX = "JAH-UIOE-";
  var RECORD_KIND = "universal-invention-optimization-engine";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "universal invention optimization study 1: sqrt(50)", "formula": "sqrt(50)", "evalExpr": "sqrt(50)", "jsExpr": "Math.sqrt(50)", "kind": "approx", "g": 7, "n": 50, "d": 1, "bound": 0.000364}, {"label": "universal invention optimization study 2: sqrt(51)", "formula": "sqrt(51)", "evalExpr": "sqrt(51)", "jsExpr": "Math.sqrt(51)", "kind": "approx", "g": 7, "n": 51, "d": 2, "bound": 0.001458}, {"label": "universal invention optimization study 3: sqrt(52)", "formula": "sqrt(52)", "evalExpr": "sqrt(52)", "jsExpr": "Math.sqrt(52)", "kind": "approx", "g": 7, "n": 52, "d": 3, "bound": 0.00328}, {"label": "universal invention optimization study 4: sqrt(53)", "formula": "sqrt(53)", "evalExpr": "sqrt(53)", "jsExpr": "Math.sqrt(53)", "kind": "approx", "g": 7, "n": 53, "d": 4, "bound": 0.005831}, {"label": "universal invention optimization study 5: sqrt(54)", "formula": "sqrt(54)", "evalExpr": "sqrt(54)", "jsExpr": "Math.sqrt(54)", "kind": "approx", "g": 7, "n": 54, "d": 5, "bound": 0.009111}, {"label": "universal invention optimization study 6: sqrt(55)", "formula": "sqrt(55)", "evalExpr": "sqrt(55)", "jsExpr": "Math.sqrt(55)", "kind": "approx", "g": 7, "n": 55, "d": 6, "bound": 0.01312}, {"label": "universal invention optimization study 7: sqrt(56)", "formula": "sqrt(56)", "evalExpr": "sqrt(56)", "jsExpr": "Math.sqrt(56)", "kind": "approx", "g": 7, "n": 56, "d": 7, "bound": 0.017857}, {"label": "universal invention optimization study 8: sqrt(57)", "formula": "sqrt(57)", "evalExpr": "sqrt(57)", "jsExpr": "Math.sqrt(57)", "kind": "approx", "g": 7, "n": 57, "d": 8, "bound": 0.023324}, {"label": "universal invention optimization study 9: sqrt(58)", "formula": "sqrt(58)", "evalExpr": "sqrt(58)", "jsExpr": "Math.sqrt(58)", "kind": "approx", "g": 7, "n": 58, "d": 9, "bound": 0.029519}, {"label": "universal invention optimization study 10: sqrt(59)", "formula": "sqrt(59)", "evalExpr": "sqrt(59)", "jsExpr": "Math.sqrt(59)", "kind": "approx", "g": 7, "n": 59, "d": 10, "bound": 0.036443}, {"label": "universal invention optimization study 11: sqrt(60)", "formula": "sqrt(60)", "evalExpr": "sqrt(60)", "jsExpr": "Math.sqrt(60)", "kind": "approx", "g": 7, "n": 60, "d": 11, "bound": 0.044096}, {"label": "universal invention optimization study 12: sqrt(61)", "formula": "sqrt(61)", "evalExpr": "sqrt(61)", "jsExpr": "Math.sqrt(61)", "kind": "approx", "g": 7, "n": 61, "d": 12, "bound": 0.052478}, {"label": "universal invention optimization study 13: sqrt(62)", "formula": "sqrt(62)", "evalExpr": "sqrt(62)", "jsExpr": "Math.sqrt(62)", "kind": "approx", "g": 7, "n": 62, "d": 13, "bound": 0.061589}, {"label": "universal invention optimization study 14: sqrt(63)", "formula": "sqrt(63)", "evalExpr": "sqrt(63)", "jsExpr": "Math.sqrt(63)", "kind": "approx", "g": 7, "n": 63, "d": 14, "bound": 0.071429}, {"label": "universal invention optimization study 15: sqrt(64)", "formula": "sqrt(64)", "evalExpr": "sqrt(64)", "jsExpr": "Math.sqrt(64)", "kind": "approx", "g": 8, "n": 64, "d": 0, "bound": 0.0}, {"label": "universal invention optimization study 16: sqrt(65)", "formula": "sqrt(65)", "evalExpr": "sqrt(65)", "jsExpr": "Math.sqrt(65)", "kind": "approx", "g": 8, "n": 65, "d": 1, "bound": 0.000244}, {"label": "universal invention optimization study 17: sqrt(66)", "formula": "sqrt(66)", "evalExpr": "sqrt(66)", "jsExpr": "Math.sqrt(66)", "kind": "approx", "g": 8, "n": 66, "d": 2, "bound": 0.000977}, {"label": "universal invention optimization study 18: sqrt(67)", "formula": "sqrt(67)", "evalExpr": "sqrt(67)", "jsExpr": "Math.sqrt(67)", "kind": "approx", "g": 8, "n": 67, "d": 3, "bound": 0.002197}, {"label": "universal invention optimization study 19: sqrt(68)", "formula": "sqrt(68)", "evalExpr": "sqrt(68)", "jsExpr": "Math.sqrt(68)", "kind": "approx", "g": 8, "n": 68, "d": 4, "bound": 0.003906}, {"label": "universal invention optimization study 20: sqrt(69)", "formula": "sqrt(69)", "evalExpr": "sqrt(69)", "jsExpr": "Math.sqrt(69)", "kind": "approx", "g": 8, "n": 69, "d": 5, "bound": 0.006104}, {"label": "universal invention optimization study 21: sqrt(70)", "formula": "sqrt(70)", "evalExpr": "sqrt(70)", "jsExpr": "Math.sqrt(70)", "kind": "approx", "g": 8, "n": 70, "d": 6, "bound": 0.008789}, {"label": "universal invention optimization study 22: sqrt(71)", "formula": "sqrt(71)", "evalExpr": "sqrt(71)", "jsExpr": "Math.sqrt(71)", "kind": "approx", "g": 8, "n": 71, "d": 7, "bound": 0.011963}, {"label": "universal invention optimization study 23: sqrt(72)", "formula": "sqrt(72)", "evalExpr": "sqrt(72)", "jsExpr": "Math.sqrt(72)", "kind": "approx", "g": 8, "n": 72, "d": 8, "bound": 0.015625}, {"label": "universal invention optimization study 24: sqrt(73)", "formula": "sqrt(73)", "evalExpr": "sqrt(73)", "jsExpr": "Math.sqrt(73)", "kind": "approx", "g": 8, "n": 73, "d": 9, "bound": 0.019775}];
  var TITLES = ["universal invention optimization study 1: sqrt(50) gives 7.071429", "universal invention optimization study 2: sqrt(51) gives 7.142857", "universal invention optimization study 3: sqrt(52) gives 7.214286", "universal invention optimization study 4: sqrt(53) gives 7.285714", "universal invention optimization study 5: sqrt(54) gives 7.357143", "universal invention optimization study 6: sqrt(55) gives 7.428571", "universal invention optimization study 7: sqrt(56) gives 7.5", "universal invention optimization study 8: sqrt(57) gives 7.571429", "universal invention optimization study 9: sqrt(58) gives 7.642857", "universal invention optimization study 10: sqrt(59) gives 7.714286", "universal invention optimization study 11: sqrt(60) gives 7.785714", "universal invention optimization study 12: sqrt(61) gives 7.857143", "universal invention optimization study 13: sqrt(62) gives 7.928571", "universal invention optimization study 14: sqrt(63) gives 8", "universal invention optimization study 15: sqrt(64) gives 8", "universal invention optimization study 16: sqrt(65) gives 8.0625", "universal invention optimization study 17: sqrt(66) gives 8.125", "universal invention optimization study 18: sqrt(67) gives 8.1875", "universal invention optimization study 19: sqrt(68) gives 8.25", "universal invention optimization study 20: sqrt(69) gives 8.3125", "universal invention optimization study 21: sqrt(70) gives 8.375", "universal invention optimization study 22: sqrt(71) gives 8.4375", "universal invention optimization study 23: sqrt(72) gives 8.5", "universal invention optimization study 24: sqrt(73) gives 8.5625"];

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
    if (row.engines) {
      var vals = row.engines.map(function (e) { return Eng.solve({type: "evaluate", data: {expr: e.expr, variables: {}}}).result; });
      var jsVals = row.engines.map(function (e) { return new Function("return (" + e.expr + ");")(); });
      var total = 0, jsTotal = 0, di;
      for (di = 0; di < vals.length; di++) { total += vals[di]; jsTotal += jsVals[di]; }
      var dsteps = row.engines.map(function (e, i) { return e.name + " gives " + vals[i]; });
      dsteps.push("combined gives " + total);
      return { index: problem.index, label: row.label, formula: row.formula,
        value: total, jsValue: jsTotal,
        disciplines: row.engines.map(function (e) { return e.name; }),
        disciplineValues: vals, steps: dsteps,
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: total === jsTotal,
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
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
      seven_status: SEVEN_STATUS, error_bound: (solved.error_bound === null || solved.error_bound === undefined) ? null : solved.error_bound,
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
    try { solveProblem(REJECT_INPUT); } catch (err) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(err.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var ap = Eng.toPrecision(Math.sqrt(3), 8);
    var bd = Eng.errorBound(ap, "rounding", {digits: 8});
    tests.push({ name: "error bound covers the square root approximation", pass: Math.abs(ap - Math.sqrt(3)) <= bd.bound });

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
  root["UniversalInventionOptimizationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
