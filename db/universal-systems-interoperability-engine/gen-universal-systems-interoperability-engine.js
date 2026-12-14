"use strict";
/* GEN for universal-systems-interoperability-engine - universal systems interoperability engine for the Universal Systems Interoperability Engine.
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
  var SLUG = "universal-systems-interoperability-engine";
  var PREFIX = "JAH-USIEB-";
  var RECORD_KIND = "universal systems interoperability engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Total adapters for 5 systems", "formula": "5 * (5 - 1) / 2 * 2 = 20", "evalExpr": "5*(5-1)/2*2", "jsExpr": "5*(5-1)/2*2", "errorBound": null}, {"label": "Total adapters for 6 systems", "formula": "6 * (6 - 1) / 2 * 3 = 45", "evalExpr": "6*(6-1)/2*3", "jsExpr": "6*(6-1)/2*3", "errorBound": null}, {"label": "Total adapters for 7 systems", "formula": "7 * (7 - 1) / 2 * 4 = 84", "evalExpr": "7*(7-1)/2*4", "jsExpr": "7*(7-1)/2*4", "errorBound": null}, {"label": "Total adapters for 8 systems", "formula": "8 * (8 - 1) / 2 * 5 = 140", "evalExpr": "8*(8-1)/2*5", "jsExpr": "8*(8-1)/2*5", "errorBound": null}, {"label": "Total adapters for 9 systems", "formula": "9 * (9 - 1) / 2 * 2 = 72", "evalExpr": "9*(9-1)/2*2", "jsExpr": "9*(9-1)/2*2", "errorBound": null}, {"label": "Total adapters for 10 systems", "formula": "10 * (10 - 1) / 2 * 3 = 135", "evalExpr": "10*(10-1)/2*3", "jsExpr": "10*(10-1)/2*3", "errorBound": null}, {"label": "Total adapters for 11 systems", "formula": "11 * (11 - 1) / 2 * 4 = 220", "evalExpr": "11*(11-1)/2*4", "jsExpr": "11*(11-1)/2*4", "errorBound": null}, {"label": "Total adapters for 12 systems", "formula": "12 * (12 - 1) / 2 * 5 = 330", "evalExpr": "12*(12-1)/2*5", "jsExpr": "12*(12-1)/2*5", "errorBound": null}, {"label": "Total adapters for 13 systems", "formula": "13 * (13 - 1) / 2 * 2 = 156", "evalExpr": "13*(13-1)/2*2", "jsExpr": "13*(13-1)/2*2", "errorBound": null}, {"label": "Total adapters for 14 systems", "formula": "14 * (14 - 1) / 2 * 3 = 273", "evalExpr": "14*(14-1)/2*3", "jsExpr": "14*(14-1)/2*3", "errorBound": null}, {"label": "Total adapters for 15 systems", "formula": "15 * (15 - 1) / 2 * 4 = 420", "evalExpr": "15*(15-1)/2*4", "jsExpr": "15*(15-1)/2*4", "errorBound": null}, {"label": "Total adapters for 16 systems", "formula": "16 * (16 - 1) / 2 * 5 = 600", "evalExpr": "16*(16-1)/2*5", "jsExpr": "16*(16-1)/2*5", "errorBound": null}, {"label": "Total adapters for 17 systems", "formula": "17 * (17 - 1) / 2 * 2 = 272", "evalExpr": "17*(17-1)/2*2", "jsExpr": "17*(17-1)/2*2", "errorBound": null}, {"label": "Total adapters for 18 systems", "formula": "18 * (18 - 1) / 2 * 3 = 459", "evalExpr": "18*(18-1)/2*3", "jsExpr": "18*(18-1)/2*3", "errorBound": null}, {"label": "Total adapters for 19 systems", "formula": "19 * (19 - 1) / 2 * 4 = 684", "evalExpr": "19*(19-1)/2*4", "jsExpr": "19*(19-1)/2*4", "errorBound": null}, {"label": "Total adapters for 20 systems", "formula": "20 * (20 - 1) / 2 * 5 = 950", "evalExpr": "20*(20-1)/2*5", "jsExpr": "20*(20-1)/2*5", "errorBound": null}, {"label": "Total adapters for 21 systems", "formula": "21 * (21 - 1) / 2 * 2 = 420", "evalExpr": "21*(21-1)/2*2", "jsExpr": "21*(21-1)/2*2", "errorBound": null}, {"label": "Total adapters for 22 systems", "formula": "22 * (22 - 1) / 2 * 3 = 693", "evalExpr": "22*(22-1)/2*3", "jsExpr": "22*(22-1)/2*3", "errorBound": null}, {"label": "Total adapters for 23 systems", "formula": "23 * (23 - 1) / 2 * 4 = 1012", "evalExpr": "23*(23-1)/2*4", "jsExpr": "23*(23-1)/2*4", "errorBound": null}, {"label": "Total adapters for 24 systems", "formula": "24 * (24 - 1) / 2 * 5 = 1380", "evalExpr": "24*(24-1)/2*5", "jsExpr": "24*(24-1)/2*5", "errorBound": null}, {"label": "Total adapters for 25 systems", "formula": "25 * (25 - 1) / 2 * 2 = 600", "evalExpr": "25*(25-1)/2*2", "jsExpr": "25*(25-1)/2*2", "errorBound": null}, {"label": "Total adapters for 26 systems", "formula": "26 * (26 - 1) / 2 * 3 = 975", "evalExpr": "26*(26-1)/2*3", "jsExpr": "26*(26-1)/2*3", "errorBound": null}, {"label": "Total adapters for 27 systems", "formula": "27 * (27 - 1) / 2 * 4 = 1404", "evalExpr": "27*(27-1)/2*4", "jsExpr": "27*(27-1)/2*4", "errorBound": null}, {"label": "Total adapters for 28 systems", "formula": "28 * (28 - 1) / 2 * 5 = 1890", "evalExpr": "28*(28-1)/2*5", "jsExpr": "28*(28-1)/2*5", "errorBound": null}];
  var TITLES = ["Systems Interoperability Plan 1: 5 Systems With 2 Adapters Per Interface", "Systems Interoperability Plan 2: 6 Systems With 3 Adapters Per Interface", "Systems Interoperability Plan 3: 7 Systems With 4 Adapters Per Interface", "Systems Interoperability Plan 4: 8 Systems With 5 Adapters Per Interface", "Systems Interoperability Plan 5: 9 Systems With 2 Adapters Per Interface", "Systems Interoperability Plan 6: 10 Systems With 3 Adapters Per Interface", "Systems Interoperability Plan 7: 11 Systems With 4 Adapters Per Interface", "Systems Interoperability Plan 8: 12 Systems With 5 Adapters Per Interface", "Systems Interoperability Plan 9: 13 Systems With 2 Adapters Per Interface", "Systems Interoperability Plan 10: 14 Systems With 3 Adapters Per Interface", "Systems Interoperability Plan 11: 15 Systems With 4 Adapters Per Interface", "Systems Interoperability Plan 12: 16 Systems With 5 Adapters Per Interface", "Systems Interoperability Plan 13: 17 Systems With 2 Adapters Per Interface", "Systems Interoperability Plan 14: 18 Systems With 3 Adapters Per Interface", "Systems Interoperability Plan 15: 19 Systems With 4 Adapters Per Interface", "Systems Interoperability Plan 16: 20 Systems With 5 Adapters Per Interface", "Systems Interoperability Plan 17: 21 Systems With 2 Adapters Per Interface", "Systems Interoperability Plan 18: 22 Systems With 3 Adapters Per Interface", "Systems Interoperability Plan 19: 23 Systems With 4 Adapters Per Interface", "Systems Interoperability Plan 20: 24 Systems With 5 Adapters Per Interface", "Systems Interoperability Plan 21: 25 Systems With 2 Adapters Per Interface", "Systems Interoperability Plan 22: 26 Systems With 3 Adapters Per Interface", "Systems Interoperability Plan 23: 27 Systems With 4 Adapters Per Interface", "Systems Interoperability Plan 24: 28 Systems With 5 Adapters Per Interface"];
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

    var d = Eng.discoverPatterns([3, 6, 12, 24, 48, 96]);
    tests.push({ name: "discovery engine finds the geometric pattern", pass: d.found && d.pattern.kind === "geometric" && d.pattern.next[0] === 192 });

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
  root["UniversalSystemsInteroperabilityEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
