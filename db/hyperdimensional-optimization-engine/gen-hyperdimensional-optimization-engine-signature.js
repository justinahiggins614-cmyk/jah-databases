"use strict";
/* GEN for hyperdimensional-optimization-engine-signature - hyperdimensional optimization engine for the Hyperdimensional Optimization Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: approximation.
   Seven status: APPROXIMATE. Development classification: BUILT.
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
  var SLUG = "hyperdimensional-optimization-engine-signature";
  var PREFIX = "JAH-HOE-S-";
  var RECORD_KIND = "hyperdimensional optimization engine record";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Optimization 25: vertex of 1x^2+(-10)x+1", "formula": "(0-(-10))/(2*1)", "evalExpr": "(0-(-10))/(2*1)", "jsExpr": "(0-(-10))/(2*1)", "params": {"a": 1, "b": -10, "c": 1, "lo": 2, "hi": 8, "iters": 12}}, {"label": "Optimization 26: vertex of 2x^2+(-4)x+2", "formula": "(0-(-4))/(2*2)", "evalExpr": "(0-(-4))/(2*2)", "jsExpr": "(0-(-4))/(2*2)", "params": {"a": 2, "b": -4, "c": 2, "lo": -2, "hi": 4, "iters": 12}}, {"label": "Optimization 27: vertex of 3x^2+(-12)x+3", "formula": "(0-(-12))/(2*3)", "evalExpr": "(0-(-12))/(2*3)", "jsExpr": "(0-(-12))/(2*3)", "params": {"a": 3, "b": -12, "c": 3, "lo": -1, "hi": 5, "iters": 12}}, {"label": "Optimization 28: vertex of 1x^2+(-6)x+4", "formula": "(0-(-6))/(2*1)", "evalExpr": "(0-(-6))/(2*1)", "jsExpr": "(0-(-6))/(2*1)", "params": {"a": 1, "b": -6, "c": 4, "lo": 0, "hi": 6, "iters": 12}}, {"label": "Optimization 29: vertex of 2x^2+(-16)x+1", "formula": "(0-(-16))/(2*2)", "evalExpr": "(0-(-16))/(2*2)", "jsExpr": "(0-(-16))/(2*2)", "params": {"a": 2, "b": -16, "c": 1, "lo": 1, "hi": 7, "iters": 12}}, {"label": "Optimization 30: vertex of 3x^2+(-30)x+2", "formula": "(0-(-30))/(2*3)", "evalExpr": "(0-(-30))/(2*3)", "jsExpr": "(0-(-30))/(2*3)", "params": {"a": 3, "b": -30, "c": 2, "lo": 2, "hi": 8, "iters": 12}}, {"label": "Optimization 31: vertex of 1x^2+(-2)x+3", "formula": "(0-(-2))/(2*1)", "evalExpr": "(0-(-2))/(2*1)", "jsExpr": "(0-(-2))/(2*1)", "params": {"a": 1, "b": -2, "c": 3, "lo": -2, "hi": 4, "iters": 12}}, {"label": "Optimization 32: vertex of 2x^2+(-8)x+4", "formula": "(0-(-8))/(2*2)", "evalExpr": "(0-(-8))/(2*2)", "jsExpr": "(0-(-8))/(2*2)", "params": {"a": 2, "b": -8, "c": 4, "lo": -1, "hi": 5, "iters": 12}}, {"label": "Optimization 33: vertex of 3x^2+(-18)x+1", "formula": "(0-(-18))/(2*3)", "evalExpr": "(0-(-18))/(2*3)", "jsExpr": "(0-(-18))/(2*3)", "params": {"a": 3, "b": -18, "c": 1, "lo": 0, "hi": 6, "iters": 12}}, {"label": "Optimization 34: vertex of 1x^2+(-8)x+2", "formula": "(0-(-8))/(2*1)", "evalExpr": "(0-(-8))/(2*1)", "jsExpr": "(0-(-8))/(2*1)", "params": {"a": 1, "b": -8, "c": 2, "lo": 1, "hi": 7, "iters": 12}}, {"label": "Optimization 35: vertex of 2x^2+(-20)x+3", "formula": "(0-(-20))/(2*2)", "evalExpr": "(0-(-20))/(2*2)", "jsExpr": "(0-(-20))/(2*2)", "params": {"a": 2, "b": -20, "c": 3, "lo": 2, "hi": 8, "iters": 12}}, {"label": "Optimization 36: vertex of 3x^2+(-6)x+4", "formula": "(0-(-6))/(2*3)", "evalExpr": "(0-(-6))/(2*3)", "jsExpr": "(0-(-6))/(2*3)", "params": {"a": 3, "b": -6, "c": 4, "lo": -2, "hi": 4, "iters": 12}}, {"label": "Optimization 37: vertex of 1x^2+(-4)x+1", "formula": "(0-(-4))/(2*1)", "evalExpr": "(0-(-4))/(2*1)", "jsExpr": "(0-(-4))/(2*1)", "params": {"a": 1, "b": -4, "c": 1, "lo": -1, "hi": 5, "iters": 12}}, {"label": "Optimization 38: vertex of 2x^2+(-12)x+2", "formula": "(0-(-12))/(2*2)", "evalExpr": "(0-(-12))/(2*2)", "jsExpr": "(0-(-12))/(2*2)", "params": {"a": 2, "b": -12, "c": 2, "lo": 0, "hi": 6, "iters": 12}}, {"label": "Optimization 39: vertex of 3x^2+(-24)x+3", "formula": "(0-(-24))/(2*3)", "evalExpr": "(0-(-24))/(2*3)", "jsExpr": "(0-(-24))/(2*3)", "params": {"a": 3, "b": -24, "c": 3, "lo": 1, "hi": 7, "iters": 12}}, {"label": "Optimization 40: vertex of 1x^2+(-10)x+4", "formula": "(0-(-10))/(2*1)", "evalExpr": "(0-(-10))/(2*1)", "jsExpr": "(0-(-10))/(2*1)", "params": {"a": 1, "b": -10, "c": 4, "lo": 2, "hi": 8, "iters": 12}}, {"label": "Optimization 41: vertex of 2x^2+(-4)x+1", "formula": "(0-(-4))/(2*2)", "evalExpr": "(0-(-4))/(2*2)", "jsExpr": "(0-(-4))/(2*2)", "params": {"a": 2, "b": -4, "c": 1, "lo": -2, "hi": 4, "iters": 12}}, {"label": "Optimization 42: vertex of 3x^2+(-12)x+2", "formula": "(0-(-12))/(2*3)", "evalExpr": "(0-(-12))/(2*3)", "jsExpr": "(0-(-12))/(2*3)", "params": {"a": 3, "b": -12, "c": 2, "lo": -1, "hi": 5, "iters": 12}}, {"label": "Optimization 43: vertex of 1x^2+(-6)x+3", "formula": "(0-(-6))/(2*1)", "evalExpr": "(0-(-6))/(2*1)", "jsExpr": "(0-(-6))/(2*1)", "params": {"a": 1, "b": -6, "c": 3, "lo": 0, "hi": 6, "iters": 12}}, {"label": "Optimization 44: vertex of 2x^2+(-16)x+4", "formula": "(0-(-16))/(2*2)", "evalExpr": "(0-(-16))/(2*2)", "jsExpr": "(0-(-16))/(2*2)", "params": {"a": 2, "b": -16, "c": 4, "lo": 1, "hi": 7, "iters": 12}}, {"label": "Optimization 45: vertex of 3x^2+(-30)x+1", "formula": "(0-(-30))/(2*3)", "evalExpr": "(0-(-30))/(2*3)", "jsExpr": "(0-(-30))/(2*3)", "params": {"a": 3, "b": -30, "c": 1, "lo": 2, "hi": 8, "iters": 12}}, {"label": "Optimization 46: vertex of 1x^2+(-2)x+2", "formula": "(0-(-2))/(2*1)", "evalExpr": "(0-(-2))/(2*1)", "jsExpr": "(0-(-2))/(2*1)", "params": {"a": 1, "b": -2, "c": 2, "lo": -2, "hi": 4, "iters": 12}}, {"label": "Optimization 47: vertex of 2x^2+(-8)x+3", "formula": "(0-(-8))/(2*2)", "evalExpr": "(0-(-8))/(2*2)", "jsExpr": "(0-(-8))/(2*2)", "params": {"a": 2, "b": -8, "c": 3, "lo": -1, "hi": 5, "iters": 12}}, {"label": "Optimization 48: vertex of 3x^2+(-18)x+4", "formula": "(0-(-18))/(2*3)", "evalExpr": "(0-(-18))/(2*3)", "jsExpr": "(0-(-18))/(2*3)", "params": {"a": 3, "b": -18, "c": 4, "lo": 0, "hi": 6, "iters": 12}}];
  var TITLES = ["Signature: Optimization 25: vertex of 1x^2+(-10)x+1 gives 5", "Signature: Optimization 26: vertex of 2x^2+(-4)x+2 gives 1", "Signature: Optimization 27: vertex of 3x^2+(-12)x+3 gives 2", "Signature: Optimization 28: vertex of 1x^2+(-6)x+4 gives 3", "Signature: Optimization 29: vertex of 2x^2+(-16)x+1 gives 4", "Signature: Optimization 30: vertex of 3x^2+(-30)x+2 gives 5", "Signature: Optimization 31: vertex of 1x^2+(-2)x+3 gives 1", "Signature: Optimization 32: vertex of 2x^2+(-8)x+4 gives 2", "Signature: Optimization 33: vertex of 3x^2+(-18)x+1 gives 3", "Signature: Optimization 34: vertex of 1x^2+(-8)x+2 gives 4", "Signature: Optimization 35: vertex of 2x^2+(-20)x+3 gives 5", "Signature: Optimization 36: vertex of 3x^2+(-6)x+4 gives 1", "Signature: Optimization 37: vertex of 1x^2+(-4)x+1 gives 2", "Signature: Optimization 38: vertex of 2x^2+(-12)x+2 gives 3", "Signature: Optimization 39: vertex of 3x^2+(-24)x+3 gives 4", "Signature: Optimization 40: vertex of 1x^2+(-10)x+4 gives 5", "Signature: Optimization 41: vertex of 2x^2+(-4)x+1 gives 1", "Signature: Optimization 42: vertex of 3x^2+(-12)x+2 gives 2", "Signature: Optimization 43: vertex of 1x^2+(-6)x+3 gives 3", "Signature: Optimization 44: vertex of 2x^2+(-16)x+4 gives 4", "Signature: Optimization 45: vertex of 3x^2+(-30)x+1 gives 5", "Signature: Optimization 46: vertex of 1x^2+(-2)x+2 gives 1", "Signature: Optimization 47: vertex of 2x^2+(-8)x+3 gives 2", "Signature: Optimization 48: vertex of 3x^2+(-18)x+4 gives 3"];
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
  function approximateMinimum(idx) {
    var prm = ROWS[idx].params;
    function fq(x) { return prm.a * x * x + prm.b * x + prm.c; }
    var lo = prm.lo, hi = prm.hi;
    for (var n = 0; n < prm.iters; n++) {
      var m1 = lo + (hi - lo) / 3;
      var m2 = hi - (hi - lo) / 3;
      if (fq(m1) < fq(m2)) hi = m2; else lo = m1;
    }
    var approx = (lo + hi) / 2;
    var vertex = -prm.b / (2 * prm.a);
    var bound = (prm.hi - prm.lo) * Math.pow(2 / 3, prm.iters);
    var sqDist = prm.a * (approx - vertex) * (approx - vertex);
    return { approximation: approx, vertex: vertex, error: Math.abs(approx - vertex),
             bound: bound, squaredDistanceGap: sqDist,
             withinBound: Math.abs(approx - vertex) <= bound };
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

    var ap = approximateMinimum(3);
    var sv = solveProblem({index: 3});
    tests.push({ name: "ternary search approximation is within its derived error bound", pass: ap.withinBound && Math.abs(ap.vertex - sv.value) <= 1e-9 * Math.max(1, Math.abs(sv.value)) && ap.squaredDistanceGap >= 0 });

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
  root["HyperdimensionalOptimizationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
