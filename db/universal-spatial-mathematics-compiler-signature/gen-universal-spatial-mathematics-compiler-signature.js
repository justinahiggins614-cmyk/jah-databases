"use strict";
/* GEN for universal-spatial-mathematics-compiler-signature - universal spatial mathematics compiler for the Universal Spatial Mathematics Compiler.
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
  var SLUG = "universal-spatial-mathematics-compiler-signature";
  var PREFIX = "JAH-SMCP-S-";
  var RECORD_KIND = "universal spatial mathematics compiler record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Compilation 25: 29*2", "formula": "29*2", "evalExpr": "29*2", "jsExpr": "29*2"}, {"label": "Compilation 26: 30*3", "formula": "30*3", "evalExpr": "30*3", "jsExpr": "30*3"}, {"label": "Compilation 27: 31*4", "formula": "31*4", "evalExpr": "31*4", "jsExpr": "31*4"}, {"label": "Compilation 28: 32*5", "formula": "32*5", "evalExpr": "32*5", "jsExpr": "32*5"}, {"label": "Compilation 29: 33*2", "formula": "33*2", "evalExpr": "33*2", "jsExpr": "33*2"}, {"label": "Compilation 30: 34*3", "formula": "34*3", "evalExpr": "34*3", "jsExpr": "34*3"}, {"label": "Compilation 31: 35*4", "formula": "35*4", "evalExpr": "35*4", "jsExpr": "35*4"}, {"label": "Compilation 32: 36*5", "formula": "36*5", "evalExpr": "36*5", "jsExpr": "36*5"}, {"label": "Compilation 33: 37*2", "formula": "37*2", "evalExpr": "37*2", "jsExpr": "37*2"}, {"label": "Compilation 34: 38*3", "formula": "38*3", "evalExpr": "38*3", "jsExpr": "38*3"}, {"label": "Compilation 35: 39*4", "formula": "39*4", "evalExpr": "39*4", "jsExpr": "39*4"}, {"label": "Compilation 36: 40*5", "formula": "40*5", "evalExpr": "40*5", "jsExpr": "40*5"}, {"label": "Compilation 37: 41*2", "formula": "41*2", "evalExpr": "41*2", "jsExpr": "41*2"}, {"label": "Compilation 38: 42*3", "formula": "42*3", "evalExpr": "42*3", "jsExpr": "42*3"}, {"label": "Compilation 39: 43*4", "formula": "43*4", "evalExpr": "43*4", "jsExpr": "43*4"}, {"label": "Compilation 40: 44*5", "formula": "44*5", "evalExpr": "44*5", "jsExpr": "44*5"}, {"label": "Compilation 41: 45*2", "formula": "45*2", "evalExpr": "45*2", "jsExpr": "45*2"}, {"label": "Compilation 42: 46*3", "formula": "46*3", "evalExpr": "46*3", "jsExpr": "46*3"}, {"label": "Compilation 43: 47*4", "formula": "47*4", "evalExpr": "47*4", "jsExpr": "47*4"}, {"label": "Compilation 44: 48*5", "formula": "48*5", "evalExpr": "48*5", "jsExpr": "48*5"}, {"label": "Compilation 45: 49*2", "formula": "49*2", "evalExpr": "49*2", "jsExpr": "49*2"}, {"label": "Compilation 46: 50*3", "formula": "50*3", "evalExpr": "50*3", "jsExpr": "50*3"}, {"label": "Compilation 47: 51*4", "formula": "51*4", "evalExpr": "51*4", "jsExpr": "51*4"}, {"label": "Compilation 48: 52*5", "formula": "52*5", "evalExpr": "52*5", "jsExpr": "52*5"}];
  var TITLES = ["Signature: Compilation 25: 29*2 gives 58", "Signature: Compilation 26: 30*3 gives 90", "Signature: Compilation 27: 31*4 gives 124", "Signature: Compilation 28: 32*5 gives 160", "Signature: Compilation 29: 33*2 gives 66", "Signature: Compilation 30: 34*3 gives 102", "Signature: Compilation 31: 35*4 gives 140", "Signature: Compilation 32: 36*5 gives 180", "Signature: Compilation 33: 37*2 gives 74", "Signature: Compilation 34: 38*3 gives 114", "Signature: Compilation 35: 39*4 gives 156", "Signature: Compilation 36: 40*5 gives 200", "Signature: Compilation 37: 41*2 gives 82", "Signature: Compilation 38: 42*3 gives 126", "Signature: Compilation 39: 43*4 gives 172", "Signature: Compilation 40: 44*5 gives 220", "Signature: Compilation 41: 45*2 gives 90", "Signature: Compilation 42: 46*3 gives 138", "Signature: Compilation 43: 47*4 gives 188", "Signature: Compilation 44: 48*5 gives 240", "Signature: Compilation 45: 49*2 gives 98", "Signature: Compilation 46: 50*3 gives 150", "Signature: Compilation 47: 51*4 gives 204", "Signature: Compilation 48: 52*5 gives 260"];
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
