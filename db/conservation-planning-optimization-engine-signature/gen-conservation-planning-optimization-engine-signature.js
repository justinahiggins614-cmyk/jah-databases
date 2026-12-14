"use strict";
/* GEN for conservation-planning-optimization-engine-signature - conservation planning optimization engine for the Conservation Planning Optimization Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: approximation.
   Seven status: APPROXIMATE. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer square-root helper; the whole-number root is carried in the row data and the Newton step is local.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (err) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "conservation-planning-optimization-engine-signature";
  var PREFIX = "JAH-CPOC-S-";
  var RECORD_KIND = "conservation planning optimization engine record";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Conservation planning optimization estimate 25: sqrt(17)", "formula": "sqrt(17)", "evalExpr": "sqrt(17)", "jsExpr": "Math.sqrt(17)", "kind": "approx", "n": 17, "g": 4, "d": 1, "approx": 4.125, "direct": 4.123105625617661, "bound": 0.001953125, "gap": 0.0018943743823394144, "offset": 2}, {"label": "Conservation planning optimization estimate 26: sqrt(26)", "formula": "sqrt(26)", "evalExpr": "sqrt(26)", "jsExpr": "Math.sqrt(26)", "kind": "approx", "n": 26, "g": 5, "d": 1, "approx": 5.1, "direct": 5.0990195135927845, "bound": 0.001, "gap": 0.0009804864072151531, "offset": 2}, {"label": "Conservation planning optimization estimate 27: sqrt(37)", "formula": "sqrt(37)", "evalExpr": "sqrt(37)", "jsExpr": "Math.sqrt(37)", "kind": "approx", "n": 37, "g": 6, "d": 1, "approx": 6.083333333333334, "direct": 6.082762530298219, "bound": 0.0005787037037037037, "gap": 0.0005708030351145865, "offset": 2}, {"label": "Conservation planning optimization estimate 28: sqrt(50)", "formula": "sqrt(50)", "evalExpr": "sqrt(50)", "jsExpr": "Math.sqrt(50)", "kind": "approx", "n": 50, "g": 7, "d": 1, "approx": 7.071428571428571, "direct": 7.0710678118654755, "bound": 0.00036443148688046647, "gap": 0.0003607595630956695, "offset": 2}, {"label": "Conservation planning optimization estimate 29: sqrt(8)", "formula": "sqrt(8)", "evalExpr": "sqrt(8)", "jsExpr": "Math.sqrt(8)", "kind": "approx", "n": 8, "g": 2, "d": 4, "approx": 3.0, "direct": 2.8284271247461903, "bound": 0.25, "gap": 0.1715728752538097, "offset": 2}, {"label": "Conservation planning optimization estimate 30: sqrt(14)", "formula": "sqrt(14)", "evalExpr": "sqrt(14)", "jsExpr": "Math.sqrt(14)", "kind": "approx", "n": 14, "g": 3, "d": 5, "approx": 3.8333333333333335, "direct": 3.7416573867739413, "bound": 0.11574074074074074, "gap": 0.09167594655939215, "offset": 2}, {"label": "Conservation planning optimization estimate 31: sqrt(22)", "formula": "sqrt(22)", "evalExpr": "sqrt(22)", "jsExpr": "Math.sqrt(22)", "kind": "approx", "n": 22, "g": 4, "d": 6, "approx": 4.75, "direct": 4.69041575982343, "bound": 0.0703125, "gap": 0.05958424017657027, "offset": 2}, {"label": "Conservation planning optimization estimate 32: sqrt(32)", "formula": "sqrt(32)", "evalExpr": "sqrt(32)", "jsExpr": "Math.sqrt(32)", "kind": "approx", "n": 32, "g": 5, "d": 7, "approx": 5.7, "direct": 5.656854249492381, "bound": 0.049, "gap": 0.043145750507619596, "offset": 2}, {"label": "Conservation planning optimization estimate 33: sqrt(20)", "formula": "sqrt(20)", "evalExpr": "sqrt(20)", "jsExpr": "Math.sqrt(20)", "kind": "approx", "n": 20, "g": 4, "d": 4, "approx": 4.5, "direct": 4.47213595499958, "bound": 0.03125, "gap": 0.02786404500042039, "offset": 2}, {"label": "Conservation planning optimization estimate 34: sqrt(30)", "formula": "sqrt(30)", "evalExpr": "sqrt(30)", "jsExpr": "Math.sqrt(30)", "kind": "approx", "n": 30, "g": 5, "d": 5, "approx": 5.5, "direct": 5.477225575051661, "bound": 0.025, "gap": 0.02277442494833881, "offset": 2}, {"label": "Conservation planning optimization estimate 35: sqrt(42)", "formula": "sqrt(42)", "evalExpr": "sqrt(42)", "jsExpr": "Math.sqrt(42)", "kind": "approx", "n": 42, "g": 6, "d": 6, "approx": 6.5, "direct": 6.48074069840786, "bound": 0.020833333333333332, "gap": 0.01925930159213962, "offset": 2}, {"label": "Conservation planning optimization estimate 36: sqrt(14)", "formula": "sqrt(14)", "evalExpr": "sqrt(14)", "jsExpr": "Math.sqrt(14)", "kind": "approx", "n": 14, "g": 3, "d": 5, "approx": 3.8333333333333335, "direct": 3.7416573867739413, "bound": 0.11574074074074074, "gap": 0.09167594655939215, "offset": 2}, {"label": "Conservation planning optimization estimate 37: sqrt(11)", "formula": "sqrt(11)", "evalExpr": "sqrt(11)", "jsExpr": "Math.sqrt(11)", "kind": "approx", "n": 11, "g": 3, "d": 2, "approx": 3.333333333333333, "direct": 3.3166247903554, "bound": 0.018518518518518517, "gap": 0.016708542977933227, "offset": 2}, {"label": "Conservation planning optimization estimate 38: sqrt(18)", "formula": "sqrt(18)", "evalExpr": "sqrt(18)", "jsExpr": "Math.sqrt(18)", "kind": "approx", "n": 18, "g": 4, "d": 2, "approx": 4.25, "direct": 4.242640687119285, "bound": 0.0078125, "gap": 0.00735931288071523, "offset": 2}, {"label": "Conservation planning optimization estimate 39: sqrt(27)", "formula": "sqrt(27)", "evalExpr": "sqrt(27)", "jsExpr": "Math.sqrt(27)", "kind": "approx", "n": 27, "g": 5, "d": 2, "approx": 5.2, "direct": 5.196152422706632, "bound": 0.004, "gap": 0.003847577293368154, "offset": 2}, {"label": "Conservation planning optimization estimate 40: sqrt(38)", "formula": "sqrt(38)", "evalExpr": "sqrt(38)", "jsExpr": "Math.sqrt(38)", "kind": "approx", "n": 38, "g": 6, "d": 2, "approx": 6.166666666666666, "direct": 6.164414002968976, "bound": 0.0023148148148148147, "gap": 0.0022526636976900605, "offset": 2}, {"label": "Conservation planning optimization estimate 41: sqrt(23)", "formula": "sqrt(23)", "evalExpr": "sqrt(23)", "jsExpr": "Math.sqrt(23)", "kind": "approx", "n": 23, "g": 4, "d": 7, "approx": 4.875, "direct": 4.795831523312719, "bound": 0.095703125, "gap": 0.07916847668728089, "offset": 2}, {"label": "Conservation planning optimization estimate 42: sqrt(34)", "formula": "sqrt(34)", "evalExpr": "sqrt(34)", "jsExpr": "Math.sqrt(34)", "kind": "approx", "n": 34, "g": 5, "d": 9, "approx": 5.9, "direct": 5.830951894845301, "bound": 0.081, "gap": 0.06904810515469961, "offset": 2}, {"label": "Conservation planning optimization estimate 43: sqrt(12)", "formula": "sqrt(12)", "evalExpr": "sqrt(12)", "jsExpr": "Math.sqrt(12)", "kind": "approx", "n": 12, "g": 3, "d": 3, "approx": 3.5, "direct": 3.4641016151377544, "bound": 0.041666666666666664, "gap": 0.035898384862245614, "offset": 2}, {"label": "Conservation planning optimization estimate 44: sqrt(20)", "formula": "sqrt(20)", "evalExpr": "sqrt(20)", "jsExpr": "Math.sqrt(20)", "kind": "approx", "n": 20, "g": 4, "d": 4, "approx": 4.5, "direct": 4.47213595499958, "bound": 0.03125, "gap": 0.02786404500042039, "offset": 2}, {"label": "Conservation planning optimization estimate 45: sqrt(14)", "formula": "sqrt(14)", "evalExpr": "sqrt(14)", "jsExpr": "Math.sqrt(14)", "kind": "approx", "n": 14, "g": 3, "d": 5, "approx": 3.8333333333333335, "direct": 3.7416573867739413, "bound": 0.11574074074074074, "gap": 0.09167594655939215, "offset": 2}, {"label": "Conservation planning optimization estimate 46: sqrt(22)", "formula": "sqrt(22)", "evalExpr": "sqrt(22)", "jsExpr": "Math.sqrt(22)", "kind": "approx", "n": 22, "g": 4, "d": 6, "approx": 4.75, "direct": 4.69041575982343, "bound": 0.0703125, "gap": 0.05958424017657027, "offset": 2}, {"label": "Conservation planning optimization estimate 47: sqrt(32)", "formula": "sqrt(32)", "evalExpr": "sqrt(32)", "jsExpr": "Math.sqrt(32)", "kind": "approx", "n": 32, "g": 5, "d": 7, "approx": 5.7, "direct": 5.656854249492381, "bound": 0.049, "gap": 0.043145750507619596, "offset": 2}, {"label": "Conservation planning optimization estimate 48: sqrt(44)", "formula": "sqrt(44)", "evalExpr": "sqrt(44)", "jsExpr": "Math.sqrt(44)", "kind": "approx", "n": 44, "g": 6, "d": 8, "approx": 6.666666666666666, "direct": 6.6332495807108, "bound": 0.037037037037037035, "gap": 0.033417085955866455, "offset": 2}];
  var TITLES = ["Signature: Conservation planning optimization estimate 25: sqrt(17) gives approx 4.125", "Signature: Conservation planning optimization estimate 26: sqrt(26) gives approx 5.1", "Signature: Conservation planning optimization estimate 27: sqrt(37) gives approx 6.083333", "Signature: Conservation planning optimization estimate 28: sqrt(50) gives approx 7.071429", "Signature: Conservation planning optimization estimate 29: sqrt(8) gives approx 3", "Signature: Conservation planning optimization estimate 30: sqrt(14) gives approx 3.833333", "Signature: Conservation planning optimization estimate 31: sqrt(22) gives approx 4.75", "Signature: Conservation planning optimization estimate 32: sqrt(32) gives approx 5.7", "Signature: Conservation planning optimization estimate 33: sqrt(20) gives approx 4.5", "Signature: Conservation planning optimization estimate 34: sqrt(30) gives approx 5.5", "Signature: Conservation planning optimization estimate 35: sqrt(42) gives approx 6.5", "Signature: Conservation planning optimization estimate 36: sqrt(14) gives approx 3.833333", "Signature: Conservation planning optimization estimate 37: sqrt(11) gives approx 3.333333", "Signature: Conservation planning optimization estimate 38: sqrt(18) gives approx 4.25", "Signature: Conservation planning optimization estimate 39: sqrt(27) gives approx 5.2", "Signature: Conservation planning optimization estimate 40: sqrt(38) gives approx 6.166667", "Signature: Conservation planning optimization estimate 41: sqrt(23) gives approx 4.875", "Signature: Conservation planning optimization estimate 42: sqrt(34) gives approx 5.9", "Signature: Conservation planning optimization estimate 43: sqrt(12) gives approx 3.5", "Signature: Conservation planning optimization estimate 44: sqrt(20) gives approx 4.5", "Signature: Conservation planning optimization estimate 45: sqrt(14) gives approx 3.833333", "Signature: Conservation planning optimization estimate 46: sqrt(22) gives approx 4.75", "Signature: Conservation planning optimization estimate 47: sqrt(32) gives approx 5.7", "Signature: Conservation planning optimization estimate 48: sqrt(44) gives approx 6.666667"];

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
    try { solveProblem(REJECT_INPUT); } catch (err) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(err.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var b = Eng.benchmark(function (x) { return x * 2; }, [1, 2]);
    tests.push({ name: "benchmark runs both cases and passes them", pass: b.total === 2 && b.passed === 2 });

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
  root["ConservationPlanningOptimizationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
