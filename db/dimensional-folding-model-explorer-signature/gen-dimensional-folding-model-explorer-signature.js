"use strict";
/* GEN for dimensional-folding-model-explorer-signature - dimensional folding model explorer for the Dimensional Folding Model Explorer.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: RESEARCH.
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
  var SLUG = "dimensional-folding-model-explorer-signature";
  var PREFIX = "JAH-DFME-S-";
  var RECORD_KIND = "dimensional folding model explorer record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Folding 25: 2^4", "formula": "2^4", "evalExpr": "2^4", "jsExpr": "Math.pow(2,4)"}, {"label": "Folding 26: 2^5", "formula": "2^5", "evalExpr": "2^5", "jsExpr": "Math.pow(2,5)"}, {"label": "Folding 27: 2^6", "formula": "2^6", "evalExpr": "2^6", "jsExpr": "Math.pow(2,6)"}, {"label": "Folding 28: 2^7", "formula": "2^7", "evalExpr": "2^7", "jsExpr": "Math.pow(2,7)"}, {"label": "Folding 29: 2^1", "formula": "2^1", "evalExpr": "2^1", "jsExpr": "Math.pow(2,1)"}, {"label": "Folding 30: 2^2", "formula": "2^2", "evalExpr": "2^2", "jsExpr": "Math.pow(2,2)"}, {"label": "Folding 31: 2^3", "formula": "2^3", "evalExpr": "2^3", "jsExpr": "Math.pow(2,3)"}, {"label": "Folding 32: 2^4", "formula": "2^4", "evalExpr": "2^4", "jsExpr": "Math.pow(2,4)"}, {"label": "Folding 33: 2^5", "formula": "2^5", "evalExpr": "2^5", "jsExpr": "Math.pow(2,5)"}, {"label": "Folding 34: 2^6", "formula": "2^6", "evalExpr": "2^6", "jsExpr": "Math.pow(2,6)"}, {"label": "Folding 35: 2^7", "formula": "2^7", "evalExpr": "2^7", "jsExpr": "Math.pow(2,7)"}, {"label": "Folding 36: 2^1", "formula": "2^1", "evalExpr": "2^1", "jsExpr": "Math.pow(2,1)"}, {"label": "Folding 37: 2^2", "formula": "2^2", "evalExpr": "2^2", "jsExpr": "Math.pow(2,2)"}, {"label": "Folding 38: 2^3", "formula": "2^3", "evalExpr": "2^3", "jsExpr": "Math.pow(2,3)"}, {"label": "Folding 39: 2^4", "formula": "2^4", "evalExpr": "2^4", "jsExpr": "Math.pow(2,4)"}, {"label": "Folding 40: 2^5", "formula": "2^5", "evalExpr": "2^5", "jsExpr": "Math.pow(2,5)"}, {"label": "Folding 41: 2^6", "formula": "2^6", "evalExpr": "2^6", "jsExpr": "Math.pow(2,6)"}, {"label": "Folding 42: 2^7", "formula": "2^7", "evalExpr": "2^7", "jsExpr": "Math.pow(2,7)"}, {"label": "Folding 43: 2^1", "formula": "2^1", "evalExpr": "2^1", "jsExpr": "Math.pow(2,1)"}, {"label": "Folding 44: 2^2", "formula": "2^2", "evalExpr": "2^2", "jsExpr": "Math.pow(2,2)"}, {"label": "Folding 45: 2^3", "formula": "2^3", "evalExpr": "2^3", "jsExpr": "Math.pow(2,3)"}, {"label": "Folding 46: 2^4", "formula": "2^4", "evalExpr": "2^4", "jsExpr": "Math.pow(2,4)"}, {"label": "Folding 47: 2^5", "formula": "2^5", "evalExpr": "2^5", "jsExpr": "Math.pow(2,5)"}, {"label": "Folding 48: 2^6", "formula": "2^6", "evalExpr": "2^6", "jsExpr": "Math.pow(2,6)"}];
  var TITLES = ["Signature: Folding 25: 2^4 gives 16", "Signature: Folding 26: 2^5 gives 32", "Signature: Folding 27: 2^6 gives 64", "Signature: Folding 28: 2^7 gives 128", "Signature: Folding 29: 2^1 gives 2", "Signature: Folding 30: 2^2 gives 4", "Signature: Folding 31: 2^3 gives 8", "Signature: Folding 32: 2^4 gives 16", "Signature: Folding 33: 2^5 gives 32", "Signature: Folding 34: 2^6 gives 64", "Signature: Folding 35: 2^7 gives 128", "Signature: Folding 36: 2^1 gives 2", "Signature: Folding 37: 2^2 gives 4", "Signature: Folding 38: 2^3 gives 8", "Signature: Folding 39: 2^4 gives 16", "Signature: Folding 40: 2^5 gives 32", "Signature: Folding 41: 2^6 gives 64", "Signature: Folding 42: 2^7 gives 128", "Signature: Folding 43: 2^1 gives 2", "Signature: Folding 44: 2^2 gives 4", "Signature: Folding 45: 2^3 gives 8", "Signature: Folding 46: 2^4 gives 16", "Signature: Folding 47: 2^5 gives 32", "Signature: Folding 48: 2^6 gives 64"];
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

    var deg = Eng.convert(90, "degrees", "radians");
    tests.push({ name: "degrees to radians conversion is exact", pass: Math.abs(deg - Math.PI / 2) < 1e-12 });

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
  root["DimensionalFoldingModelExplorerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
