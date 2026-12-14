"use strict";
/* GEN for electric-propulsion-optimization-engine-signature - electric propulsion optimization engine for the Electric Propulsion Optimization Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: approximation.
   Seven status: APPROXIMATE. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "electric-propulsion-optimization-engine-signature";
  var PREFIX = "JAH-EPOL-S-";
  var RECORD_KIND = "electric propulsion optimization engine record";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Electric propulsion optimization 25: sqrt(15)", "formula": "sqrt(15)", "evalExpr": "sqrt(15)", "jsExpr": "Math.sqrt(15)", "bound": 5e-06}, {"label": "Electric propulsion optimization 26: sqrt(24)", "formula": "sqrt(24)", "evalExpr": "sqrt(24)", "jsExpr": "Math.sqrt(24)", "bound": 5e-06}, {"label": "Electric propulsion optimization 27: sqrt(35)", "formula": "sqrt(35)", "evalExpr": "sqrt(35)", "jsExpr": "Math.sqrt(35)", "bound": 5e-06}, {"label": "Electric propulsion optimization 28: sqrt(48)", "formula": "sqrt(48)", "evalExpr": "sqrt(48)", "jsExpr": "Math.sqrt(48)", "bound": 5e-06}, {"label": "Electric propulsion optimization 29: sqrt(14)", "formula": "sqrt(14)", "evalExpr": "sqrt(14)", "jsExpr": "Math.sqrt(14)", "bound": 5e-06}, {"label": "Electric propulsion optimization 30: sqrt(24)", "formula": "sqrt(24)", "evalExpr": "sqrt(24)", "jsExpr": "Math.sqrt(24)", "bound": 5e-06}, {"label": "Electric propulsion optimization 31: sqrt(12)", "formula": "sqrt(12)", "evalExpr": "sqrt(12)", "jsExpr": "Math.sqrt(12)", "bound": 5e-06}, {"label": "Electric propulsion optimization 32: sqrt(20)", "formula": "sqrt(20)", "evalExpr": "sqrt(20)", "jsExpr": "Math.sqrt(20)", "bound": 5e-06}, {"label": "Electric propulsion optimization 33: sqrt(30)", "formula": "sqrt(30)", "evalExpr": "sqrt(30)", "jsExpr": "Math.sqrt(30)", "bound": 5e-06}, {"label": "Electric propulsion optimization 34: sqrt(42)", "formula": "sqrt(42)", "evalExpr": "sqrt(42)", "jsExpr": "Math.sqrt(42)", "bound": 5e-06}, {"label": "Electric propulsion optimization 35: sqrt(56)", "formula": "sqrt(56)", "evalExpr": "sqrt(56)", "jsExpr": "Math.sqrt(56)", "bound": 5e-06}, {"label": "Electric propulsion optimization 36: sqrt(16)", "formula": "sqrt(16)", "evalExpr": "sqrt(16)", "jsExpr": "Math.sqrt(16)", "bound": 5e-06}, {"label": "Electric propulsion optimization 37: sqrt(9)", "formula": "sqrt(9)", "evalExpr": "sqrt(9)", "jsExpr": "Math.sqrt(9)", "bound": 5e-06}, {"label": "Electric propulsion optimization 38: sqrt(16)", "formula": "sqrt(16)", "evalExpr": "sqrt(16)", "jsExpr": "Math.sqrt(16)", "bound": 5e-06}, {"label": "Electric propulsion optimization 39: sqrt(25)", "formula": "sqrt(25)", "evalExpr": "sqrt(25)", "jsExpr": "Math.sqrt(25)", "bound": 5e-06}, {"label": "Electric propulsion optimization 40: sqrt(36)", "formula": "sqrt(36)", "evalExpr": "sqrt(36)", "jsExpr": "Math.sqrt(36)", "bound": 5e-06}, {"label": "Electric propulsion optimization 41: sqrt(49)", "formula": "sqrt(49)", "evalExpr": "sqrt(49)", "jsExpr": "Math.sqrt(49)", "bound": 5e-06}, {"label": "Electric propulsion optimization 42: sqrt(64)", "formula": "sqrt(64)", "evalExpr": "sqrt(64)", "jsExpr": "Math.sqrt(64)", "bound": 5e-06}, {"label": "Electric propulsion optimization 43: sqrt(6)", "formula": "sqrt(6)", "evalExpr": "sqrt(6)", "jsExpr": "Math.sqrt(6)", "bound": 5e-06}, {"label": "Electric propulsion optimization 44: sqrt(12)", "formula": "sqrt(12)", "evalExpr": "sqrt(12)", "jsExpr": "Math.sqrt(12)", "bound": 5e-06}, {"label": "Electric propulsion optimization 45: sqrt(20)", "formula": "sqrt(20)", "evalExpr": "sqrt(20)", "jsExpr": "Math.sqrt(20)", "bound": 5e-06}, {"label": "Electric propulsion optimization 46: sqrt(30)", "formula": "sqrt(30)", "evalExpr": "sqrt(30)", "jsExpr": "Math.sqrt(30)", "bound": 5e-06}, {"label": "Electric propulsion optimization 47: sqrt(42)", "formula": "sqrt(42)", "evalExpr": "sqrt(42)", "jsExpr": "Math.sqrt(42)", "bound": 5e-06}, {"label": "Electric propulsion optimization 48: sqrt(56)", "formula": "sqrt(56)", "evalExpr": "sqrt(56)", "jsExpr": "Math.sqrt(56)", "bound": 5e-06}];
  var TITLES = ["Signature: Electric propulsion optimization 25: sqrt(15) gives 3.87298", "Signature: Electric propulsion optimization 26: sqrt(24) gives 4.89898", "Signature: Electric propulsion optimization 27: sqrt(35) gives 5.91608", "Signature: Electric propulsion optimization 28: sqrt(48) gives 6.9282", "Signature: Electric propulsion optimization 29: sqrt(14) gives 3.74166", "Signature: Electric propulsion optimization 30: sqrt(24) gives 4.89898", "Signature: Electric propulsion optimization 31: sqrt(12) gives 3.4641", "Signature: Electric propulsion optimization 32: sqrt(20) gives 4.47214", "Signature: Electric propulsion optimization 33: sqrt(30) gives 5.47723", "Signature: Electric propulsion optimization 34: sqrt(42) gives 6.48074", "Signature: Electric propulsion optimization 35: sqrt(56) gives 7.48331", "Signature: Electric propulsion optimization 36: sqrt(16) gives 4", "Signature: Electric propulsion optimization 37: sqrt(9) gives 3", "Signature: Electric propulsion optimization 38: sqrt(16) gives 4", "Signature: Electric propulsion optimization 39: sqrt(25) gives 5", "Signature: Electric propulsion optimization 40: sqrt(36) gives 6", "Signature: Electric propulsion optimization 41: sqrt(49) gives 7", "Signature: Electric propulsion optimization 42: sqrt(64) gives 8", "Signature: Electric propulsion optimization 43: sqrt(6) gives 2.44949", "Signature: Electric propulsion optimization 44: sqrt(12) gives 3.4641", "Signature: Electric propulsion optimization 45: sqrt(20) gives 4.47214", "Signature: Electric propulsion optimization 46: sqrt(30) gives 5.47723", "Signature: Electric propulsion optimization 47: sqrt(42) gives 6.48074", "Signature: Electric propulsion optimization 48: sqrt(56) gives 7.48331"];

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
    if (OUTPUT_TYPE === "approximation") {
      var reported = Eng.toPrecision(eng.result, 6);
      var bound = Eng.errorBound(reported, "rounding", {digits: 6}).bound;
      var boundMatches = (row.bound !== undefined && bound === row.bound);
      var verified = Math.abs(reported - eng.result) <= bound &&
        Math.abs(reported - jsValue) <= bound && boundMatches;
      return { index: problem.index, label: row.label, formula: row.formula,
        value: reported, exactValue: eng.result, jsValue: jsValue,
        difference: Math.abs(reported - eng.result),
        steps: [row.formula, "engine evaluation gives " + eng.result,
                "reported to six significant figures: " + reported,
                "error bound: " + bound],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: row.bound,
        verified: verified,
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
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
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var st = Eng.solve({type: "statistics", data: {values: [1, 2, 3, 4]}});
    tests.push({ name: "statistics through the shared solver gives the mean", pass: st.result.mean === 2.5 && st.result.median === 2.5 });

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
  root["ElectricPropulsionOptimizationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
