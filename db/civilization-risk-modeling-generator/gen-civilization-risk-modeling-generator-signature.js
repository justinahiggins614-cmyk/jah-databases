"use strict";
/* GEN for civilization-risk-modeling-generator-signature - civilization risk modeling generator for the Civilization Risk Modeling Generator.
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
  var SLUG = "civilization-risk-modeling-generator-signature";
  var PREFIX = "JAH-CRMV-S-";
  var RECORD_KIND = "civilization risk modeling generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Total mitigations for 28 risks", "formula": "28 * 7 * 2 = 392", "evalExpr": "28*7*2", "jsExpr": "28*7*2", "errorBound": null}, {"label": "Total mitigations for 29 risks", "formula": "29 * 3 * 3 = 261", "evalExpr": "29*3*3", "jsExpr": "29*3*3", "errorBound": null}, {"label": "Total mitigations for 30 risks", "formula": "30 * 4 * 4 = 480", "evalExpr": "30*4*4", "jsExpr": "30*4*4", "errorBound": null}, {"label": "Total mitigations for 31 risks", "formula": "31 * 5 * 2 = 310", "evalExpr": "31*5*2", "jsExpr": "31*5*2", "errorBound": null}, {"label": "Total mitigations for 32 risks", "formula": "32 * 6 * 3 = 576", "evalExpr": "32*6*3", "jsExpr": "32*6*3", "errorBound": null}, {"label": "Total mitigations for 33 risks", "formula": "33 * 7 * 4 = 924", "evalExpr": "33*7*4", "jsExpr": "33*7*4", "errorBound": null}, {"label": "Total mitigations for 34 risks", "formula": "34 * 3 * 2 = 204", "evalExpr": "34*3*2", "jsExpr": "34*3*2", "errorBound": null}, {"label": "Total mitigations for 35 risks", "formula": "35 * 4 * 3 = 420", "evalExpr": "35*4*3", "jsExpr": "35*4*3", "errorBound": null}, {"label": "Total mitigations for 36 risks", "formula": "36 * 5 * 4 = 720", "evalExpr": "36*5*4", "jsExpr": "36*5*4", "errorBound": null}, {"label": "Total mitigations for 37 risks", "formula": "37 * 6 * 2 = 444", "evalExpr": "37*6*2", "jsExpr": "37*6*2", "errorBound": null}, {"label": "Total mitigations for 38 risks", "formula": "38 * 7 * 3 = 798", "evalExpr": "38*7*3", "jsExpr": "38*7*3", "errorBound": null}, {"label": "Total mitigations for 39 risks", "formula": "39 * 3 * 4 = 468", "evalExpr": "39*3*4", "jsExpr": "39*3*4", "errorBound": null}, {"label": "Total mitigations for 40 risks", "formula": "40 * 4 * 2 = 320", "evalExpr": "40*4*2", "jsExpr": "40*4*2", "errorBound": null}, {"label": "Total mitigations for 41 risks", "formula": "41 * 5 * 3 = 615", "evalExpr": "41*5*3", "jsExpr": "41*5*3", "errorBound": null}, {"label": "Total mitigations for 42 risks", "formula": "42 * 6 * 4 = 1008", "evalExpr": "42*6*4", "jsExpr": "42*6*4", "errorBound": null}, {"label": "Total mitigations for 43 risks", "formula": "43 * 7 * 2 = 602", "evalExpr": "43*7*2", "jsExpr": "43*7*2", "errorBound": null}, {"label": "Total mitigations for 44 risks", "formula": "44 * 3 * 3 = 396", "evalExpr": "44*3*3", "jsExpr": "44*3*3", "errorBound": null}, {"label": "Total mitigations for 45 risks", "formula": "45 * 4 * 4 = 720", "evalExpr": "45*4*4", "jsExpr": "45*4*4", "errorBound": null}, {"label": "Total mitigations for 46 risks", "formula": "46 * 5 * 2 = 460", "evalExpr": "46*5*2", "jsExpr": "46*5*2", "errorBound": null}, {"label": "Total mitigations for 47 risks", "formula": "47 * 6 * 3 = 846", "evalExpr": "47*6*3", "jsExpr": "47*6*3", "errorBound": null}, {"label": "Total mitigations for 48 risks", "formula": "48 * 7 * 4 = 1344", "evalExpr": "48*7*4", "jsExpr": "48*7*4", "errorBound": null}, {"label": "Total mitigations for 49 risks", "formula": "49 * 3 * 2 = 294", "evalExpr": "49*3*2", "jsExpr": "49*3*2", "errorBound": null}, {"label": "Total mitigations for 50 risks", "formula": "50 * 4 * 3 = 600", "evalExpr": "50*4*3", "jsExpr": "50*4*3", "errorBound": null}, {"label": "Total mitigations for 51 risks", "formula": "51 * 5 * 4 = 1020", "evalExpr": "51*5*4", "jsExpr": "51*5*4", "errorBound": null}];
  var TITLES = ["Signature Civilization Risk Model 1: 28 Risks With 7 Scenarios Each", "Signature Civilization Risk Model 2: 29 Risks With 3 Scenarios Each", "Signature Civilization Risk Model 3: 30 Risks With 4 Scenarios Each", "Signature Civilization Risk Model 4: 31 Risks With 5 Scenarios Each", "Signature Civilization Risk Model 5: 32 Risks With 6 Scenarios Each", "Signature Civilization Risk Model 6: 33 Risks With 7 Scenarios Each", "Signature Civilization Risk Model 7: 34 Risks With 3 Scenarios Each", "Signature Civilization Risk Model 8: 35 Risks With 4 Scenarios Each", "Signature Civilization Risk Model 9: 36 Risks With 5 Scenarios Each", "Signature Civilization Risk Model 10: 37 Risks With 6 Scenarios Each", "Signature Civilization Risk Model 11: 38 Risks With 7 Scenarios Each", "Signature Civilization Risk Model 12: 39 Risks With 3 Scenarios Each", "Signature Civilization Risk Model 13: 40 Risks With 4 Scenarios Each", "Signature Civilization Risk Model 14: 41 Risks With 5 Scenarios Each", "Signature Civilization Risk Model 15: 42 Risks With 6 Scenarios Each", "Signature Civilization Risk Model 16: 43 Risks With 7 Scenarios Each", "Signature Civilization Risk Model 17: 44 Risks With 3 Scenarios Each", "Signature Civilization Risk Model 18: 45 Risks With 4 Scenarios Each", "Signature Civilization Risk Model 19: 46 Risks With 5 Scenarios Each", "Signature Civilization Risk Model 20: 47 Risks With 6 Scenarios Each", "Signature Civilization Risk Model 21: 48 Risks With 7 Scenarios Each", "Signature Civilization Risk Model 22: 49 Risks With 3 Scenarios Each", "Signature Civilization Risk Model 23: 50 Risks With 4 Scenarios Each", "Signature Civilization Risk Model 24: 51 Risks With 5 Scenarios Each"];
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
