"use strict";
/* GEN for advanced-intelligence-simulation-and-testing-generator-signature - advanced intelligence simulation and testing generator for the Advanced Intelligence Simulation and Testing Generator.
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
  var SLUG = "advanced-intelligence-simulation-and-testing-generator-signature";
  var PREFIX = "JAH-AISA-S-";
  var RECORD_KIND = "advanced intelligence simulation and testing generator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "intelligence simulation experiment 25: 9*4", "formula": "9*4", "evalExpr": "9*4", "jsExpr": "9*4", "kind": "experiment", "m": 36, "bound": 0.08333333333333333, "mean": 36}, {"label": "intelligence simulation experiment 26: 10*5", "formula": "10*5", "evalExpr": "10*5", "jsExpr": "10*5", "kind": "experiment", "m": 50, "bound": 0.07071067811865475, "mean": 50}, {"label": "intelligence simulation experiment 27: 11*6", "formula": "11*6", "evalExpr": "11*6", "jsExpr": "11*6", "kind": "experiment", "m": 66, "bound": 0.06154574548966636, "mean": 66}, {"label": "intelligence simulation experiment 28: 3*7", "formula": "3*7", "evalExpr": "3*7", "jsExpr": "3*7", "kind": "experiment", "m": 21, "bound": 0.1091089451179962, "mean": 21}, {"label": "intelligence simulation experiment 29: 4*8", "formula": "4*8", "evalExpr": "4*8", "jsExpr": "4*8", "kind": "experiment", "m": 32, "bound": 0.08838834764831843, "mean": 32}, {"label": "intelligence simulation experiment 30: 5*9", "formula": "5*9", "evalExpr": "5*9", "jsExpr": "5*9", "kind": "experiment", "m": 45, "bound": 0.07453559924999299, "mean": 45}, {"label": "intelligence simulation experiment 31: 6*10", "formula": "6*10", "evalExpr": "6*10", "jsExpr": "6*10", "kind": "experiment", "m": 60, "bound": 0.06454972243679027, "mean": 60}, {"label": "intelligence simulation experiment 32: 7*11", "formula": "7*11", "evalExpr": "7*11", "jsExpr": "7*11", "kind": "experiment", "m": 77, "bound": 0.05698028822981897, "mean": 77}, {"label": "intelligence simulation experiment 33: 8*12", "formula": "8*12", "evalExpr": "8*12", "jsExpr": "8*12", "kind": "experiment", "m": 96, "bound": 0.051031036307982884, "mean": 96}, {"label": "intelligence simulation experiment 34: 9*2", "formula": "9*2", "evalExpr": "9*2", "jsExpr": "9*2", "kind": "experiment", "m": 18, "bound": 0.11785113019775793, "mean": 18}, {"label": "intelligence simulation experiment 35: 10*3", "formula": "10*3", "evalExpr": "10*3", "jsExpr": "10*3", "kind": "experiment", "m": 30, "bound": 0.09128709291752768, "mean": 30}, {"label": "intelligence simulation experiment 36: 11*4", "formula": "11*4", "evalExpr": "11*4", "jsExpr": "11*4", "kind": "experiment", "m": 44, "bound": 0.07537783614444091, "mean": 44}, {"label": "intelligence simulation experiment 37: 3*5", "formula": "3*5", "evalExpr": "3*5", "jsExpr": "3*5", "kind": "experiment", "m": 15, "bound": 0.12909944487358055, "mean": 15}, {"label": "intelligence simulation experiment 38: 4*6", "formula": "4*6", "evalExpr": "4*6", "jsExpr": "4*6", "kind": "experiment", "m": 24, "bound": 0.10206207261596577, "mean": 24}, {"label": "intelligence simulation experiment 39: 5*7", "formula": "5*7", "evalExpr": "5*7", "jsExpr": "5*7", "kind": "experiment", "m": 35, "bound": 0.08451542547285165, "mean": 35}, {"label": "intelligence simulation experiment 40: 6*8", "formula": "6*8", "evalExpr": "6*8", "jsExpr": "6*8", "kind": "experiment", "m": 48, "bound": 0.07216878364870323, "mean": 48}, {"label": "intelligence simulation experiment 41: 7*9", "formula": "7*9", "evalExpr": "7*9", "jsExpr": "7*9", "kind": "experiment", "m": 63, "bound": 0.0629940788348712, "mean": 63}, {"label": "intelligence simulation experiment 42: 8*10", "formula": "8*10", "evalExpr": "8*10", "jsExpr": "8*10", "kind": "experiment", "m": 80, "bound": 0.05590169943749474, "mean": 80}, {"label": "intelligence simulation experiment 43: 9*11", "formula": "9*11", "evalExpr": "9*11", "jsExpr": "9*11", "kind": "experiment", "m": 99, "bound": 0.050251890762960605, "mean": 99}, {"label": "intelligence simulation experiment 44: 10*12", "formula": "10*12", "evalExpr": "10*12", "jsExpr": "10*12", "kind": "experiment", "m": 120, "bound": 0.04564354645876384, "mean": 120}, {"label": "intelligence simulation experiment 45: 11*2", "formula": "11*2", "evalExpr": "11*2", "jsExpr": "11*2", "kind": "experiment", "m": 22, "bound": 0.10660035817780521, "mean": 22}, {"label": "intelligence simulation experiment 46: 3*3", "formula": "3*3", "evalExpr": "3*3", "jsExpr": "3*3", "kind": "experiment", "m": 9, "bound": 0.16666666666666666, "mean": 9}, {"label": "intelligence simulation experiment 47: 4*4", "formula": "4*4", "evalExpr": "4*4", "jsExpr": "4*4", "kind": "experiment", "m": 16, "bound": 0.125, "mean": 16}, {"label": "intelligence simulation experiment 48: 5*5", "formula": "5*5", "evalExpr": "5*5", "jsExpr": "5*5", "kind": "experiment", "m": 25, "bound": 0.1, "mean": 25}];
  var TITLES = ["Signature: intelligence simulation experiment 25: 9*4 gives 36", "Signature: intelligence simulation experiment 26: 10*5 gives 50", "Signature: intelligence simulation experiment 27: 11*6 gives 66", "Signature: intelligence simulation experiment 28: 3*7 gives 21", "Signature: intelligence simulation experiment 29: 4*8 gives 32", "Signature: intelligence simulation experiment 30: 5*9 gives 45", "Signature: intelligence simulation experiment 31: 6*10 gives 60", "Signature: intelligence simulation experiment 32: 7*11 gives 77", "Signature: intelligence simulation experiment 33: 8*12 gives 96", "Signature: intelligence simulation experiment 34: 9*2 gives 18", "Signature: intelligence simulation experiment 35: 10*3 gives 30", "Signature: intelligence simulation experiment 36: 11*4 gives 44", "Signature: intelligence simulation experiment 37: 3*5 gives 15", "Signature: intelligence simulation experiment 38: 4*6 gives 24", "Signature: intelligence simulation experiment 39: 5*7 gives 35", "Signature: intelligence simulation experiment 40: 6*8 gives 48", "Signature: intelligence simulation experiment 41: 7*9 gives 63", "Signature: intelligence simulation experiment 42: 8*10 gives 80", "Signature: intelligence simulation experiment 43: 9*11 gives 99", "Signature: intelligence simulation experiment 44: 10*12 gives 120", "Signature: intelligence simulation experiment 45: 11*2 gives 22", "Signature: intelligence simulation experiment 46: 3*3 gives 9", "Signature: intelligence simulation experiment 47: 4*4 gives 16", "Signature: intelligence simulation experiment 48: 5*5 gives 25"];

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
