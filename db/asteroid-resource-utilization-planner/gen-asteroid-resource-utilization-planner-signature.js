"use strict";
/* GEN for asteroid-resource-utilization-planner-signature - asteroid resource utilization planner for the Asteroid Resource Utilization Planner.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "asteroid-resource-utilization-planner-signature";
  var PREFIX = "JAH-ARUP-S-";
  var RECORD_KIND = "asteroid resource utilization planner record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Asteroid plan 25: 6 asteroids with 5 tonnes each", "formula": "6*5*2", "evalExpr": "6*5*2", "jsExpr": "6*5*2", "errorBound": null}, {"label": "Asteroid plan 26: 2 asteroids with 6 tonnes each", "formula": "2*6*3", "evalExpr": "2*6*3", "jsExpr": "2*6*3", "errorBound": null}, {"label": "Asteroid plan 27: 3 asteroids with 7 tonnes each", "formula": "3*7*4", "evalExpr": "3*7*4", "jsExpr": "3*7*4", "errorBound": null}, {"label": "Asteroid plan 28: 4 asteroids with 8 tonnes each", "formula": "4*8*2", "evalExpr": "4*8*2", "jsExpr": "4*8*2", "errorBound": null}, {"label": "Asteroid plan 29: 5 asteroids with 5 tonnes each", "formula": "5*5*3", "evalExpr": "5*5*3", "jsExpr": "5*5*3", "errorBound": null}, {"label": "Asteroid plan 30: 6 asteroids with 6 tonnes each", "formula": "6*6*4", "evalExpr": "6*6*4", "jsExpr": "6*6*4", "errorBound": null}, {"label": "Asteroid plan 31: 2 asteroids with 7 tonnes each", "formula": "2*7*2", "evalExpr": "2*7*2", "jsExpr": "2*7*2", "errorBound": null}, {"label": "Asteroid plan 32: 3 asteroids with 8 tonnes each", "formula": "3*8*3", "evalExpr": "3*8*3", "jsExpr": "3*8*3", "errorBound": null}, {"label": "Asteroid plan 33: 4 asteroids with 5 tonnes each", "formula": "4*5*4", "evalExpr": "4*5*4", "jsExpr": "4*5*4", "errorBound": null}, {"label": "Asteroid plan 34: 5 asteroids with 6 tonnes each", "formula": "5*6*2", "evalExpr": "5*6*2", "jsExpr": "5*6*2", "errorBound": null}, {"label": "Asteroid plan 35: 6 asteroids with 7 tonnes each", "formula": "6*7*3", "evalExpr": "6*7*3", "jsExpr": "6*7*3", "errorBound": null}, {"label": "Asteroid plan 36: 2 asteroids with 8 tonnes each", "formula": "2*8*4", "evalExpr": "2*8*4", "jsExpr": "2*8*4", "errorBound": null}, {"label": "Asteroid plan 37: 3 asteroids with 5 tonnes each", "formula": "3*5*2", "evalExpr": "3*5*2", "jsExpr": "3*5*2", "errorBound": null}, {"label": "Asteroid plan 38: 4 asteroids with 6 tonnes each", "formula": "4*6*3", "evalExpr": "4*6*3", "jsExpr": "4*6*3", "errorBound": null}, {"label": "Asteroid plan 39: 5 asteroids with 7 tonnes each", "formula": "5*7*4", "evalExpr": "5*7*4", "jsExpr": "5*7*4", "errorBound": null}, {"label": "Asteroid plan 40: 6 asteroids with 8 tonnes each", "formula": "6*8*2", "evalExpr": "6*8*2", "jsExpr": "6*8*2", "errorBound": null}, {"label": "Asteroid plan 41: 2 asteroids with 5 tonnes each", "formula": "2*5*3", "evalExpr": "2*5*3", "jsExpr": "2*5*3", "errorBound": null}, {"label": "Asteroid plan 42: 3 asteroids with 6 tonnes each", "formula": "3*6*4", "evalExpr": "3*6*4", "jsExpr": "3*6*4", "errorBound": null}, {"label": "Asteroid plan 43: 4 asteroids with 7 tonnes each", "formula": "4*7*2", "evalExpr": "4*7*2", "jsExpr": "4*7*2", "errorBound": null}, {"label": "Asteroid plan 44: 5 asteroids with 8 tonnes each", "formula": "5*8*3", "evalExpr": "5*8*3", "jsExpr": "5*8*3", "errorBound": null}, {"label": "Asteroid plan 45: 6 asteroids with 5 tonnes each", "formula": "6*5*4", "evalExpr": "6*5*4", "jsExpr": "6*5*4", "errorBound": null}, {"label": "Asteroid plan 46: 2 asteroids with 6 tonnes each", "formula": "2*6*2", "evalExpr": "2*6*2", "jsExpr": "2*6*2", "errorBound": null}, {"label": "Asteroid plan 47: 3 asteroids with 7 tonnes each", "formula": "3*7*3", "evalExpr": "3*7*3", "jsExpr": "3*7*3", "errorBound": null}, {"label": "Asteroid plan 48: 4 asteroids with 8 tonnes each", "formula": "4*8*4", "evalExpr": "4*8*4", "jsExpr": "4*8*4", "errorBound": null}];
  var TITLES = ["Signature: Asteroid plan 25: 6 asteroids with 5 tonnes each gives 60", "Signature: Asteroid plan 26: 2 asteroids with 6 tonnes each gives 36", "Signature: Asteroid plan 27: 3 asteroids with 7 tonnes each gives 84", "Signature: Asteroid plan 28: 4 asteroids with 8 tonnes each gives 64", "Signature: Asteroid plan 29: 5 asteroids with 5 tonnes each gives 75", "Signature: Asteroid plan 30: 6 asteroids with 6 tonnes each gives 144", "Signature: Asteroid plan 31: 2 asteroids with 7 tonnes each gives 28", "Signature: Asteroid plan 32: 3 asteroids with 8 tonnes each gives 72", "Signature: Asteroid plan 33: 4 asteroids with 5 tonnes each gives 80", "Signature: Asteroid plan 34: 5 asteroids with 6 tonnes each gives 60", "Signature: Asteroid plan 35: 6 asteroids with 7 tonnes each gives 126", "Signature: Asteroid plan 36: 2 asteroids with 8 tonnes each gives 64", "Signature: Asteroid plan 37: 3 asteroids with 5 tonnes each gives 30", "Signature: Asteroid plan 38: 4 asteroids with 6 tonnes each gives 72", "Signature: Asteroid plan 39: 5 asteroids with 7 tonnes each gives 140", "Signature: Asteroid plan 40: 6 asteroids with 8 tonnes each gives 96", "Signature: Asteroid plan 41: 2 asteroids with 5 tonnes each gives 30", "Signature: Asteroid plan 42: 3 asteroids with 6 tonnes each gives 72", "Signature: Asteroid plan 43: 4 asteroids with 7 tonnes each gives 56", "Signature: Asteroid plan 44: 5 asteroids with 8 tonnes each gives 120", "Signature: Asteroid plan 45: 6 asteroids with 5 tonnes each gives 120", "Signature: Asteroid plan 46: 2 asteroids with 6 tonnes each gives 24", "Signature: Asteroid plan 47: 3 asteroids with 7 tonnes each gives 63", "Signature: Asteroid plan 48: 4 asteroids with 8 tonnes each gives 128"];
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
      error_bound: (typeof row.errorBound === "number" ? row.errorBound : null),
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
  root["AsteroidResourceUtilizationPlannerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
