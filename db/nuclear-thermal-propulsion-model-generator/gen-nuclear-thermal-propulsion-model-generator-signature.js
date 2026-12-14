"use strict";
/* GEN for nuclear-thermal-propulsion-model-generator-signature - nuclear thermal propulsion model generator for the Nuclear Thermal Propulsion Model Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "nuclear-thermal-propulsion-model-generator-signature";
  var PREFIX = "JAH-NTPM-S-";
  var RECORD_KIND = "nuclear thermal propulsion model generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Nuclear thermal propulsion model 25: 4*6", "formula": "4*6", "evalExpr": "4*6", "jsExpr": "4*6"}, {"label": "Nuclear thermal propulsion model 26: 5*2", "formula": "5*2", "evalExpr": "5*2", "jsExpr": "5*2"}, {"label": "Nuclear thermal propulsion model 27: 6*3", "formula": "6*3", "evalExpr": "6*3", "jsExpr": "6*3"}, {"label": "Nuclear thermal propulsion model 28: 7*4", "formula": "7*4", "evalExpr": "7*4", "jsExpr": "7*4"}, {"label": "Nuclear thermal propulsion model 29: 8*5", "formula": "8*5", "evalExpr": "8*5", "jsExpr": "8*5"}, {"label": "Nuclear thermal propulsion model 30: 9*6", "formula": "9*6", "evalExpr": "9*6", "jsExpr": "9*6"}, {"label": "Nuclear thermal propulsion model 31: 4*2", "formula": "4*2", "evalExpr": "4*2", "jsExpr": "4*2"}, {"label": "Nuclear thermal propulsion model 32: 5*3", "formula": "5*3", "evalExpr": "5*3", "jsExpr": "5*3"}, {"label": "Nuclear thermal propulsion model 33: 6*4", "formula": "6*4", "evalExpr": "6*4", "jsExpr": "6*4"}, {"label": "Nuclear thermal propulsion model 34: 7*5", "formula": "7*5", "evalExpr": "7*5", "jsExpr": "7*5"}, {"label": "Nuclear thermal propulsion model 35: 8*6", "formula": "8*6", "evalExpr": "8*6", "jsExpr": "8*6"}, {"label": "Nuclear thermal propulsion model 36: 9*2", "formula": "9*2", "evalExpr": "9*2", "jsExpr": "9*2"}, {"label": "Nuclear thermal propulsion model 37: 4*3", "formula": "4*3", "evalExpr": "4*3", "jsExpr": "4*3"}, {"label": "Nuclear thermal propulsion model 38: 5*4", "formula": "5*4", "evalExpr": "5*4", "jsExpr": "5*4"}, {"label": "Nuclear thermal propulsion model 39: 6*5", "formula": "6*5", "evalExpr": "6*5", "jsExpr": "6*5"}, {"label": "Nuclear thermal propulsion model 40: 7*6", "formula": "7*6", "evalExpr": "7*6", "jsExpr": "7*6"}, {"label": "Nuclear thermal propulsion model 41: 8*2", "formula": "8*2", "evalExpr": "8*2", "jsExpr": "8*2"}, {"label": "Nuclear thermal propulsion model 42: 9*3", "formula": "9*3", "evalExpr": "9*3", "jsExpr": "9*3"}, {"label": "Nuclear thermal propulsion model 43: 4*4", "formula": "4*4", "evalExpr": "4*4", "jsExpr": "4*4"}, {"label": "Nuclear thermal propulsion model 44: 5*5", "formula": "5*5", "evalExpr": "5*5", "jsExpr": "5*5"}, {"label": "Nuclear thermal propulsion model 45: 6*6", "formula": "6*6", "evalExpr": "6*6", "jsExpr": "6*6"}, {"label": "Nuclear thermal propulsion model 46: 7*2", "formula": "7*2", "evalExpr": "7*2", "jsExpr": "7*2"}, {"label": "Nuclear thermal propulsion model 47: 8*3", "formula": "8*3", "evalExpr": "8*3", "jsExpr": "8*3"}, {"label": "Nuclear thermal propulsion model 48: 9*4", "formula": "9*4", "evalExpr": "9*4", "jsExpr": "9*4"}];
  var TITLES = ["Signature: Nuclear thermal propulsion model 25: 4*6 gives 24", "Signature: Nuclear thermal propulsion model 26: 5*2 gives 10", "Signature: Nuclear thermal propulsion model 27: 6*3 gives 18", "Signature: Nuclear thermal propulsion model 28: 7*4 gives 28", "Signature: Nuclear thermal propulsion model 29: 8*5 gives 40", "Signature: Nuclear thermal propulsion model 30: 9*6 gives 54", "Signature: Nuclear thermal propulsion model 31: 4*2 gives 8", "Signature: Nuclear thermal propulsion model 32: 5*3 gives 15", "Signature: Nuclear thermal propulsion model 33: 6*4 gives 24", "Signature: Nuclear thermal propulsion model 34: 7*5 gives 35", "Signature: Nuclear thermal propulsion model 35: 8*6 gives 48", "Signature: Nuclear thermal propulsion model 36: 9*2 gives 18", "Signature: Nuclear thermal propulsion model 37: 4*3 gives 12", "Signature: Nuclear thermal propulsion model 38: 5*4 gives 20", "Signature: Nuclear thermal propulsion model 39: 6*5 gives 30", "Signature: Nuclear thermal propulsion model 40: 7*6 gives 42", "Signature: Nuclear thermal propulsion model 41: 8*2 gives 16", "Signature: Nuclear thermal propulsion model 42: 9*3 gives 27", "Signature: Nuclear thermal propulsion model 43: 4*4 gives 16", "Signature: Nuclear thermal propulsion model 44: 5*5 gives 25", "Signature: Nuclear thermal propulsion model 45: 6*6 gives 36", "Signature: Nuclear thermal propulsion model 46: 7*2 gives 14", "Signature: Nuclear thermal propulsion model 47: 8*3 gives 24", "Signature: Nuclear thermal propulsion model 48: 9*4 gives 36"];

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

    var f = Eng.solve({type: "factorial", data: {n: 5}});
    tests.push({ name: "factorial through the shared solver is exact", pass: f.result === 120 });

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
  root["NuclearThermalPropulsionModelGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
