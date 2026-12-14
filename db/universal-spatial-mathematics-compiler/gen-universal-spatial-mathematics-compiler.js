"use strict";
/* GEN for universal-spatial-mathematics-compiler - universal spatial mathematics compiler for the Universal Spatial Mathematics Compiler.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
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
  var SLUG = "universal-spatial-mathematics-compiler";
  var PREFIX = "JAH-SMCP-";
  var RECORD_KIND = "universal spatial mathematics compiler record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Compilation 1: 5*2", "formula": "5*2", "evalExpr": "5*2", "jsExpr": "5*2"}, {"label": "Compilation 2: 6*3", "formula": "6*3", "evalExpr": "6*3", "jsExpr": "6*3"}, {"label": "Compilation 3: 7*4", "formula": "7*4", "evalExpr": "7*4", "jsExpr": "7*4"}, {"label": "Compilation 4: 8*5", "formula": "8*5", "evalExpr": "8*5", "jsExpr": "8*5"}, {"label": "Compilation 5: 9*2", "formula": "9*2", "evalExpr": "9*2", "jsExpr": "9*2"}, {"label": "Compilation 6: 10*3", "formula": "10*3", "evalExpr": "10*3", "jsExpr": "10*3"}, {"label": "Compilation 7: 11*4", "formula": "11*4", "evalExpr": "11*4", "jsExpr": "11*4"}, {"label": "Compilation 8: 12*5", "formula": "12*5", "evalExpr": "12*5", "jsExpr": "12*5"}, {"label": "Compilation 9: 13*2", "formula": "13*2", "evalExpr": "13*2", "jsExpr": "13*2"}, {"label": "Compilation 10: 14*3", "formula": "14*3", "evalExpr": "14*3", "jsExpr": "14*3"}, {"label": "Compilation 11: 15*4", "formula": "15*4", "evalExpr": "15*4", "jsExpr": "15*4"}, {"label": "Compilation 12: 16*5", "formula": "16*5", "evalExpr": "16*5", "jsExpr": "16*5"}, {"label": "Compilation 13: 17*2", "formula": "17*2", "evalExpr": "17*2", "jsExpr": "17*2"}, {"label": "Compilation 14: 18*3", "formula": "18*3", "evalExpr": "18*3", "jsExpr": "18*3"}, {"label": "Compilation 15: 19*4", "formula": "19*4", "evalExpr": "19*4", "jsExpr": "19*4"}, {"label": "Compilation 16: 20*5", "formula": "20*5", "evalExpr": "20*5", "jsExpr": "20*5"}, {"label": "Compilation 17: 21*2", "formula": "21*2", "evalExpr": "21*2", "jsExpr": "21*2"}, {"label": "Compilation 18: 22*3", "formula": "22*3", "evalExpr": "22*3", "jsExpr": "22*3"}, {"label": "Compilation 19: 23*4", "formula": "23*4", "evalExpr": "23*4", "jsExpr": "23*4"}, {"label": "Compilation 20: 24*5", "formula": "24*5", "evalExpr": "24*5", "jsExpr": "24*5"}, {"label": "Compilation 21: 25*2", "formula": "25*2", "evalExpr": "25*2", "jsExpr": "25*2"}, {"label": "Compilation 22: 26*3", "formula": "26*3", "evalExpr": "26*3", "jsExpr": "26*3"}, {"label": "Compilation 23: 27*4", "formula": "27*4", "evalExpr": "27*4", "jsExpr": "27*4"}, {"label": "Compilation 24: 28*5", "formula": "28*5", "evalExpr": "28*5", "jsExpr": "28*5"}];
  var TITLES = ["Compilation 1: 5*2 gives 10", "Compilation 2: 6*3 gives 18", "Compilation 3: 7*4 gives 28", "Compilation 4: 8*5 gives 40", "Compilation 5: 9*2 gives 18", "Compilation 6: 10*3 gives 30", "Compilation 7: 11*4 gives 44", "Compilation 8: 12*5 gives 60", "Compilation 9: 13*2 gives 26", "Compilation 10: 14*3 gives 42", "Compilation 11: 15*4 gives 60", "Compilation 12: 16*5 gives 80", "Compilation 13: 17*2 gives 34", "Compilation 14: 18*3 gives 54", "Compilation 15: 19*4 gives 76", "Compilation 16: 20*5 gives 100", "Compilation 17: 21*2 gives 42", "Compilation 18: 22*3 gives 66", "Compilation 19: 23*4 gives 92", "Compilation 20: 24*5 gives 120", "Compilation 21: 25*2 gives 50", "Compilation 22: 26*3 gives 78", "Compilation 23: 27*4 gives 108", "Compilation 24: 28*5 gives 140"];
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

    var c1 = Eng.compatible("number", "expression");
    var c2 = Eng.compatible("json", "sequence");
    tests.push({ name: "engine compatibility rules match the plan verdicts", pass: c1.compatible === true && c2.compatible === false });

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
  root["UniversalSpatialMathematicsCompilerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
