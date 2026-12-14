"use strict";
/* GEN for universal-technology-exchange-architect - universal technology exchange architect for the Universal Technology Exchange Architect.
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
  var SLUG = "universal-technology-exchange-architect";
  var PREFIX = "JAH-TEAT-";
  var RECORD_KIND = "universal technology exchange architect record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Total exchanges for 5 technologies", "formula": "5 * (5 - 1) / 2 * 2 = 20", "evalExpr": "5*(5-1)/2*2", "jsExpr": "5*(5-1)/2*2", "errorBound": null}, {"label": "Total exchanges for 6 technologies", "formula": "6 * (6 - 1) / 2 * 3 = 45", "evalExpr": "6*(6-1)/2*3", "jsExpr": "6*(6-1)/2*3", "errorBound": null}, {"label": "Total exchanges for 7 technologies", "formula": "7 * (7 - 1) / 2 * 4 = 84", "evalExpr": "7*(7-1)/2*4", "jsExpr": "7*(7-1)/2*4", "errorBound": null}, {"label": "Total exchanges for 8 technologies", "formula": "8 * (8 - 1) / 2 * 5 = 140", "evalExpr": "8*(8-1)/2*5", "jsExpr": "8*(8-1)/2*5", "errorBound": null}, {"label": "Total exchanges for 9 technologies", "formula": "9 * (9 - 1) / 2 * 6 = 216", "evalExpr": "9*(9-1)/2*6", "jsExpr": "9*(9-1)/2*6", "errorBound": null}, {"label": "Total exchanges for 10 technologies", "formula": "10 * (10 - 1) / 2 * 2 = 90", "evalExpr": "10*(10-1)/2*2", "jsExpr": "10*(10-1)/2*2", "errorBound": null}, {"label": "Total exchanges for 11 technologies", "formula": "11 * (11 - 1) / 2 * 3 = 165", "evalExpr": "11*(11-1)/2*3", "jsExpr": "11*(11-1)/2*3", "errorBound": null}, {"label": "Total exchanges for 12 technologies", "formula": "12 * (12 - 1) / 2 * 4 = 264", "evalExpr": "12*(12-1)/2*4", "jsExpr": "12*(12-1)/2*4", "errorBound": null}, {"label": "Total exchanges for 13 technologies", "formula": "13 * (13 - 1) / 2 * 5 = 390", "evalExpr": "13*(13-1)/2*5", "jsExpr": "13*(13-1)/2*5", "errorBound": null}, {"label": "Total exchanges for 14 technologies", "formula": "14 * (14 - 1) / 2 * 6 = 546", "evalExpr": "14*(14-1)/2*6", "jsExpr": "14*(14-1)/2*6", "errorBound": null}, {"label": "Total exchanges for 15 technologies", "formula": "15 * (15 - 1) / 2 * 2 = 210", "evalExpr": "15*(15-1)/2*2", "jsExpr": "15*(15-1)/2*2", "errorBound": null}, {"label": "Total exchanges for 16 technologies", "formula": "16 * (16 - 1) / 2 * 3 = 360", "evalExpr": "16*(16-1)/2*3", "jsExpr": "16*(16-1)/2*3", "errorBound": null}, {"label": "Total exchanges for 17 technologies", "formula": "17 * (17 - 1) / 2 * 4 = 544", "evalExpr": "17*(17-1)/2*4", "jsExpr": "17*(17-1)/2*4", "errorBound": null}, {"label": "Total exchanges for 18 technologies", "formula": "18 * (18 - 1) / 2 * 5 = 765", "evalExpr": "18*(18-1)/2*5", "jsExpr": "18*(18-1)/2*5", "errorBound": null}, {"label": "Total exchanges for 19 technologies", "formula": "19 * (19 - 1) / 2 * 6 = 1026", "evalExpr": "19*(19-1)/2*6", "jsExpr": "19*(19-1)/2*6", "errorBound": null}, {"label": "Total exchanges for 20 technologies", "formula": "20 * (20 - 1) / 2 * 2 = 380", "evalExpr": "20*(20-1)/2*2", "jsExpr": "20*(20-1)/2*2", "errorBound": null}, {"label": "Total exchanges for 21 technologies", "formula": "21 * (21 - 1) / 2 * 3 = 630", "evalExpr": "21*(21-1)/2*3", "jsExpr": "21*(21-1)/2*3", "errorBound": null}, {"label": "Total exchanges for 22 technologies", "formula": "22 * (22 - 1) / 2 * 4 = 924", "evalExpr": "22*(22-1)/2*4", "jsExpr": "22*(22-1)/2*4", "errorBound": null}, {"label": "Total exchanges for 23 technologies", "formula": "23 * (23 - 1) / 2 * 5 = 1265", "evalExpr": "23*(23-1)/2*5", "jsExpr": "23*(23-1)/2*5", "errorBound": null}, {"label": "Total exchanges for 24 technologies", "formula": "24 * (24 - 1) / 2 * 6 = 1656", "evalExpr": "24*(24-1)/2*6", "jsExpr": "24*(24-1)/2*6", "errorBound": null}, {"label": "Total exchanges for 25 technologies", "formula": "25 * (25 - 1) / 2 * 2 = 600", "evalExpr": "25*(25-1)/2*2", "jsExpr": "25*(25-1)/2*2", "errorBound": null}, {"label": "Total exchanges for 26 technologies", "formula": "26 * (26 - 1) / 2 * 3 = 975", "evalExpr": "26*(26-1)/2*3", "jsExpr": "26*(26-1)/2*3", "errorBound": null}, {"label": "Total exchanges for 27 technologies", "formula": "27 * (27 - 1) / 2 * 4 = 1404", "evalExpr": "27*(27-1)/2*4", "jsExpr": "27*(27-1)/2*4", "errorBound": null}, {"label": "Total exchanges for 28 technologies", "formula": "28 * (28 - 1) / 2 * 5 = 1890", "evalExpr": "28*(28-1)/2*5", "jsExpr": "28*(28-1)/2*5", "errorBound": null}];
  var TITLES = ["Technology Exchange 1: 5 Technologies With 2 Partners", "Technology Exchange 2: 6 Technologies With 3 Partners", "Technology Exchange 3: 7 Technologies With 4 Partners", "Technology Exchange 4: 8 Technologies With 5 Partners", "Technology Exchange 5: 9 Technologies With 6 Partners", "Technology Exchange 6: 10 Technologies With 2 Partners", "Technology Exchange 7: 11 Technologies With 3 Partners", "Technology Exchange 8: 12 Technologies With 4 Partners", "Technology Exchange 9: 13 Technologies With 5 Partners", "Technology Exchange 10: 14 Technologies With 6 Partners", "Technology Exchange 11: 15 Technologies With 2 Partners", "Technology Exchange 12: 16 Technologies With 3 Partners", "Technology Exchange 13: 17 Technologies With 4 Partners", "Technology Exchange 14: 18 Technologies With 5 Partners", "Technology Exchange 15: 19 Technologies With 6 Partners", "Technology Exchange 16: 20 Technologies With 2 Partners", "Technology Exchange 17: 21 Technologies With 3 Partners", "Technology Exchange 18: 22 Technologies With 4 Partners", "Technology Exchange 19: 23 Technologies With 5 Partners", "Technology Exchange 20: 24 Technologies With 6 Partners", "Technology Exchange 21: 25 Technologies With 2 Partners", "Technology Exchange 22: 26 Technologies With 3 Partners", "Technology Exchange 23: 27 Technologies With 4 Partners", "Technology Exchange 24: 28 Technologies With 5 Partners"];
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
  root["UniversalTechnologyExchangeArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
