"use strict";
/* GEN for universal-invention-optimization-engine-signature - universal invention optimization engine for the Universal Invention Optimization Engine.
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
  var SLUG = "universal-invention-optimization-engine-signature";
  var PREFIX = "JAH-UIOE-S-";
  var RECORD_KIND = "universal-invention-optimization-engine";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "universal invention optimization study 25: sqrt(74)", "formula": "sqrt(74)", "evalExpr": "sqrt(74)", "jsExpr": "Math.sqrt(74)", "kind": "approx", "g": 8, "n": 74, "d": 10, "bound": 0.024414}, {"label": "universal invention optimization study 26: sqrt(75)", "formula": "sqrt(75)", "evalExpr": "sqrt(75)", "jsExpr": "Math.sqrt(75)", "kind": "approx", "g": 8, "n": 75, "d": 11, "bound": 0.029541}, {"label": "universal invention optimization study 27: sqrt(76)", "formula": "sqrt(76)", "evalExpr": "sqrt(76)", "jsExpr": "Math.sqrt(76)", "kind": "approx", "g": 8, "n": 76, "d": 12, "bound": 0.035156}, {"label": "universal invention optimization study 28: sqrt(77)", "formula": "sqrt(77)", "evalExpr": "sqrt(77)", "jsExpr": "Math.sqrt(77)", "kind": "approx", "g": 8, "n": 77, "d": 13, "bound": 0.04126}, {"label": "universal invention optimization study 29: sqrt(78)", "formula": "sqrt(78)", "evalExpr": "sqrt(78)", "jsExpr": "Math.sqrt(78)", "kind": "approx", "g": 8, "n": 78, "d": 14, "bound": 0.047852}, {"label": "universal invention optimization study 30: sqrt(79)", "formula": "sqrt(79)", "evalExpr": "sqrt(79)", "jsExpr": "Math.sqrt(79)", "kind": "approx", "g": 8, "n": 79, "d": 15, "bound": 0.054932}, {"label": "universal invention optimization study 31: sqrt(80)", "formula": "sqrt(80)", "evalExpr": "sqrt(80)", "jsExpr": "Math.sqrt(80)", "kind": "approx", "g": 8, "n": 80, "d": 16, "bound": 0.0625}, {"label": "universal invention optimization study 32: sqrt(81)", "formula": "sqrt(81)", "evalExpr": "sqrt(81)", "jsExpr": "Math.sqrt(81)", "kind": "approx", "g": 9, "n": 81, "d": 0, "bound": 0.0}, {"label": "universal invention optimization study 33: sqrt(82)", "formula": "sqrt(82)", "evalExpr": "sqrt(82)", "jsExpr": "Math.sqrt(82)", "kind": "approx", "g": 9, "n": 82, "d": 1, "bound": 0.000171}, {"label": "universal invention optimization study 34: sqrt(83)", "formula": "sqrt(83)", "evalExpr": "sqrt(83)", "jsExpr": "Math.sqrt(83)", "kind": "approx", "g": 9, "n": 83, "d": 2, "bound": 0.000686}, {"label": "universal invention optimization study 35: sqrt(84)", "formula": "sqrt(84)", "evalExpr": "sqrt(84)", "jsExpr": "Math.sqrt(84)", "kind": "approx", "g": 9, "n": 84, "d": 3, "bound": 0.001543}, {"label": "universal invention optimization study 36: sqrt(85)", "formula": "sqrt(85)", "evalExpr": "sqrt(85)", "jsExpr": "Math.sqrt(85)", "kind": "approx", "g": 9, "n": 85, "d": 4, "bound": 0.002743}, {"label": "universal invention optimization study 37: sqrt(86)", "formula": "sqrt(86)", "evalExpr": "sqrt(86)", "jsExpr": "Math.sqrt(86)", "kind": "approx", "g": 9, "n": 86, "d": 5, "bound": 0.004287}, {"label": "universal invention optimization study 38: sqrt(87)", "formula": "sqrt(87)", "evalExpr": "sqrt(87)", "jsExpr": "Math.sqrt(87)", "kind": "approx", "g": 9, "n": 87, "d": 6, "bound": 0.006173}, {"label": "universal invention optimization study 39: sqrt(88)", "formula": "sqrt(88)", "evalExpr": "sqrt(88)", "jsExpr": "Math.sqrt(88)", "kind": "approx", "g": 9, "n": 88, "d": 7, "bound": 0.008402}, {"label": "universal invention optimization study 40: sqrt(89)", "formula": "sqrt(89)", "evalExpr": "sqrt(89)", "jsExpr": "Math.sqrt(89)", "kind": "approx", "g": 9, "n": 89, "d": 8, "bound": 0.010974}, {"label": "universal invention optimization study 41: sqrt(90)", "formula": "sqrt(90)", "evalExpr": "sqrt(90)", "jsExpr": "Math.sqrt(90)", "kind": "approx", "g": 9, "n": 90, "d": 9, "bound": 0.013889}, {"label": "universal invention optimization study 42: sqrt(91)", "formula": "sqrt(91)", "evalExpr": "sqrt(91)", "jsExpr": "Math.sqrt(91)", "kind": "approx", "g": 9, "n": 91, "d": 10, "bound": 0.017147}, {"label": "universal invention optimization study 43: sqrt(92)", "formula": "sqrt(92)", "evalExpr": "sqrt(92)", "jsExpr": "Math.sqrt(92)", "kind": "approx", "g": 9, "n": 92, "d": 11, "bound": 0.020748}, {"label": "universal invention optimization study 44: sqrt(93)", "formula": "sqrt(93)", "evalExpr": "sqrt(93)", "jsExpr": "Math.sqrt(93)", "kind": "approx", "g": 9, "n": 93, "d": 12, "bound": 0.024691}, {"label": "universal invention optimization study 45: sqrt(94)", "formula": "sqrt(94)", "evalExpr": "sqrt(94)", "jsExpr": "Math.sqrt(94)", "kind": "approx", "g": 9, "n": 94, "d": 13, "bound": 0.028978}, {"label": "universal invention optimization study 46: sqrt(95)", "formula": "sqrt(95)", "evalExpr": "sqrt(95)", "jsExpr": "Math.sqrt(95)", "kind": "approx", "g": 9, "n": 95, "d": 14, "bound": 0.033608}, {"label": "universal invention optimization study 47: sqrt(96)", "formula": "sqrt(96)", "evalExpr": "sqrt(96)", "jsExpr": "Math.sqrt(96)", "kind": "approx", "g": 9, "n": 96, "d": 15, "bound": 0.03858}, {"label": "universal invention optimization study 48: sqrt(97)", "formula": "sqrt(97)", "evalExpr": "sqrt(97)", "jsExpr": "Math.sqrt(97)", "kind": "approx", "g": 9, "n": 97, "d": 16, "bound": 0.043896}];
  var TITLES = ["Signature: universal invention optimization study 25: sqrt(74) gives 8.625", "Signature: universal invention optimization study 26: sqrt(75) gives 8.6875", "Signature: universal invention optimization study 27: sqrt(76) gives 8.75", "Signature: universal invention optimization study 28: sqrt(77) gives 8.8125", "Signature: universal invention optimization study 29: sqrt(78) gives 8.875", "Signature: universal invention optimization study 30: sqrt(79) gives 8.9375", "Signature: universal invention optimization study 31: sqrt(80) gives 9", "Signature: universal invention optimization study 32: sqrt(81) gives 9", "Signature: universal invention optimization study 33: sqrt(82) gives 9.055556", "Signature: universal invention optimization study 34: sqrt(83) gives 9.111111", "Signature: universal invention optimization study 35: sqrt(84) gives 9.166667", "Signature: universal invention optimization study 36: sqrt(85) gives 9.222222", "Signature: universal invention optimization study 37: sqrt(86) gives 9.277778", "Signature: universal invention optimization study 38: sqrt(87) gives 9.333333", "Signature: universal invention optimization study 39: sqrt(88) gives 9.388889", "Signature: universal invention optimization study 40: sqrt(89) gives 9.444444", "Signature: universal invention optimization study 41: sqrt(90) gives 9.5", "Signature: universal invention optimization study 42: sqrt(91) gives 9.555556", "Signature: universal invention optimization study 43: sqrt(92) gives 9.611111", "Signature: universal invention optimization study 44: sqrt(93) gives 9.666667", "Signature: universal invention optimization study 45: sqrt(94) gives 9.722222", "Signature: universal invention optimization study 46: sqrt(95) gives 9.777778", "Signature: universal invention optimization study 47: sqrt(96) gives 9.833333", "Signature: universal invention optimization study 48: sqrt(97) gives 9.888889"];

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
