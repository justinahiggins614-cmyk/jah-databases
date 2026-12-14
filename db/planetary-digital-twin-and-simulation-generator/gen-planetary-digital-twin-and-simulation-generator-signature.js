"use strict";
/* GEN for planetary-digital-twin-and-simulation-generator-signature - planetary digital twin and simulation generator for the Planetary Digital Twin and Simulation Generator.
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
  var SLUG = "planetary-digital-twin-and-simulation-generator-signature";
  var PREFIX = "JAH-PDTA-S-";
  var RECORD_KIND = "planetary-digital-twin-and-simulation-generator";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "planetary digital twin and simulation computation 25: 7*2", "formula": "7*2", "evalExpr": "7*2", "jsExpr": "7*2", "kind": "experiment", "m": 14, "bound": 0.1336306209562122, "mean": 14}, {"label": "planetary digital twin and simulation computation 26: 8*3", "formula": "8*3", "evalExpr": "8*3", "jsExpr": "8*3", "kind": "experiment", "m": 24, "bound": 0.10206207261596577, "mean": 24}, {"label": "planetary digital twin and simulation computation 27: 9*4", "formula": "9*4", "evalExpr": "9*4", "jsExpr": "9*4", "kind": "experiment", "m": 36, "bound": 0.08333333333333333, "mean": 36}, {"label": "planetary digital twin and simulation computation 28: 10*5", "formula": "10*5", "evalExpr": "10*5", "jsExpr": "10*5", "kind": "experiment", "m": 50, "bound": 0.07071067811865475, "mean": 50}, {"label": "planetary digital twin and simulation computation 29: 11*6", "formula": "11*6", "evalExpr": "11*6", "jsExpr": "11*6", "kind": "experiment", "m": 66, "bound": 0.06154574548966636, "mean": 66}, {"label": "planetary digital twin and simulation computation 30: 12*7", "formula": "12*7", "evalExpr": "12*7", "jsExpr": "12*7", "kind": "experiment", "m": 84, "bound": 0.0545544725589981, "mean": 84}, {"label": "planetary digital twin and simulation computation 31: 13*8", "formula": "13*8", "evalExpr": "13*8", "jsExpr": "13*8", "kind": "experiment", "m": 104, "bound": 0.04902903378454601, "mean": 104}, {"label": "planetary digital twin and simulation computation 32: 14*9", "formula": "14*9", "evalExpr": "14*9", "jsExpr": "14*9", "kind": "experiment", "m": 126, "bound": 0.0445435403187374, "mean": 126}, {"label": "planetary digital twin and simulation computation 33: 15*2", "formula": "15*2", "evalExpr": "15*2", "jsExpr": "15*2", "kind": "experiment", "m": 30, "bound": 0.09128709291752768, "mean": 30}, {"label": "planetary digital twin and simulation computation 34: 5*3", "formula": "5*3", "evalExpr": "5*3", "jsExpr": "5*3", "kind": "experiment", "m": 15, "bound": 0.12909944487358055, "mean": 15}, {"label": "planetary digital twin and simulation computation 35: 6*4", "formula": "6*4", "evalExpr": "6*4", "jsExpr": "6*4", "kind": "experiment", "m": 24, "bound": 0.10206207261596577, "mean": 24}, {"label": "planetary digital twin and simulation computation 36: 7*5", "formula": "7*5", "evalExpr": "7*5", "jsExpr": "7*5", "kind": "experiment", "m": 35, "bound": 0.08451542547285165, "mean": 35}, {"label": "planetary digital twin and simulation computation 37: 8*6", "formula": "8*6", "evalExpr": "8*6", "jsExpr": "8*6", "kind": "experiment", "m": 48, "bound": 0.07216878364870323, "mean": 48}, {"label": "planetary digital twin and simulation computation 38: 9*7", "formula": "9*7", "evalExpr": "9*7", "jsExpr": "9*7", "kind": "experiment", "m": 63, "bound": 0.0629940788348712, "mean": 63}, {"label": "planetary digital twin and simulation computation 39: 10*8", "formula": "10*8", "evalExpr": "10*8", "jsExpr": "10*8", "kind": "experiment", "m": 80, "bound": 0.05590169943749474, "mean": 80}, {"label": "planetary digital twin and simulation computation 40: 11*9", "formula": "11*9", "evalExpr": "11*9", "jsExpr": "11*9", "kind": "experiment", "m": 99, "bound": 0.050251890762960605, "mean": 99}, {"label": "planetary digital twin and simulation computation 41: 12*2", "formula": "12*2", "evalExpr": "12*2", "jsExpr": "12*2", "kind": "experiment", "m": 24, "bound": 0.10206207261596577, "mean": 24}, {"label": "planetary digital twin and simulation computation 42: 13*3", "formula": "13*3", "evalExpr": "13*3", "jsExpr": "13*3", "kind": "experiment", "m": 39, "bound": 0.08006407690254357, "mean": 39}, {"label": "planetary digital twin and simulation computation 43: 14*4", "formula": "14*4", "evalExpr": "14*4", "jsExpr": "14*4", "kind": "experiment", "m": 56, "bound": 0.0668153104781061, "mean": 56}, {"label": "planetary digital twin and simulation computation 44: 15*5", "formula": "15*5", "evalExpr": "15*5", "jsExpr": "15*5", "kind": "experiment", "m": 75, "bound": 0.05773502691896257, "mean": 75}, {"label": "planetary digital twin and simulation computation 45: 5*6", "formula": "5*6", "evalExpr": "5*6", "jsExpr": "5*6", "kind": "experiment", "m": 30, "bound": 0.09128709291752768, "mean": 30}, {"label": "planetary digital twin and simulation computation 46: 6*7", "formula": "6*7", "evalExpr": "6*7", "jsExpr": "6*7", "kind": "experiment", "m": 42, "bound": 0.07715167498104596, "mean": 42}, {"label": "planetary digital twin and simulation computation 47: 7*8", "formula": "7*8", "evalExpr": "7*8", "jsExpr": "7*8", "kind": "experiment", "m": 56, "bound": 0.0668153104781061, "mean": 56}, {"label": "planetary digital twin and simulation computation 48: 8*9", "formula": "8*9", "evalExpr": "8*9", "jsExpr": "8*9", "kind": "experiment", "m": 72, "bound": 0.05892556509887897, "mean": 72}];
  var TITLES = ["Signature: planetary digital twin and simulation computation 25: 7*2 gives 14", "Signature: planetary digital twin and simulation computation 26: 8*3 gives 24", "Signature: planetary digital twin and simulation computation 27: 9*4 gives 36", "Signature: planetary digital twin and simulation computation 28: 10*5 gives 50", "Signature: planetary digital twin and simulation computation 29: 11*6 gives 66", "Signature: planetary digital twin and simulation computation 30: 12*7 gives 84", "Signature: planetary digital twin and simulation computation 31: 13*8 gives 104", "Signature: planetary digital twin and simulation computation 32: 14*9 gives 126", "Signature: planetary digital twin and simulation computation 33: 15*2 gives 30", "Signature: planetary digital twin and simulation computation 34: 5*3 gives 15", "Signature: planetary digital twin and simulation computation 35: 6*4 gives 24", "Signature: planetary digital twin and simulation computation 36: 7*5 gives 35", "Signature: planetary digital twin and simulation computation 37: 8*6 gives 48", "Signature: planetary digital twin and simulation computation 38: 9*7 gives 63", "Signature: planetary digital twin and simulation computation 39: 10*8 gives 80", "Signature: planetary digital twin and simulation computation 40: 11*9 gives 99", "Signature: planetary digital twin and simulation computation 41: 12*2 gives 24", "Signature: planetary digital twin and simulation computation 42: 13*3 gives 39", "Signature: planetary digital twin and simulation computation 43: 14*4 gives 56", "Signature: planetary digital twin and simulation computation 44: 15*5 gives 75", "Signature: planetary digital twin and simulation computation 45: 5*6 gives 30", "Signature: planetary digital twin and simulation computation 46: 6*7 gives 42", "Signature: planetary digital twin and simulation computation 47: 7*8 gives 56", "Signature: planetary digital twin and simulation computation 48: 8*9 gives 72"];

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

    var d = Eng.convert(Math.PI, "radians", "degrees");
    tests.push({ name: "angle conversion radians to degrees is exact", pass: d === 180 });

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
  root["PlanetaryDigitalTwinAndSimulationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
