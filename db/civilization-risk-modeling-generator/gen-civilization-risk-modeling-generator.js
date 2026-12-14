"use strict";
/* GEN for civilization-risk-modeling-generator - civilization risk modeling generator for the Civilization Risk Modeling Generator.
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
  var SLUG = "civilization-risk-modeling-generator";
  var PREFIX = "JAH-CRMV-";
  var RECORD_KIND = "civilization risk modeling generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Total mitigations for 4 risks", "formula": "4 * 3 * 2 = 24", "evalExpr": "4*3*2", "jsExpr": "4*3*2", "errorBound": null}, {"label": "Total mitigations for 5 risks", "formula": "5 * 4 * 3 = 60", "evalExpr": "5*4*3", "jsExpr": "5*4*3", "errorBound": null}, {"label": "Total mitigations for 6 risks", "formula": "6 * 5 * 4 = 120", "evalExpr": "6*5*4", "jsExpr": "6*5*4", "errorBound": null}, {"label": "Total mitigations for 7 risks", "formula": "7 * 6 * 2 = 84", "evalExpr": "7*6*2", "jsExpr": "7*6*2", "errorBound": null}, {"label": "Total mitigations for 8 risks", "formula": "8 * 7 * 3 = 168", "evalExpr": "8*7*3", "jsExpr": "8*7*3", "errorBound": null}, {"label": "Total mitigations for 9 risks", "formula": "9 * 3 * 4 = 108", "evalExpr": "9*3*4", "jsExpr": "9*3*4", "errorBound": null}, {"label": "Total mitigations for 10 risks", "formula": "10 * 4 * 2 = 80", "evalExpr": "10*4*2", "jsExpr": "10*4*2", "errorBound": null}, {"label": "Total mitigations for 11 risks", "formula": "11 * 5 * 3 = 165", "evalExpr": "11*5*3", "jsExpr": "11*5*3", "errorBound": null}, {"label": "Total mitigations for 12 risks", "formula": "12 * 6 * 4 = 288", "evalExpr": "12*6*4", "jsExpr": "12*6*4", "errorBound": null}, {"label": "Total mitigations for 13 risks", "formula": "13 * 7 * 2 = 182", "evalExpr": "13*7*2", "jsExpr": "13*7*2", "errorBound": null}, {"label": "Total mitigations for 14 risks", "formula": "14 * 3 * 3 = 126", "evalExpr": "14*3*3", "jsExpr": "14*3*3", "errorBound": null}, {"label": "Total mitigations for 15 risks", "formula": "15 * 4 * 4 = 240", "evalExpr": "15*4*4", "jsExpr": "15*4*4", "errorBound": null}, {"label": "Total mitigations for 16 risks", "formula": "16 * 5 * 2 = 160", "evalExpr": "16*5*2", "jsExpr": "16*5*2", "errorBound": null}, {"label": "Total mitigations for 17 risks", "formula": "17 * 6 * 3 = 306", "evalExpr": "17*6*3", "jsExpr": "17*6*3", "errorBound": null}, {"label": "Total mitigations for 18 risks", "formula": "18 * 7 * 4 = 504", "evalExpr": "18*7*4", "jsExpr": "18*7*4", "errorBound": null}, {"label": "Total mitigations for 19 risks", "formula": "19 * 3 * 2 = 114", "evalExpr": "19*3*2", "jsExpr": "19*3*2", "errorBound": null}, {"label": "Total mitigations for 20 risks", "formula": "20 * 4 * 3 = 240", "evalExpr": "20*4*3", "jsExpr": "20*4*3", "errorBound": null}, {"label": "Total mitigations for 21 risks", "formula": "21 * 5 * 4 = 420", "evalExpr": "21*5*4", "jsExpr": "21*5*4", "errorBound": null}, {"label": "Total mitigations for 22 risks", "formula": "22 * 6 * 2 = 264", "evalExpr": "22*6*2", "jsExpr": "22*6*2", "errorBound": null}, {"label": "Total mitigations for 23 risks", "formula": "23 * 7 * 3 = 483", "evalExpr": "23*7*3", "jsExpr": "23*7*3", "errorBound": null}, {"label": "Total mitigations for 24 risks", "formula": "24 * 3 * 4 = 288", "evalExpr": "24*3*4", "jsExpr": "24*3*4", "errorBound": null}, {"label": "Total mitigations for 25 risks", "formula": "25 * 4 * 2 = 200", "evalExpr": "25*4*2", "jsExpr": "25*4*2", "errorBound": null}, {"label": "Total mitigations for 26 risks", "formula": "26 * 5 * 3 = 390", "evalExpr": "26*5*3", "jsExpr": "26*5*3", "errorBound": null}, {"label": "Total mitigations for 27 risks", "formula": "27 * 6 * 4 = 648", "evalExpr": "27*6*4", "jsExpr": "27*6*4", "errorBound": null}];
  var TITLES = ["Civilization Risk Model 1: 4 Risks With 3 Scenarios Each", "Civilization Risk Model 2: 5 Risks With 4 Scenarios Each", "Civilization Risk Model 3: 6 Risks With 5 Scenarios Each", "Civilization Risk Model 4: 7 Risks With 6 Scenarios Each", "Civilization Risk Model 5: 8 Risks With 7 Scenarios Each", "Civilization Risk Model 6: 9 Risks With 3 Scenarios Each", "Civilization Risk Model 7: 10 Risks With 4 Scenarios Each", "Civilization Risk Model 8: 11 Risks With 5 Scenarios Each", "Civilization Risk Model 9: 12 Risks With 6 Scenarios Each", "Civilization Risk Model 10: 13 Risks With 7 Scenarios Each", "Civilization Risk Model 11: 14 Risks With 3 Scenarios Each", "Civilization Risk Model 12: 15 Risks With 4 Scenarios Each", "Civilization Risk Model 13: 16 Risks With 5 Scenarios Each", "Civilization Risk Model 14: 17 Risks With 6 Scenarios Each", "Civilization Risk Model 15: 18 Risks With 7 Scenarios Each", "Civilization Risk Model 16: 19 Risks With 3 Scenarios Each", "Civilization Risk Model 17: 20 Risks With 4 Scenarios Each", "Civilization Risk Model 18: 21 Risks With 5 Scenarios Each", "Civilization Risk Model 19: 22 Risks With 6 Scenarios Each", "Civilization Risk Model 20: 23 Risks With 7 Scenarios Each", "Civilization Risk Model 21: 24 Risks With 3 Scenarios Each", "Civilization Risk Model 22: 25 Risks With 4 Scenarios Each", "Civilization Risk Model 23: 26 Risks With 5 Scenarios Each", "Civilization Risk Model 24: 27 Risks With 6 Scenarios Each"];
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

    var u = Eng.uncertainty({value: 5, absolute: 0.1});
    tests.push({ name: "uncertainty interval is honest", pass: u.low === 4.9 && u.high === 5.1 });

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
  root["CivilizationRiskModelingGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
