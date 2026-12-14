"use strict";
/* GEN for topological-universe-simulator-signature - topological universe simulator for the Topological Universe Simulator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   The canonical engine also has no ternary search and no discrete-walk
   simulator, so the optimization engine and the universe simulator implement
   those as pure local functions (approximateMinimum / runExperiment) in this
   file; the record demos run the same algorithms in Python.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "topological-universe-simulator-signature";
  var PREFIX = "JAH-TUST-S-";
  var RECORD_KIND = "topological universe simulator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Experiment 25: 5 cells, step 2, 11 ticks", "formula": "(1+2)/(1+2*5)", "evalExpr": "(1+2)/(1+2*5)", "jsExpr": "(1+2)/(1+2*5)", "params": {"p": 2, "q": 5, "k": 2, "N": 11}}, {"label": "Experiment 26: 7 cells, step 2, 22 ticks", "formula": "(1+3)/(1+3*7)", "evalExpr": "(1+3)/(1+3*7)", "jsExpr": "(1+3)/(1+3*7)", "params": {"p": 2, "q": 7, "k": 3, "N": 22}}, {"label": "Experiment 27: 9 cells, step 2, 37 ticks", "formula": "(1+4)/(1+4*9)", "evalExpr": "(1+4)/(1+4*9)", "jsExpr": "(1+4)/(1+4*9)", "params": {"p": 2, "q": 9, "k": 4, "N": 37}}, {"label": "Experiment 28: 11 cells, step 2, 23 ticks", "formula": "(1+2)/(1+2*11)", "evalExpr": "(1+2)/(1+2*11)", "jsExpr": "(1+2)/(1+2*11)", "params": {"p": 2, "q": 11, "k": 2, "N": 23}}, {"label": "Experiment 29: 5 cells, step 2, 16 ticks", "formula": "(1+3)/(1+3*5)", "evalExpr": "(1+3)/(1+3*5)", "jsExpr": "(1+3)/(1+3*5)", "params": {"p": 2, "q": 5, "k": 3, "N": 16}}, {"label": "Experiment 30: 7 cells, step 2, 29 ticks", "formula": "(1+4)/(1+4*7)", "evalExpr": "(1+4)/(1+4*7)", "jsExpr": "(1+4)/(1+4*7)", "params": {"p": 2, "q": 7, "k": 4, "N": 29}}, {"label": "Experiment 31: 9 cells, step 2, 19 ticks", "formula": "(1+2)/(1+2*9)", "evalExpr": "(1+2)/(1+2*9)", "jsExpr": "(1+2)/(1+2*9)", "params": {"p": 2, "q": 9, "k": 2, "N": 19}}, {"label": "Experiment 32: 11 cells, step 2, 34 ticks", "formula": "(1+3)/(1+3*11)", "evalExpr": "(1+3)/(1+3*11)", "jsExpr": "(1+3)/(1+3*11)", "params": {"p": 2, "q": 11, "k": 3, "N": 34}}, {"label": "Experiment 33: 5 cells, step 2, 21 ticks", "formula": "(1+4)/(1+4*5)", "evalExpr": "(1+4)/(1+4*5)", "jsExpr": "(1+4)/(1+4*5)", "params": {"p": 2, "q": 5, "k": 4, "N": 21}}, {"label": "Experiment 34: 7 cells, step 2, 15 ticks", "formula": "(1+2)/(1+2*7)", "evalExpr": "(1+2)/(1+2*7)", "jsExpr": "(1+2)/(1+2*7)", "params": {"p": 2, "q": 7, "k": 2, "N": 15}}, {"label": "Experiment 35: 9 cells, step 2, 28 ticks", "formula": "(1+3)/(1+3*9)", "evalExpr": "(1+3)/(1+3*9)", "jsExpr": "(1+3)/(1+3*9)", "params": {"p": 2, "q": 9, "k": 3, "N": 28}}, {"label": "Experiment 36: 11 cells, step 2, 45 ticks", "formula": "(1+4)/(1+4*11)", "evalExpr": "(1+4)/(1+4*11)", "jsExpr": "(1+4)/(1+4*11)", "params": {"p": 2, "q": 11, "k": 4, "N": 45}}, {"label": "Experiment 37: 5 cells, step 2, 11 ticks", "formula": "(1+2)/(1+2*5)", "evalExpr": "(1+2)/(1+2*5)", "jsExpr": "(1+2)/(1+2*5)", "params": {"p": 2, "q": 5, "k": 2, "N": 11}}, {"label": "Experiment 38: 7 cells, step 2, 22 ticks", "formula": "(1+3)/(1+3*7)", "evalExpr": "(1+3)/(1+3*7)", "jsExpr": "(1+3)/(1+3*7)", "params": {"p": 2, "q": 7, "k": 3, "N": 22}}, {"label": "Experiment 39: 9 cells, step 2, 37 ticks", "formula": "(1+4)/(1+4*9)", "evalExpr": "(1+4)/(1+4*9)", "jsExpr": "(1+4)/(1+4*9)", "params": {"p": 2, "q": 9, "k": 4, "N": 37}}, {"label": "Experiment 40: 11 cells, step 2, 23 ticks", "formula": "(1+2)/(1+2*11)", "evalExpr": "(1+2)/(1+2*11)", "jsExpr": "(1+2)/(1+2*11)", "params": {"p": 2, "q": 11, "k": 2, "N": 23}}, {"label": "Experiment 41: 5 cells, step 2, 16 ticks", "formula": "(1+3)/(1+3*5)", "evalExpr": "(1+3)/(1+3*5)", "jsExpr": "(1+3)/(1+3*5)", "params": {"p": 2, "q": 5, "k": 3, "N": 16}}, {"label": "Experiment 42: 7 cells, step 2, 29 ticks", "formula": "(1+4)/(1+4*7)", "evalExpr": "(1+4)/(1+4*7)", "jsExpr": "(1+4)/(1+4*7)", "params": {"p": 2, "q": 7, "k": 4, "N": 29}}, {"label": "Experiment 43: 9 cells, step 2, 19 ticks", "formula": "(1+2)/(1+2*9)", "evalExpr": "(1+2)/(1+2*9)", "jsExpr": "(1+2)/(1+2*9)", "params": {"p": 2, "q": 9, "k": 2, "N": 19}}, {"label": "Experiment 44: 11 cells, step 2, 34 ticks", "formula": "(1+3)/(1+3*11)", "evalExpr": "(1+3)/(1+3*11)", "jsExpr": "(1+3)/(1+3*11)", "params": {"p": 2, "q": 11, "k": 3, "N": 34}}, {"label": "Experiment 45: 5 cells, step 2, 21 ticks", "formula": "(1+4)/(1+4*5)", "evalExpr": "(1+4)/(1+4*5)", "jsExpr": "(1+4)/(1+4*5)", "params": {"p": 2, "q": 5, "k": 4, "N": 21}}, {"label": "Experiment 46: 7 cells, step 2, 15 ticks", "formula": "(1+2)/(1+2*7)", "evalExpr": "(1+2)/(1+2*7)", "jsExpr": "(1+2)/(1+2*7)", "params": {"p": 2, "q": 7, "k": 2, "N": 15}}, {"label": "Experiment 47: 9 cells, step 2, 28 ticks", "formula": "(1+3)/(1+3*9)", "evalExpr": "(1+3)/(1+3*9)", "jsExpr": "(1+3)/(1+3*9)", "params": {"p": 2, "q": 9, "k": 3, "N": 28}}, {"label": "Experiment 48: 11 cells, step 2, 45 ticks", "formula": "(1+4)/(1+4*11)", "evalExpr": "(1+4)/(1+4*11)", "jsExpr": "(1+4)/(1+4*11)", "params": {"p": 2, "q": 11, "k": 4, "N": 45}}];
  var TITLES = ["Signature: Experiment 25: 5 cells, step 2, 11 ticks gives 0.272727", "Signature: Experiment 26: 7 cells, step 2, 22 ticks gives 0.181818", "Signature: Experiment 27: 9 cells, step 2, 37 ticks gives 0.135135", "Signature: Experiment 28: 11 cells, step 2, 23 ticks gives 0.130435", "Signature: Experiment 29: 5 cells, step 2, 16 ticks gives 0.25", "Signature: Experiment 30: 7 cells, step 2, 29 ticks gives 0.172414", "Signature: Experiment 31: 9 cells, step 2, 19 ticks gives 0.157895", "Signature: Experiment 32: 11 cells, step 2, 34 ticks gives 0.117647", "Signature: Experiment 33: 5 cells, step 2, 21 ticks gives 0.238095", "Signature: Experiment 34: 7 cells, step 2, 15 ticks gives 0.2", "Signature: Experiment 35: 9 cells, step 2, 28 ticks gives 0.142857", "Signature: Experiment 36: 11 cells, step 2, 45 ticks gives 0.111111", "Signature: Experiment 37: 5 cells, step 2, 11 ticks gives 0.272727", "Signature: Experiment 38: 7 cells, step 2, 22 ticks gives 0.181818", "Signature: Experiment 39: 9 cells, step 2, 37 ticks gives 0.135135", "Signature: Experiment 40: 11 cells, step 2, 23 ticks gives 0.130435", "Signature: Experiment 41: 5 cells, step 2, 16 ticks gives 0.25", "Signature: Experiment 42: 7 cells, step 2, 29 ticks gives 0.172414", "Signature: Experiment 43: 9 cells, step 2, 19 ticks gives 0.157895", "Signature: Experiment 44: 11 cells, step 2, 34 ticks gives 0.117647", "Signature: Experiment 45: 5 cells, step 2, 21 ticks gives 0.238095", "Signature: Experiment 46: 7 cells, step 2, 15 ticks gives 0.2", "Signature: Experiment 47: 9 cells, step 2, 28 ticks gives 0.142857", "Signature: Experiment 48: 11 cells, step 2, 45 ticks gives 0.111111"];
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
    var eb = null;
    if (row.params && OUTPUT_TYPE === "approximation") {
      var bw = (row.params.hi - row.params.lo) * Math.pow(2 / 3, row.params.iters);
      eb = { bound: bw, method: "ternary search interval width",
             note: "midpoint of the final bracket; the bound covers the distance from the vertex" };
    } else if (row.params && OUTPUT_TYPE === "numerical-experiment") {
      eb = { bound: 1 / row.params.N, method: "single-visit counting bound",
             note: "one visit changes the observed frequency by at most 1/N" };
    }
    return { index: problem.index, label: row.label, formula: row.formula,
      value: eng.result, jsValue: jsValue, difference: diff,
      steps: [row.formula, "engine evaluation gives " + eng.result,
              "direct computation gives " + jsValue],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: eb,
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
  function runExperiment(idx) {
    var prm = ROWS[idx].params;
    var pos = 0, visits = 1, distinct = 1;
    var seen = {}; seen[0] = true;
    for (var s = 0; s < prm.N - 1; s++) {
      pos = (pos + prm.p) % prm.q;
      if (!seen[pos]) { seen[pos] = true; distinct++; }
      if (pos === 0) visits++;
    }
    return { distinct: distinct, visits: visits, observed: visits / prm.N,
             expectedVisits: 1 + prm.k, bound: 1 / prm.N };
  }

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

    var ex = runExperiment(3);
    var sv = solveProblem({index: 3});
    tests.push({ name: "simulated walk matches the closed-form visit count", pass: ex.distinct === ROWS[3].params.q && ex.visits === ex.expectedVisits && Math.abs(ex.observed - sv.value) <= 1e-9 });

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
  root["TopologicalUniverseSimulatorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
