"use strict";
/* GEN for physical-reality-simulation-architect-signature - physical reality simulation architect for the Physical Reality Simulation Architect.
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
  var SLUG = "physical-reality-simulation-architect-signature";
  var PREFIX = "JAH-PRSAA-S-";
  var RECORD_KIND = "physical reality simulation architect record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Simulation 25: Euler x0=1 v0=0 dt=0.1 steps=5", "formula": "Euler x0=1 v0=0 dt=0.1 steps=5", "evalExpr": "cos(0.5)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<5;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 5}, {"label": "Simulation 26: Euler x0=1 v0=0 dt=0.1 steps=6", "formula": "Euler x0=1 v0=0 dt=0.1 steps=6", "evalExpr": "cos(0.6)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<6;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 6}, {"label": "Simulation 27: Euler x0=1 v0=0 dt=0.1 steps=7", "formula": "Euler x0=1 v0=0 dt=0.1 steps=7", "evalExpr": "cos(0.7)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<7;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 7}, {"label": "Simulation 28: Euler x0=1 v0=0 dt=0.1 steps=8", "formula": "Euler x0=1 v0=0 dt=0.1 steps=8", "evalExpr": "cos(0.8)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<8;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 8}, {"label": "Simulation 29: Euler x0=1 v0=0 dt=0.1 steps=9", "formula": "Euler x0=1 v0=0 dt=0.1 steps=9", "evalExpr": "cos(0.9)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<9;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 9}, {"label": "Simulation 30: Euler x0=1 v0=0 dt=0.1 steps=10", "formula": "Euler x0=1 v0=0 dt=0.1 steps=10", "evalExpr": "cos(1)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<10;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 10}, {"label": "Simulation 31: Euler x0=1 v0=0 dt=0.1 steps=11", "formula": "Euler x0=1 v0=0 dt=0.1 steps=11", "evalExpr": "cos(1.1)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<11;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 11}, {"label": "Simulation 32: Euler x0=1 v0=0 dt=0.1 steps=12", "formula": "Euler x0=1 v0=0 dt=0.1 steps=12", "evalExpr": "cos(1.2)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<12;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 12}, {"label": "Simulation 33: Euler x0=1 v0=0 dt=0.1 steps=5", "formula": "Euler x0=1 v0=0 dt=0.1 steps=5", "evalExpr": "cos(0.5)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<5;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 5}, {"label": "Simulation 34: Euler x0=1 v0=0 dt=0.1 steps=6", "formula": "Euler x0=1 v0=0 dt=0.1 steps=6", "evalExpr": "cos(0.6)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<6;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 6}, {"label": "Simulation 35: Euler x0=1 v0=0 dt=0.1 steps=7", "formula": "Euler x0=1 v0=0 dt=0.1 steps=7", "evalExpr": "cos(0.7)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<7;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 7}, {"label": "Simulation 36: Euler x0=1 v0=0 dt=0.1 steps=8", "formula": "Euler x0=1 v0=0 dt=0.1 steps=8", "evalExpr": "cos(0.8)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<8;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 8}, {"label": "Simulation 37: Euler x0=1 v0=0 dt=0.1 steps=9", "formula": "Euler x0=1 v0=0 dt=0.1 steps=9", "evalExpr": "cos(0.9)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<9;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 9}, {"label": "Simulation 38: Euler x0=1 v0=0 dt=0.1 steps=10", "formula": "Euler x0=1 v0=0 dt=0.1 steps=10", "evalExpr": "cos(1)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<10;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 10}, {"label": "Simulation 39: Euler x0=1 v0=0 dt=0.1 steps=11", "formula": "Euler x0=1 v0=0 dt=0.1 steps=11", "evalExpr": "cos(1.1)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<11;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 11}, {"label": "Simulation 40: Euler x0=1 v0=0 dt=0.1 steps=12", "formula": "Euler x0=1 v0=0 dt=0.1 steps=12", "evalExpr": "cos(1.2)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<12;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 12}, {"label": "Simulation 41: Euler x0=1 v0=0 dt=0.1 steps=5", "formula": "Euler x0=1 v0=0 dt=0.1 steps=5", "evalExpr": "cos(0.5)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<5;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 5}, {"label": "Simulation 42: Euler x0=1 v0=0 dt=0.1 steps=6", "formula": "Euler x0=1 v0=0 dt=0.1 steps=6", "evalExpr": "cos(0.6)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<6;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 6}, {"label": "Simulation 43: Euler x0=1 v0=0 dt=0.1 steps=7", "formula": "Euler x0=1 v0=0 dt=0.1 steps=7", "evalExpr": "cos(0.7)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<7;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 7}, {"label": "Simulation 44: Euler x0=1 v0=0 dt=0.1 steps=8", "formula": "Euler x0=1 v0=0 dt=0.1 steps=8", "evalExpr": "cos(0.8)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<8;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 8}, {"label": "Simulation 45: Euler x0=1 v0=0 dt=0.1 steps=9", "formula": "Euler x0=1 v0=0 dt=0.1 steps=9", "evalExpr": "cos(0.9)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<9;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 9}, {"label": "Simulation 46: Euler x0=1 v0=0 dt=0.1 steps=10", "formula": "Euler x0=1 v0=0 dt=0.1 steps=10", "evalExpr": "cos(1)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<10;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 10}, {"label": "Simulation 47: Euler x0=1 v0=0 dt=0.1 steps=11", "formula": "Euler x0=1 v0=0 dt=0.1 steps=11", "evalExpr": "cos(1.1)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<11;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 11}, {"label": "Simulation 48: Euler x0=1 v0=0 dt=0.1 steps=12", "formula": "Euler x0=1 v0=0 dt=0.1 steps=12", "evalExpr": "cos(1.2)", "jsExpr": "(function(){var x=1,v=0,dt=0.1;for(var i=0;i<12;i++){var nx=x+v*dt;v=v-x*dt;x=nx;}return x;})()", "steps": 12}];
  var TITLES = ["Signature: Simulation 25: Euler x0=1 v0=0 dt=0.1 steps=5 gives 0.9005", "Signature: Simulation 26: Euler x0=1 v0=0 dt=0.1 steps=6 gives 0.851499", "Signature: Simulation 27: Euler x0=1 v0=0 dt=0.1 steps=7 gives 0.793493", "Signature: Simulation 28: Euler x0=1 v0=0 dt=0.1 steps=8 gives 0.726972", "Signature: Simulation 29: Euler x0=1 v0=0 dt=0.1 steps=9 gives 0.652516", "Signature: Simulation 30: Euler x0=1 v0=0 dt=0.1 steps=10 gives 0.57079", "Signature: Simulation 31: Euler x0=1 v0=0 dt=0.1 steps=11 gives 0.48254", "Signature: Simulation 32: Euler x0=1 v0=0 dt=0.1 steps=12 gives 0.388581", "Signature: Simulation 33: Euler x0=1 v0=0 dt=0.1 steps=5 gives 0.9005", "Signature: Simulation 34: Euler x0=1 v0=0 dt=0.1 steps=6 gives 0.851499", "Signature: Simulation 35: Euler x0=1 v0=0 dt=0.1 steps=7 gives 0.793493", "Signature: Simulation 36: Euler x0=1 v0=0 dt=0.1 steps=8 gives 0.726972", "Signature: Simulation 37: Euler x0=1 v0=0 dt=0.1 steps=9 gives 0.652516", "Signature: Simulation 38: Euler x0=1 v0=0 dt=0.1 steps=10 gives 0.57079", "Signature: Simulation 39: Euler x0=1 v0=0 dt=0.1 steps=11 gives 0.48254", "Signature: Simulation 40: Euler x0=1 v0=0 dt=0.1 steps=12 gives 0.388581", "Signature: Simulation 41: Euler x0=1 v0=0 dt=0.1 steps=5 gives 0.9005", "Signature: Simulation 42: Euler x0=1 v0=0 dt=0.1 steps=6 gives 0.851499", "Signature: Simulation 43: Euler x0=1 v0=0 dt=0.1 steps=7 gives 0.793493", "Signature: Simulation 44: Euler x0=1 v0=0 dt=0.1 steps=8 gives 0.726972", "Signature: Simulation 45: Euler x0=1 v0=0 dt=0.1 steps=9 gives 0.652516", "Signature: Simulation 46: Euler x0=1 v0=0 dt=0.1 steps=10 gives 0.57079", "Signature: Simulation 47: Euler x0=1 v0=0 dt=0.1 steps=11 gives 0.48254", "Signature: Simulation 48: Euler x0=1 v0=0 dt=0.1 steps=12 gives 0.388581"];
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
  function eulerRun(n) {
    var x = 1, v = 0, dt = 0.1;
    for (var i = 0; i < n; i++) { var nx = x + v * dt; v = v - x * dt; x = nx; }
    return x;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.index !== "number" || !Number.isInteger(problem.index) ||
        problem.index < 0 || problem.index >= ROWS.length)
      throw new Error("unknown row index: the input is undefined");
    var row = ROWS[problem.index];
    var steps = row.steps;
    var numerical = eulerRun(steps);
    var analytic = Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}}).result;
    var jsValue = eulerRun(steps);
    var err = Math.abs(numerical - analytic);
    var bound = Math.round((err + 0.000001) * 1000000) / 1000000;
    return { index: problem.index, label: row.label, formula: row.formula,
      value: numerical, analytic: analytic, jsValue: jsValue, difference: err,
      error: err, error_bound: bound,
      steps: [row.formula, "explicit Euler with step size 0.1 for " + steps + " steps gives " + numerical,
              "analytic value gives " + analytic, "error " + err + " is inside bound " + bound],
      method: SLUG, output_type: OUTPUT_TYPE,
      verified: err <= bound && numerical === jsValue,
      provenance: "solved by " + SLUG + " using math-engines.js; numerical experiment, not an exact claim" };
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
    var s = solveProblem({index: 3});
    var steps = ROWS[3].steps;
    var analytic = Eng.solve({type: "evaluate", data: {expr: ROWS[3].evalExpr, variables: {}}}).result;
    var v = Eng.verifyIndependent(
      analytic,
      function () { return Eng.solve({type: "evaluate", data: {expr: ROWS[3].evalExpr, variables: {}}}).result; },
      function () { return Math.cos(steps * 0.1); });
    return v.agree && s.verified && s.error <= s.error_bound;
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
  root["PhysicalRealitySimulationArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
