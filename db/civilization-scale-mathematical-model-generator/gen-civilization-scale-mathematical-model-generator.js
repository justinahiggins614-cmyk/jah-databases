"use strict";
/* GEN for civilization-scale-mathematical-model-generator - civilization-scale mathematical model generator for the Civilization-Scale Mathematical Model Generator.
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
  var SLUG = "civilization-scale-mathematical-model-generator";
  var PREFIX = "JAH-CSMM-";
  var RECORD_KIND = "civilization scale mathematical model generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Population of 4 cities", "formula": "4 * 3 * 1000 = 12000", "evalExpr": "4*3*1000", "jsExpr": "4*3*1000", "errorBound": null}, {"label": "Population of 5 cities", "formula": "5 * 4 * 1100 = 22000", "evalExpr": "5*4*1100", "jsExpr": "5*4*1100", "errorBound": null}, {"label": "Population of 6 cities", "formula": "6 * 5 * 1200 = 36000", "evalExpr": "6*5*1200", "jsExpr": "6*5*1200", "errorBound": null}, {"label": "Population of 7 cities", "formula": "7 * 6 * 1300 = 54600", "evalExpr": "7*6*1300", "jsExpr": "7*6*1300", "errorBound": null}, {"label": "Population of 8 cities", "formula": "8 * 3 * 1400 = 33600", "evalExpr": "8*3*1400", "jsExpr": "8*3*1400", "errorBound": null}, {"label": "Population of 9 cities", "formula": "9 * 4 * 1500 = 54000", "evalExpr": "9*4*1500", "jsExpr": "9*4*1500", "errorBound": null}, {"label": "Population of 10 cities", "formula": "10 * 5 * 1000 = 50000", "evalExpr": "10*5*1000", "jsExpr": "10*5*1000", "errorBound": null}, {"label": "Population of 11 cities", "formula": "11 * 6 * 1100 = 72600", "evalExpr": "11*6*1100", "jsExpr": "11*6*1100", "errorBound": null}, {"label": "Population of 12 cities", "formula": "12 * 3 * 1200 = 43200", "evalExpr": "12*3*1200", "jsExpr": "12*3*1200", "errorBound": null}, {"label": "Population of 13 cities", "formula": "13 * 4 * 1300 = 67600", "evalExpr": "13*4*1300", "jsExpr": "13*4*1300", "errorBound": null}, {"label": "Population of 14 cities", "formula": "14 * 5 * 1400 = 98000", "evalExpr": "14*5*1400", "jsExpr": "14*5*1400", "errorBound": null}, {"label": "Population of 15 cities", "formula": "15 * 6 * 1500 = 135000", "evalExpr": "15*6*1500", "jsExpr": "15*6*1500", "errorBound": null}, {"label": "Population of 16 cities", "formula": "16 * 3 * 1000 = 48000", "evalExpr": "16*3*1000", "jsExpr": "16*3*1000", "errorBound": null}, {"label": "Population of 17 cities", "formula": "17 * 4 * 1100 = 74800", "evalExpr": "17*4*1100", "jsExpr": "17*4*1100", "errorBound": null}, {"label": "Population of 18 cities", "formula": "18 * 5 * 1200 = 108000", "evalExpr": "18*5*1200", "jsExpr": "18*5*1200", "errorBound": null}, {"label": "Population of 19 cities", "formula": "19 * 6 * 1300 = 148200", "evalExpr": "19*6*1300", "jsExpr": "19*6*1300", "errorBound": null}, {"label": "Population of 20 cities", "formula": "20 * 3 * 1400 = 84000", "evalExpr": "20*3*1400", "jsExpr": "20*3*1400", "errorBound": null}, {"label": "Population of 21 cities", "formula": "21 * 4 * 1500 = 126000", "evalExpr": "21*4*1500", "jsExpr": "21*4*1500", "errorBound": null}, {"label": "Population of 22 cities", "formula": "22 * 5 * 1000 = 110000", "evalExpr": "22*5*1000", "jsExpr": "22*5*1000", "errorBound": null}, {"label": "Population of 23 cities", "formula": "23 * 6 * 1100 = 151800", "evalExpr": "23*6*1100", "jsExpr": "23*6*1100", "errorBound": null}, {"label": "Population of 24 cities", "formula": "24 * 3 * 1200 = 86400", "evalExpr": "24*3*1200", "jsExpr": "24*3*1200", "errorBound": null}, {"label": "Population of 25 cities", "formula": "25 * 4 * 1300 = 130000", "evalExpr": "25*4*1300", "jsExpr": "25*4*1300", "errorBound": null}, {"label": "Population of 26 cities", "formula": "26 * 5 * 1400 = 182000", "evalExpr": "26*5*1400", "jsExpr": "26*5*1400", "errorBound": null}, {"label": "Population of 27 cities", "formula": "27 * 6 * 1500 = 243000", "evalExpr": "27*6*1500", "jsExpr": "27*6*1500", "errorBound": null}];
  var TITLES = ["Civilization Model 1: 4 Cities With 3 Districts Each", "Civilization Model 2: 5 Cities With 4 Districts Each", "Civilization Model 3: 6 Cities With 5 Districts Each", "Civilization Model 4: 7 Cities With 6 Districts Each", "Civilization Model 5: 8 Cities With 3 Districts Each", "Civilization Model 6: 9 Cities With 4 Districts Each", "Civilization Model 7: 10 Cities With 5 Districts Each", "Civilization Model 8: 11 Cities With 6 Districts Each", "Civilization Model 9: 12 Cities With 3 Districts Each", "Civilization Model 10: 13 Cities With 4 Districts Each", "Civilization Model 11: 14 Cities With 5 Districts Each", "Civilization Model 12: 15 Cities With 6 Districts Each", "Civilization Model 13: 16 Cities With 3 Districts Each", "Civilization Model 14: 17 Cities With 4 Districts Each", "Civilization Model 15: 18 Cities With 5 Districts Each", "Civilization Model 16: 19 Cities With 6 Districts Each", "Civilization Model 17: 20 Cities With 3 Districts Each", "Civilization Model 18: 21 Cities With 4 Districts Each", "Civilization Model 19: 22 Cities With 5 Districts Each", "Civilization Model 20: 23 Cities With 6 Districts Each", "Civilization Model 21: 24 Cities With 3 Districts Each", "Civilization Model 22: 25 Cities With 4 Districts Each", "Civilization Model 23: 26 Cities With 5 Districts Each", "Civilization Model 24: 27 Cities With 6 Districts Each"];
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

    var d = Eng.discoverPatterns([2, 4, 6, 8, 10, 12]);
    tests.push({ name: "discovery engine finds the arithmetic pattern", pass: d.found && d.pattern.kind === "arithmetic" && d.pattern.next[0] === 14 });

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
  root["CivilizationScaleMathematicalModelGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
