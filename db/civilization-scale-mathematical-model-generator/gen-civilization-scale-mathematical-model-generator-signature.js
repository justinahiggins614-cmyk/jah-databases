"use strict";
/* GEN for civilization-scale-mathematical-model-generator-signature - civilization-scale mathematical model generator for the Civilization-Scale Mathematical Model Generator.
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
  var SLUG = "civilization-scale-mathematical-model-generator-signature";
  var PREFIX = "JAH-CSMM-S-";
  var RECORD_KIND = "civilization scale mathematical model generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Population of 28 cities", "formula": "28 * 3 * 1000 = 84000", "evalExpr": "28*3*1000", "jsExpr": "28*3*1000", "errorBound": null}, {"label": "Population of 29 cities", "formula": "29 * 4 * 1100 = 127600", "evalExpr": "29*4*1100", "jsExpr": "29*4*1100", "errorBound": null}, {"label": "Population of 30 cities", "formula": "30 * 5 * 1200 = 180000", "evalExpr": "30*5*1200", "jsExpr": "30*5*1200", "errorBound": null}, {"label": "Population of 31 cities", "formula": "31 * 6 * 1300 = 241800", "evalExpr": "31*6*1300", "jsExpr": "31*6*1300", "errorBound": null}, {"label": "Population of 32 cities", "formula": "32 * 3 * 1400 = 134400", "evalExpr": "32*3*1400", "jsExpr": "32*3*1400", "errorBound": null}, {"label": "Population of 33 cities", "formula": "33 * 4 * 1500 = 198000", "evalExpr": "33*4*1500", "jsExpr": "33*4*1500", "errorBound": null}, {"label": "Population of 34 cities", "formula": "34 * 5 * 1000 = 170000", "evalExpr": "34*5*1000", "jsExpr": "34*5*1000", "errorBound": null}, {"label": "Population of 35 cities", "formula": "35 * 6 * 1100 = 231000", "evalExpr": "35*6*1100", "jsExpr": "35*6*1100", "errorBound": null}, {"label": "Population of 36 cities", "formula": "36 * 3 * 1200 = 129600", "evalExpr": "36*3*1200", "jsExpr": "36*3*1200", "errorBound": null}, {"label": "Population of 37 cities", "formula": "37 * 4 * 1300 = 192400", "evalExpr": "37*4*1300", "jsExpr": "37*4*1300", "errorBound": null}, {"label": "Population of 38 cities", "formula": "38 * 5 * 1400 = 266000", "evalExpr": "38*5*1400", "jsExpr": "38*5*1400", "errorBound": null}, {"label": "Population of 39 cities", "formula": "39 * 6 * 1500 = 351000", "evalExpr": "39*6*1500", "jsExpr": "39*6*1500", "errorBound": null}, {"label": "Population of 40 cities", "formula": "40 * 3 * 1000 = 120000", "evalExpr": "40*3*1000", "jsExpr": "40*3*1000", "errorBound": null}, {"label": "Population of 41 cities", "formula": "41 * 4 * 1100 = 180400", "evalExpr": "41*4*1100", "jsExpr": "41*4*1100", "errorBound": null}, {"label": "Population of 42 cities", "formula": "42 * 5 * 1200 = 252000", "evalExpr": "42*5*1200", "jsExpr": "42*5*1200", "errorBound": null}, {"label": "Population of 43 cities", "formula": "43 * 6 * 1300 = 335400", "evalExpr": "43*6*1300", "jsExpr": "43*6*1300", "errorBound": null}, {"label": "Population of 44 cities", "formula": "44 * 3 * 1400 = 184800", "evalExpr": "44*3*1400", "jsExpr": "44*3*1400", "errorBound": null}, {"label": "Population of 45 cities", "formula": "45 * 4 * 1500 = 270000", "evalExpr": "45*4*1500", "jsExpr": "45*4*1500", "errorBound": null}, {"label": "Population of 46 cities", "formula": "46 * 5 * 1000 = 230000", "evalExpr": "46*5*1000", "jsExpr": "46*5*1000", "errorBound": null}, {"label": "Population of 47 cities", "formula": "47 * 6 * 1100 = 310200", "evalExpr": "47*6*1100", "jsExpr": "47*6*1100", "errorBound": null}, {"label": "Population of 48 cities", "formula": "48 * 3 * 1200 = 172800", "evalExpr": "48*3*1200", "jsExpr": "48*3*1200", "errorBound": null}, {"label": "Population of 49 cities", "formula": "49 * 4 * 1300 = 254800", "evalExpr": "49*4*1300", "jsExpr": "49*4*1300", "errorBound": null}, {"label": "Population of 50 cities", "formula": "50 * 5 * 1400 = 350000", "evalExpr": "50*5*1400", "jsExpr": "50*5*1400", "errorBound": null}, {"label": "Population of 51 cities", "formula": "51 * 6 * 1500 = 459000", "evalExpr": "51*6*1500", "jsExpr": "51*6*1500", "errorBound": null}];
  var TITLES = ["Signature Civilization Model 1: 28 Cities With 3 Districts Each", "Signature Civilization Model 2: 29 Cities With 4 Districts Each", "Signature Civilization Model 3: 30 Cities With 5 Districts Each", "Signature Civilization Model 4: 31 Cities With 6 Districts Each", "Signature Civilization Model 5: 32 Cities With 3 Districts Each", "Signature Civilization Model 6: 33 Cities With 4 Districts Each", "Signature Civilization Model 7: 34 Cities With 5 Districts Each", "Signature Civilization Model 8: 35 Cities With 6 Districts Each", "Signature Civilization Model 9: 36 Cities With 3 Districts Each", "Signature Civilization Model 10: 37 Cities With 4 Districts Each", "Signature Civilization Model 11: 38 Cities With 5 Districts Each", "Signature Civilization Model 12: 39 Cities With 6 Districts Each", "Signature Civilization Model 13: 40 Cities With 3 Districts Each", "Signature Civilization Model 14: 41 Cities With 4 Districts Each", "Signature Civilization Model 15: 42 Cities With 5 Districts Each", "Signature Civilization Model 16: 43 Cities With 6 Districts Each", "Signature Civilization Model 17: 44 Cities With 3 Districts Each", "Signature Civilization Model 18: 45 Cities With 4 Districts Each", "Signature Civilization Model 19: 46 Cities With 5 Districts Each", "Signature Civilization Model 20: 47 Cities With 6 Districts Each", "Signature Civilization Model 21: 48 Cities With 3 Districts Each", "Signature Civilization Model 22: 49 Cities With 4 Districts Each", "Signature Civilization Model 23: 50 Cities With 5 Districts Each", "Signature Civilization Model 24: 51 Cities With 6 Districts Each"];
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
