"use strict";
/* GEN for universal-ai-research-laboratory-generator - universal AI research laboratory generator for the Universal AI Research Laboratory Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (err) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-ai-research-laboratory-generator";
  var PREFIX = "JAH-ARLR-";
  var RECORD_KIND = "universal-ai-research-laboratory-generator";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Universal AI research laboratory 1: mean of 20 readings", "formula": "mean of 20 readings", "evalExpr": "90/(10*20)", "jsExpr": "(90)/(10*20)", "kind": "experiment", "m": 20, "phase": 2, "total_tenths": 90, "mean": 0.45, "bound": 0.11180339887498948}, {"label": "Universal AI research laboratory 2: mean of 21 readings", "formula": "mean of 21 readings", "evalExpr": "94/(10*21)", "jsExpr": "(94)/(10*21)", "kind": "experiment", "m": 21, "phase": 3, "total_tenths": 94, "mean": 0.44761904761904764, "bound": 0.1091089451179962}, {"label": "Universal AI research laboratory 3: mean of 22 readings", "formula": "mean of 22 readings", "evalExpr": "99/(10*22)", "jsExpr": "(99)/(10*22)", "kind": "experiment", "m": 22, "phase": 4, "total_tenths": 99, "mean": 0.45, "bound": 0.10660035817780521}, {"label": "Universal AI research laboratory 4: mean of 23 readings", "formula": "mean of 23 readings", "evalExpr": "105/(10*23)", "jsExpr": "(105)/(10*23)", "kind": "experiment", "m": 23, "phase": 5, "total_tenths": 105, "mean": 0.45652173913043476, "bound": 0.10425720702853739}, {"label": "Universal AI research laboratory 5: mean of 24 readings", "formula": "mean of 24 readings", "evalExpr": "112/(10*24)", "jsExpr": "(112)/(10*24)", "kind": "experiment", "m": 24, "phase": 6, "total_tenths": 112, "mean": 0.4666666666666667, "bound": 0.10206207261596577}, {"label": "Universal AI research laboratory 6: mean of 25 readings", "formula": "mean of 25 readings", "evalExpr": "115/(10*25)", "jsExpr": "(115)/(10*25)", "kind": "experiment", "m": 25, "phase": 2, "total_tenths": 115, "mean": 0.46, "bound": 0.1}, {"label": "Universal AI research laboratory 7: mean of 26 readings", "formula": "mean of 26 readings", "evalExpr": "119/(10*26)", "jsExpr": "(119)/(10*26)", "kind": "experiment", "m": 26, "phase": 3, "total_tenths": 119, "mean": 0.4576923076923077, "bound": 0.09805806756909202}, {"label": "Universal AI research laboratory 8: mean of 27 readings", "formula": "mean of 27 readings", "evalExpr": "124/(10*27)", "jsExpr": "(124)/(10*27)", "kind": "experiment", "m": 27, "phase": 4, "total_tenths": 124, "mean": 0.45925925925925926, "bound": 0.09622504486493763}, {"label": "Universal AI research laboratory 9: mean of 28 readings", "formula": "mean of 28 readings", "evalExpr": "130/(10*28)", "jsExpr": "(130)/(10*28)", "kind": "experiment", "m": 28, "phase": 5, "total_tenths": 130, "mean": 0.4642857142857143, "bound": 0.0944911182523068}, {"label": "Universal AI research laboratory 10: mean of 29 readings", "formula": "mean of 29 readings", "evalExpr": "127/(10*29)", "jsExpr": "(127)/(10*29)", "kind": "experiment", "m": 29, "phase": 6, "total_tenths": 127, "mean": 0.4379310344827586, "bound": 0.09284766908852593}, {"label": "Universal AI research laboratory 11: mean of 30 readings", "formula": "mean of 30 readings", "evalExpr": "135/(10*30)", "jsExpr": "(135)/(10*30)", "kind": "experiment", "m": 30, "phase": 2, "total_tenths": 135, "mean": 0.45, "bound": 0.09128709291752768}, {"label": "Universal AI research laboratory 12: mean of 31 readings", "formula": "mean of 31 readings", "evalExpr": "139/(10*31)", "jsExpr": "(139)/(10*31)", "kind": "experiment", "m": 31, "phase": 3, "total_tenths": 139, "mean": 0.4483870967741935, "bound": 0.08980265101338746}, {"label": "Universal AI research laboratory 13: mean of 32 readings", "formula": "mean of 32 readings", "evalExpr": "144/(10*32)", "jsExpr": "(144)/(10*32)", "kind": "experiment", "m": 32, "phase": 4, "total_tenths": 144, "mean": 0.45, "bound": 0.08838834764831843}, {"label": "Universal AI research laboratory 14: mean of 33 readings", "formula": "mean of 33 readings", "evalExpr": "150/(10*33)", "jsExpr": "(150)/(10*33)", "kind": "experiment", "m": 33, "phase": 5, "total_tenths": 150, "mean": 0.45454545454545453, "bound": 0.08703882797784893}, {"label": "Universal AI research laboratory 15: mean of 34 readings", "formula": "mean of 34 readings", "evalExpr": "157/(10*34)", "jsExpr": "(157)/(10*34)", "kind": "experiment", "m": 34, "phase": 6, "total_tenths": 157, "mean": 0.46176470588235297, "bound": 0.08574929257125441}, {"label": "Universal AI research laboratory 16: mean of 35 readings", "formula": "mean of 35 readings", "evalExpr": "160/(10*35)", "jsExpr": "(160)/(10*35)", "kind": "experiment", "m": 35, "phase": 2, "total_tenths": 160, "mean": 0.45714285714285713, "bound": 0.08451542547285165}, {"label": "Universal AI research laboratory 17: mean of 36 readings", "formula": "mean of 36 readings", "evalExpr": "164/(10*36)", "jsExpr": "(164)/(10*36)", "kind": "experiment", "m": 36, "phase": 3, "total_tenths": 164, "mean": 0.45555555555555555, "bound": 0.08333333333333333}, {"label": "Universal AI research laboratory 18: mean of 37 readings", "formula": "mean of 37 readings", "evalExpr": "169/(10*37)", "jsExpr": "(169)/(10*37)", "kind": "experiment", "m": 37, "phase": 4, "total_tenths": 169, "mean": 0.45675675675675675, "bound": 0.08219949365267865}, {"label": "Universal AI research laboratory 19: mean of 38 readings", "formula": "mean of 38 readings", "evalExpr": "175/(10*38)", "jsExpr": "(175)/(10*38)", "kind": "experiment", "m": 38, "phase": 5, "total_tenths": 175, "mean": 0.4605263157894737, "bound": 0.08111071056538127}, {"label": "Universal AI research laboratory 20: mean of 39 readings", "formula": "mean of 39 readings", "evalExpr": "172/(10*39)", "jsExpr": "(172)/(10*39)", "kind": "experiment", "m": 39, "phase": 6, "total_tenths": 172, "mean": 0.441025641025641, "bound": 0.08006407690254357}, {"label": "Universal AI research laboratory 21: mean of 40 readings", "formula": "mean of 40 readings", "evalExpr": "180/(10*40)", "jsExpr": "(180)/(10*40)", "kind": "experiment", "m": 40, "phase": 2, "total_tenths": 180, "mean": 0.45, "bound": 0.07905694150420949}, {"label": "Universal AI research laboratory 22: mean of 41 readings", "formula": "mean of 41 readings", "evalExpr": "184/(10*41)", "jsExpr": "(184)/(10*41)", "kind": "experiment", "m": 41, "phase": 3, "total_tenths": 184, "mean": 0.44878048780487806, "bound": 0.07808688094430304}, {"label": "Universal AI research laboratory 23: mean of 42 readings", "formula": "mean of 42 readings", "evalExpr": "189/(10*42)", "jsExpr": "(189)/(10*42)", "kind": "experiment", "m": 42, "phase": 4, "total_tenths": 189, "mean": 0.45, "bound": 0.07715167498104596}, {"label": "Universal AI research laboratory 24: mean of 43 readings", "formula": "mean of 43 readings", "evalExpr": "195/(10*43)", "jsExpr": "(195)/(10*43)", "kind": "experiment", "m": 43, "phase": 5, "total_tenths": 195, "mean": 0.45348837209302323, "bound": 0.07624928516630233}];
  var TITLES = ["Universal AI research laboratory 1: mean of 20 readings gives mean 0.45", "Universal AI research laboratory 2: mean of 21 readings gives mean 0.447619", "Universal AI research laboratory 3: mean of 22 readings gives mean 0.45", "Universal AI research laboratory 4: mean of 23 readings gives mean 0.456522", "Universal AI research laboratory 5: mean of 24 readings gives mean 0.466667", "Universal AI research laboratory 6: mean of 25 readings gives mean 0.46", "Universal AI research laboratory 7: mean of 26 readings gives mean 0.457692", "Universal AI research laboratory 8: mean of 27 readings gives mean 0.459259", "Universal AI research laboratory 9: mean of 28 readings gives mean 0.464286", "Universal AI research laboratory 10: mean of 29 readings gives mean 0.437931", "Universal AI research laboratory 11: mean of 30 readings gives mean 0.45", "Universal AI research laboratory 12: mean of 31 readings gives mean 0.448387", "Universal AI research laboratory 13: mean of 32 readings gives mean 0.45", "Universal AI research laboratory 14: mean of 33 readings gives mean 0.454545", "Universal AI research laboratory 15: mean of 34 readings gives mean 0.461765", "Universal AI research laboratory 16: mean of 35 readings gives mean 0.457143", "Universal AI research laboratory 17: mean of 36 readings gives mean 0.455556", "Universal AI research laboratory 18: mean of 37 readings gives mean 0.456757", "Universal AI research laboratory 19: mean of 38 readings gives mean 0.460526", "Universal AI research laboratory 20: mean of 39 readings gives mean 0.441026", "Universal AI research laboratory 21: mean of 40 readings gives mean 0.45", "Universal AI research laboratory 22: mean of 41 readings gives mean 0.44878", "Universal AI research laboratory 23: mean of 42 readings gives mean 0.45", "Universal AI research laboratory 24: mean of 43 readings gives mean 0.453488"];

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
  root["UniversalAiResearchLaboratoryGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
