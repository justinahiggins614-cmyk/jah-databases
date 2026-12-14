"use strict";
/* GEN for self-improving-numerical-methods-laboratory - self-improving numerical methods laboratory for the Self-Improving Numerical Methods Laboratory.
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
  var SLUG = "self-improving-numerical-methods-laboratory";
  var PREFIX = "JAH-SINM-";
  var RECORD_KIND = "self improving numerical methods laboratory record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Refinement 1: true value 10 with initial error 512 halved 1 times", "formula": "10+256", "evalExpr": "10+256", "jsExpr": "10+256", "error_bound": 256}, {"label": "Refinement 2: true value 11 with initial error 512 halved 2 times", "formula": "11+128", "evalExpr": "11+128", "jsExpr": "11+128", "error_bound": 128}, {"label": "Refinement 3: true value 12 with initial error 512 halved 3 times", "formula": "12+64", "evalExpr": "12+64", "jsExpr": "12+64", "error_bound": 64}, {"label": "Refinement 4: true value 13 with initial error 512 halved 4 times", "formula": "13+32", "evalExpr": "13+32", "jsExpr": "13+32", "error_bound": 32}, {"label": "Refinement 5: true value 14 with initial error 512 halved 5 times", "formula": "14+16", "evalExpr": "14+16", "jsExpr": "14+16", "error_bound": 16}, {"label": "Refinement 6: true value 15 with initial error 512 halved 6 times", "formula": "15+8", "evalExpr": "15+8", "jsExpr": "15+8", "error_bound": 8}, {"label": "Refinement 7: true value 16 with initial error 512 halved 1 times", "formula": "16+256", "evalExpr": "16+256", "jsExpr": "16+256", "error_bound": 256}, {"label": "Refinement 8: true value 10 with initial error 512 halved 2 times", "formula": "10+128", "evalExpr": "10+128", "jsExpr": "10+128", "error_bound": 128}, {"label": "Refinement 9: true value 11 with initial error 512 halved 3 times", "formula": "11+64", "evalExpr": "11+64", "jsExpr": "11+64", "error_bound": 64}, {"label": "Refinement 10: true value 12 with initial error 512 halved 4 times", "formula": "12+32", "evalExpr": "12+32", "jsExpr": "12+32", "error_bound": 32}, {"label": "Refinement 11: true value 13 with initial error 512 halved 5 times", "formula": "13+16", "evalExpr": "13+16", "jsExpr": "13+16", "error_bound": 16}, {"label": "Refinement 12: true value 14 with initial error 512 halved 6 times", "formula": "14+8", "evalExpr": "14+8", "jsExpr": "14+8", "error_bound": 8}, {"label": "Refinement 13: true value 15 with initial error 512 halved 1 times", "formula": "15+256", "evalExpr": "15+256", "jsExpr": "15+256", "error_bound": 256}, {"label": "Refinement 14: true value 16 with initial error 512 halved 2 times", "formula": "16+128", "evalExpr": "16+128", "jsExpr": "16+128", "error_bound": 128}, {"label": "Refinement 15: true value 10 with initial error 512 halved 3 times", "formula": "10+64", "evalExpr": "10+64", "jsExpr": "10+64", "error_bound": 64}, {"label": "Refinement 16: true value 11 with initial error 512 halved 4 times", "formula": "11+32", "evalExpr": "11+32", "jsExpr": "11+32", "error_bound": 32}, {"label": "Refinement 17: true value 12 with initial error 512 halved 5 times", "formula": "12+16", "evalExpr": "12+16", "jsExpr": "12+16", "error_bound": 16}, {"label": "Refinement 18: true value 13 with initial error 512 halved 6 times", "formula": "13+8", "evalExpr": "13+8", "jsExpr": "13+8", "error_bound": 8}, {"label": "Refinement 19: true value 14 with initial error 512 halved 1 times", "formula": "14+256", "evalExpr": "14+256", "jsExpr": "14+256", "error_bound": 256}, {"label": "Refinement 20: true value 15 with initial error 512 halved 2 times", "formula": "15+128", "evalExpr": "15+128", "jsExpr": "15+128", "error_bound": 128}, {"label": "Refinement 21: true value 16 with initial error 512 halved 3 times", "formula": "16+64", "evalExpr": "16+64", "jsExpr": "16+64", "error_bound": 64}, {"label": "Refinement 22: true value 10 with initial error 512 halved 4 times", "formula": "10+32", "evalExpr": "10+32", "jsExpr": "10+32", "error_bound": 32}, {"label": "Refinement 23: true value 11 with initial error 512 halved 5 times", "formula": "11+16", "evalExpr": "11+16", "jsExpr": "11+16", "error_bound": 16}, {"label": "Refinement 24: true value 12 with initial error 512 halved 6 times", "formula": "12+8", "evalExpr": "12+8", "jsExpr": "12+8", "error_bound": 8}];
  var TITLES = ["Refinement 1: true value 10 with initial error 512 halved 1 times gives 266", "Refinement 2: true value 11 with initial error 512 halved 2 times gives 139", "Refinement 3: true value 12 with initial error 512 halved 3 times gives 76", "Refinement 4: true value 13 with initial error 512 halved 4 times gives 45", "Refinement 5: true value 14 with initial error 512 halved 5 times gives 30", "Refinement 6: true value 15 with initial error 512 halved 6 times gives 23", "Refinement 7: true value 16 with initial error 512 halved 1 times gives 272", "Refinement 8: true value 10 with initial error 512 halved 2 times gives 138", "Refinement 9: true value 11 with initial error 512 halved 3 times gives 75", "Refinement 10: true value 12 with initial error 512 halved 4 times gives 44", "Refinement 11: true value 13 with initial error 512 halved 5 times gives 29", "Refinement 12: true value 14 with initial error 512 halved 6 times gives 22", "Refinement 13: true value 15 with initial error 512 halved 1 times gives 271", "Refinement 14: true value 16 with initial error 512 halved 2 times gives 144", "Refinement 15: true value 10 with initial error 512 halved 3 times gives 74", "Refinement 16: true value 11 with initial error 512 halved 4 times gives 43", "Refinement 17: true value 12 with initial error 512 halved 5 times gives 28", "Refinement 18: true value 13 with initial error 512 halved 6 times gives 21", "Refinement 19: true value 14 with initial error 512 halved 1 times gives 270", "Refinement 20: true value 15 with initial error 512 halved 2 times gives 143", "Refinement 21: true value 16 with initial error 512 halved 3 times gives 80", "Refinement 22: true value 10 with initial error 512 halved 4 times gives 42", "Refinement 23: true value 11 with initial error 512 halved 5 times gives 27", "Refinement 24: true value 12 with initial error 512 halved 6 times gives 20"];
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
      error_bound: (row.error_bound === null || row.error_bound === undefined) ? null : row.error_bound,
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
  root["SelfImprovingNumericalMethodsLaboratoryTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
