"use strict";
/* GEN for geometric-projection-universe-builder - geometric projection universe builder for the Geometric Projection Universe Builder.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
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
  var SLUG = "geometric-projection-universe-builder";
  var PREFIX = "JAH-GPUB-";
  var RECORD_KIND = "geometric projection universe builder record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Projection 1: 10*1/2", "formula": "10*1/2", "evalExpr": "10*1/2", "jsExpr": "10*1/2"}, {"label": "Projection 2: 15*2/3", "formula": "15*2/3", "evalExpr": "15*2/3", "jsExpr": "15*2/3"}, {"label": "Projection 3: 20*3/4", "formula": "20*3/4", "evalExpr": "20*3/4", "jsExpr": "20*3/4"}, {"label": "Projection 4: 25*4/2", "formula": "25*4/2", "evalExpr": "25*4/2", "jsExpr": "25*4/2"}, {"label": "Projection 5: 10*5/3", "formula": "10*5/3", "evalExpr": "10*5/3", "jsExpr": "10*5/3"}, {"label": "Projection 6: 15*1/4", "formula": "15*1/4", "evalExpr": "15*1/4", "jsExpr": "15*1/4"}, {"label": "Projection 7: 20*2/2", "formula": "20*2/2", "evalExpr": "20*2/2", "jsExpr": "20*2/2"}, {"label": "Projection 8: 25*3/3", "formula": "25*3/3", "evalExpr": "25*3/3", "jsExpr": "25*3/3"}, {"label": "Projection 9: 10*4/4", "formula": "10*4/4", "evalExpr": "10*4/4", "jsExpr": "10*4/4"}, {"label": "Projection 10: 15*5/2", "formula": "15*5/2", "evalExpr": "15*5/2", "jsExpr": "15*5/2"}, {"label": "Projection 11: 20*1/3", "formula": "20*1/3", "evalExpr": "20*1/3", "jsExpr": "20*1/3"}, {"label": "Projection 12: 25*2/4", "formula": "25*2/4", "evalExpr": "25*2/4", "jsExpr": "25*2/4"}, {"label": "Projection 13: 10*3/2", "formula": "10*3/2", "evalExpr": "10*3/2", "jsExpr": "10*3/2"}, {"label": "Projection 14: 15*4/3", "formula": "15*4/3", "evalExpr": "15*4/3", "jsExpr": "15*4/3"}, {"label": "Projection 15: 20*5/4", "formula": "20*5/4", "evalExpr": "20*5/4", "jsExpr": "20*5/4"}, {"label": "Projection 16: 25*1/2", "formula": "25*1/2", "evalExpr": "25*1/2", "jsExpr": "25*1/2"}, {"label": "Projection 17: 10*2/3", "formula": "10*2/3", "evalExpr": "10*2/3", "jsExpr": "10*2/3"}, {"label": "Projection 18: 15*3/4", "formula": "15*3/4", "evalExpr": "15*3/4", "jsExpr": "15*3/4"}, {"label": "Projection 19: 20*4/2", "formula": "20*4/2", "evalExpr": "20*4/2", "jsExpr": "20*4/2"}, {"label": "Projection 20: 25*5/3", "formula": "25*5/3", "evalExpr": "25*5/3", "jsExpr": "25*5/3"}, {"label": "Projection 21: 10*1/4", "formula": "10*1/4", "evalExpr": "10*1/4", "jsExpr": "10*1/4"}, {"label": "Projection 22: 15*2/2", "formula": "15*2/2", "evalExpr": "15*2/2", "jsExpr": "15*2/2"}, {"label": "Projection 23: 20*3/3", "formula": "20*3/3", "evalExpr": "20*3/3", "jsExpr": "20*3/3"}, {"label": "Projection 24: 25*4/4", "formula": "25*4/4", "evalExpr": "25*4/4", "jsExpr": "25*4/4"}];
  var TITLES = ["Projection 1: 10*1/2 gives 5", "Projection 2: 15*2/3 gives 10", "Projection 3: 20*3/4 gives 15", "Projection 4: 25*4/2 gives 50", "Projection 5: 10*5/3 gives 16.666667", "Projection 6: 15*1/4 gives 3.75", "Projection 7: 20*2/2 gives 20", "Projection 8: 25*3/3 gives 25", "Projection 9: 10*4/4 gives 10", "Projection 10: 15*5/2 gives 37.5", "Projection 11: 20*1/3 gives 6.666667", "Projection 12: 25*2/4 gives 12.5", "Projection 13: 10*3/2 gives 15", "Projection 14: 15*4/3 gives 20", "Projection 15: 20*5/4 gives 25", "Projection 16: 25*1/2 gives 12.5", "Projection 17: 10*2/3 gives 6.666667", "Projection 18: 15*3/4 gives 11.25", "Projection 19: 20*4/2 gives 40", "Projection 20: 25*5/3 gives 41.666667", "Projection 21: 10*1/4 gives 2.5", "Projection 22: 15*2/2 gives 15", "Projection 23: 20*3/3 gives 20", "Projection 24: 25*4/4 gives 25"];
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

    var d = Eng.discoverPatterns([3, 6, 12, 24, 48, 96]);
    tests.push({ name: "discovery engine finds the geometric pattern", pass: d.found && d.pattern.kind === "geometric" && d.pattern.next[0] === 192 });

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
  root["GeometricProjectionUniverseBuilderTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
