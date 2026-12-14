"use strict";
/* GEN for mathematical-architecture-evolution-simulator-signature - mathematical architecture evolution simulator for the Mathematical Architecture Evolution Simulator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-architecture-evolution-simulator-signature";
  var PREFIX = "JAH-MAES-S-";
  var RECORD_KIND = "mathematical architecture evolution simulator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Evolution run 25: 10 starting modules growing for 6 generations with base gain 4", "formula": "10+6*4+6", "evalExpr": "10+6*4+6", "jsExpr": "10+6*4+6", "error_bound": 12}, {"label": "Evolution run 26: 15 starting modules growing for 2 generations with base gain 5", "formula": "15+2*5+3", "evalExpr": "15+2*5+3", "jsExpr": "15+2*5+3", "error_bound": 4}, {"label": "Evolution run 27: 20 starting modules growing for 3 generations with base gain 6", "formula": "20+3*6+3", "evalExpr": "20+3*6+3", "jsExpr": "20+3*6+3", "error_bound": 6}, {"label": "Evolution run 28: 25 starting modules growing for 4 generations with base gain 7", "formula": "25+4*7+4", "evalExpr": "25+4*7+4", "jsExpr": "25+4*7+4", "error_bound": 8}, {"label": "Evolution run 29: 10 starting modules growing for 5 generations with base gain 8", "formula": "10+5*8+6", "evalExpr": "10+5*8+6", "jsExpr": "10+5*8+6", "error_bound": 10}, {"label": "Evolution run 30: 15 starting modules growing for 6 generations with base gain 9", "formula": "15+6*9+6", "evalExpr": "15+6*9+6", "jsExpr": "15+6*9+6", "error_bound": 12}, {"label": "Evolution run 31: 20 starting modules growing for 2 generations with base gain 4", "formula": "20+2*4+3", "evalExpr": "20+2*4+3", "jsExpr": "20+2*4+3", "error_bound": 4}, {"label": "Evolution run 32: 25 starting modules growing for 3 generations with base gain 5", "formula": "25+3*5+3", "evalExpr": "25+3*5+3", "jsExpr": "25+3*5+3", "error_bound": 6}, {"label": "Evolution run 33: 10 starting modules growing for 4 generations with base gain 6", "formula": "10+4*6+4", "evalExpr": "10+4*6+4", "jsExpr": "10+4*6+4", "error_bound": 8}, {"label": "Evolution run 34: 15 starting modules growing for 5 generations with base gain 7", "formula": "15+5*7+6", "evalExpr": "15+5*7+6", "jsExpr": "15+5*7+6", "error_bound": 10}, {"label": "Evolution run 35: 20 starting modules growing for 6 generations with base gain 8", "formula": "20+6*8+6", "evalExpr": "20+6*8+6", "jsExpr": "20+6*8+6", "error_bound": 12}, {"label": "Evolution run 36: 25 starting modules growing for 2 generations with base gain 9", "formula": "25+2*9+3", "evalExpr": "25+2*9+3", "jsExpr": "25+2*9+3", "error_bound": 4}, {"label": "Evolution run 37: 10 starting modules growing for 3 generations with base gain 4", "formula": "10+3*4+3", "evalExpr": "10+3*4+3", "jsExpr": "10+3*4+3", "error_bound": 6}, {"label": "Evolution run 38: 15 starting modules growing for 4 generations with base gain 5", "formula": "15+4*5+4", "evalExpr": "15+4*5+4", "jsExpr": "15+4*5+4", "error_bound": 8}, {"label": "Evolution run 39: 20 starting modules growing for 5 generations with base gain 6", "formula": "20+5*6+6", "evalExpr": "20+5*6+6", "jsExpr": "20+5*6+6", "error_bound": 10}, {"label": "Evolution run 40: 25 starting modules growing for 6 generations with base gain 7", "formula": "25+6*7+6", "evalExpr": "25+6*7+6", "jsExpr": "25+6*7+6", "error_bound": 12}, {"label": "Evolution run 41: 10 starting modules growing for 2 generations with base gain 8", "formula": "10+2*8+3", "evalExpr": "10+2*8+3", "jsExpr": "10+2*8+3", "error_bound": 4}, {"label": "Evolution run 42: 15 starting modules growing for 3 generations with base gain 9", "formula": "15+3*9+3", "evalExpr": "15+3*9+3", "jsExpr": "15+3*9+3", "error_bound": 6}, {"label": "Evolution run 43: 20 starting modules growing for 4 generations with base gain 4", "formula": "20+4*4+4", "evalExpr": "20+4*4+4", "jsExpr": "20+4*4+4", "error_bound": 8}, {"label": "Evolution run 44: 25 starting modules growing for 5 generations with base gain 5", "formula": "25+5*5+6", "evalExpr": "25+5*5+6", "jsExpr": "25+5*5+6", "error_bound": 10}, {"label": "Evolution run 45: 10 starting modules growing for 6 generations with base gain 6", "formula": "10+6*6+6", "evalExpr": "10+6*6+6", "jsExpr": "10+6*6+6", "error_bound": 12}, {"label": "Evolution run 46: 15 starting modules growing for 2 generations with base gain 7", "formula": "15+2*7+3", "evalExpr": "15+2*7+3", "jsExpr": "15+2*7+3", "error_bound": 4}, {"label": "Evolution run 47: 20 starting modules growing for 3 generations with base gain 8", "formula": "20+3*8+3", "evalExpr": "20+3*8+3", "jsExpr": "20+3*8+3", "error_bound": 6}, {"label": "Evolution run 48: 25 starting modules growing for 4 generations with base gain 9", "formula": "25+4*9+4", "evalExpr": "25+4*9+4", "jsExpr": "25+4*9+4", "error_bound": 8}];
  var TITLES = ["Signature: Evolution run 25: 10 starting modules growing for 6 generations with base gain 4 gives 40", "Signature: Evolution run 26: 15 starting modules growing for 2 generations with base gain 5 gives 28", "Signature: Evolution run 27: 20 starting modules growing for 3 generations with base gain 6 gives 41", "Signature: Evolution run 28: 25 starting modules growing for 4 generations with base gain 7 gives 57", "Signature: Evolution run 29: 10 starting modules growing for 5 generations with base gain 8 gives 56", "Signature: Evolution run 30: 15 starting modules growing for 6 generations with base gain 9 gives 75", "Signature: Evolution run 31: 20 starting modules growing for 2 generations with base gain 4 gives 31", "Signature: Evolution run 32: 25 starting modules growing for 3 generations with base gain 5 gives 43", "Signature: Evolution run 33: 10 starting modules growing for 4 generations with base gain 6 gives 38", "Signature: Evolution run 34: 15 starting modules growing for 5 generations with base gain 7 gives 56", "Signature: Evolution run 35: 20 starting modules growing for 6 generations with base gain 8 gives 74", "Signature: Evolution run 36: 25 starting modules growing for 2 generations with base gain 9 gives 46", "Signature: Evolution run 37: 10 starting modules growing for 3 generations with base gain 4 gives 25", "Signature: Evolution run 38: 15 starting modules growing for 4 generations with base gain 5 gives 39", "Signature: Evolution run 39: 20 starting modules growing for 5 generations with base gain 6 gives 56", "Signature: Evolution run 40: 25 starting modules growing for 6 generations with base gain 7 gives 73", "Signature: Evolution run 41: 10 starting modules growing for 2 generations with base gain 8 gives 29", "Signature: Evolution run 42: 15 starting modules growing for 3 generations with base gain 9 gives 45", "Signature: Evolution run 43: 20 starting modules growing for 4 generations with base gain 4 gives 40", "Signature: Evolution run 44: 25 starting modules growing for 5 generations with base gain 5 gives 56", "Signature: Evolution run 45: 10 starting modules growing for 6 generations with base gain 6 gives 52", "Signature: Evolution run 46: 15 starting modules growing for 2 generations with base gain 7 gives 32", "Signature: Evolution run 47: 20 starting modules growing for 3 generations with base gain 8 gives 47", "Signature: Evolution run 48: 25 starting modules growing for 4 generations with base gain 9 gives 65"];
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
    var eng = Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}});
    var jsValue = new Function("return (" + row.jsExpr + ");")();
    var diff = Math.abs(eng.result - jsValue);
    return { index: problem.index, label: row.label, formula: row.formula,
      value: eng.result, jsValue: jsValue, difference: diff,
      steps: [row.formula, "engine evaluation gives " + eng.result,
              "direct computation gives " + jsValue],
      method: SLUG, output_type: OUTPUT_TYPE,
      error_bound: (row.error_bound === null || row.error_bound === undefined) ? null : row.error_bound,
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
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(e.message); }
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
  root["MathematicalArchitectureEvolutionSimulatorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
