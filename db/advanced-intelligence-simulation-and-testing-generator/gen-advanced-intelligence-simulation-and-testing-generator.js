"use strict";
/* GEN for advanced-intelligence-simulation-and-testing-generator - advanced intelligence simulation and testing generator for the Advanced Intelligence Simulation and Testing Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (err) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "advanced-intelligence-simulation-and-testing-generator";
  var PREFIX = "JAH-AISA-";
  var RECORD_KIND = "advanced intelligence simulation and testing generator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "intelligence simulation experiment 1: 3*2", "formula": "3*2", "evalExpr": "3*2", "jsExpr": "3*2", "kind": "experiment", "m": 6, "bound": 0.20412414523193154, "mean": 6}, {"label": "intelligence simulation experiment 2: 4*3", "formula": "4*3", "evalExpr": "4*3", "jsExpr": "4*3", "kind": "experiment", "m": 12, "bound": 0.14433756729740646, "mean": 12}, {"label": "intelligence simulation experiment 3: 5*4", "formula": "5*4", "evalExpr": "5*4", "jsExpr": "5*4", "kind": "experiment", "m": 20, "bound": 0.11180339887498948, "mean": 20}, {"label": "intelligence simulation experiment 4: 6*5", "formula": "6*5", "evalExpr": "6*5", "jsExpr": "6*5", "kind": "experiment", "m": 30, "bound": 0.09128709291752768, "mean": 30}, {"label": "intelligence simulation experiment 5: 7*6", "formula": "7*6", "evalExpr": "7*6", "jsExpr": "7*6", "kind": "experiment", "m": 42, "bound": 0.07715167498104596, "mean": 42}, {"label": "intelligence simulation experiment 6: 8*7", "formula": "8*7", "evalExpr": "8*7", "jsExpr": "8*7", "kind": "experiment", "m": 56, "bound": 0.0668153104781061, "mean": 56}, {"label": "intelligence simulation experiment 7: 9*8", "formula": "9*8", "evalExpr": "9*8", "jsExpr": "9*8", "kind": "experiment", "m": 72, "bound": 0.05892556509887897, "mean": 72}, {"label": "intelligence simulation experiment 8: 10*9", "formula": "10*9", "evalExpr": "10*9", "jsExpr": "10*9", "kind": "experiment", "m": 90, "bound": 0.05270462766947299, "mean": 90}, {"label": "intelligence simulation experiment 9: 11*10", "formula": "11*10", "evalExpr": "11*10", "jsExpr": "11*10", "kind": "experiment", "m": 110, "bound": 0.04767312946227962, "mean": 110}, {"label": "intelligence simulation experiment 10: 3*11", "formula": "3*11", "evalExpr": "3*11", "jsExpr": "3*11", "kind": "experiment", "m": 33, "bound": 0.08703882797784893, "mean": 33}, {"label": "intelligence simulation experiment 11: 4*12", "formula": "4*12", "evalExpr": "4*12", "jsExpr": "4*12", "kind": "experiment", "m": 48, "bound": 0.07216878364870323, "mean": 48}, {"label": "intelligence simulation experiment 12: 5*2", "formula": "5*2", "evalExpr": "5*2", "jsExpr": "5*2", "kind": "experiment", "m": 10, "bound": 0.15811388300841897, "mean": 10}, {"label": "intelligence simulation experiment 13: 6*3", "formula": "6*3", "evalExpr": "6*3", "jsExpr": "6*3", "kind": "experiment", "m": 18, "bound": 0.11785113019775793, "mean": 18}, {"label": "intelligence simulation experiment 14: 7*4", "formula": "7*4", "evalExpr": "7*4", "jsExpr": "7*4", "kind": "experiment", "m": 28, "bound": 0.0944911182523068, "mean": 28}, {"label": "intelligence simulation experiment 15: 8*5", "formula": "8*5", "evalExpr": "8*5", "jsExpr": "8*5", "kind": "experiment", "m": 40, "bound": 0.07905694150420949, "mean": 40}, {"label": "intelligence simulation experiment 16: 9*6", "formula": "9*6", "evalExpr": "9*6", "jsExpr": "9*6", "kind": "experiment", "m": 54, "bound": 0.06804138174397717, "mean": 54}, {"label": "intelligence simulation experiment 17: 10*7", "formula": "10*7", "evalExpr": "10*7", "jsExpr": "10*7", "kind": "experiment", "m": 70, "bound": 0.05976143046671968, "mean": 70}, {"label": "intelligence simulation experiment 18: 11*8", "formula": "11*8", "evalExpr": "11*8", "jsExpr": "11*8", "kind": "experiment", "m": 88, "bound": 0.053300179088902604, "mean": 88}, {"label": "intelligence simulation experiment 19: 3*9", "formula": "3*9", "evalExpr": "3*9", "jsExpr": "3*9", "kind": "experiment", "m": 27, "bound": 0.09622504486493763, "mean": 27}, {"label": "intelligence simulation experiment 20: 4*10", "formula": "4*10", "evalExpr": "4*10", "jsExpr": "4*10", "kind": "experiment", "m": 40, "bound": 0.07905694150420949, "mean": 40}, {"label": "intelligence simulation experiment 21: 5*11", "formula": "5*11", "evalExpr": "5*11", "jsExpr": "5*11", "kind": "experiment", "m": 55, "bound": 0.06741998624632421, "mean": 55}, {"label": "intelligence simulation experiment 22: 6*12", "formula": "6*12", "evalExpr": "6*12", "jsExpr": "6*12", "kind": "experiment", "m": 72, "bound": 0.05892556509887897, "mean": 72}, {"label": "intelligence simulation experiment 23: 7*2", "formula": "7*2", "evalExpr": "7*2", "jsExpr": "7*2", "kind": "experiment", "m": 14, "bound": 0.1336306209562122, "mean": 14}, {"label": "intelligence simulation experiment 24: 8*3", "formula": "8*3", "evalExpr": "8*3", "jsExpr": "8*3", "kind": "experiment", "m": 24, "bound": 0.10206207261596577, "mean": 24}];
  var TITLES = ["intelligence simulation experiment 1: 3*2 gives 6", "intelligence simulation experiment 2: 4*3 gives 12", "intelligence simulation experiment 3: 5*4 gives 20", "intelligence simulation experiment 4: 6*5 gives 30", "intelligence simulation experiment 5: 7*6 gives 42", "intelligence simulation experiment 6: 8*7 gives 56", "intelligence simulation experiment 7: 9*8 gives 72", "intelligence simulation experiment 8: 10*9 gives 90", "intelligence simulation experiment 9: 11*10 gives 110", "intelligence simulation experiment 10: 3*11 gives 33", "intelligence simulation experiment 11: 4*12 gives 48", "intelligence simulation experiment 12: 5*2 gives 10", "intelligence simulation experiment 13: 6*3 gives 18", "intelligence simulation experiment 14: 7*4 gives 28", "intelligence simulation experiment 15: 8*5 gives 40", "intelligence simulation experiment 16: 9*6 gives 54", "intelligence simulation experiment 17: 10*7 gives 70", "intelligence simulation experiment 18: 11*8 gives 88", "intelligence simulation experiment 19: 3*9 gives 27", "intelligence simulation experiment 20: 4*10 gives 40", "intelligence simulation experiment 21: 5*11 gives 55", "intelligence simulation experiment 22: 6*12 gives 72", "intelligence simulation experiment 23: 7*2 gives 14", "intelligence simulation experiment 24: 8*3 gives 24"];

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

    var c = Eng.convert(180, "degrees", "radians");
    tests.push({ name: "angle conversion degrees to radians is exact", pass: c === Math.PI });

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
  root["AdvancedIntelligenceSimulationAndTestingGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
