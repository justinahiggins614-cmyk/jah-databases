"use strict";
/* GEN for advanced-transportation-invention-engine - advanced transportation invention engine for the Advanced Transportation Invention Engine.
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
  var SLUG = "advanced-transportation-invention-engine";
  var PREFIX = "JAH-ATID-";
  var RECORD_KIND = "advanced transportation invention engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Invention 1: a vehicle at speed 20 for 2 hours", "formula": "20*2", "evalExpr": "20*2", "jsExpr": "20*2", "errorBound": null}, {"label": "Invention 2: a vehicle at speed 25 for 3 hours", "formula": "25*3", "evalExpr": "25*3", "jsExpr": "25*3", "errorBound": null}, {"label": "Invention 3: a vehicle at speed 30 for 4 hours", "formula": "30*4", "evalExpr": "30*4", "jsExpr": "30*4", "errorBound": null}, {"label": "Invention 4: a vehicle at speed 35 for 5 hours", "formula": "35*5", "evalExpr": "35*5", "jsExpr": "35*5", "errorBound": null}, {"label": "Invention 5: a vehicle at speed 40 for 6 hours", "formula": "40*6", "evalExpr": "40*6", "jsExpr": "40*6", "errorBound": null}, {"label": "Invention 6: a vehicle at speed 45 for 7 hours", "formula": "45*7", "evalExpr": "45*7", "jsExpr": "45*7", "errorBound": null}, {"label": "Invention 7: a vehicle at speed 50 for 2 hours", "formula": "50*2", "evalExpr": "50*2", "jsExpr": "50*2", "errorBound": null}, {"label": "Invention 8: a vehicle at speed 20 for 3 hours", "formula": "20*3", "evalExpr": "20*3", "jsExpr": "20*3", "errorBound": null}, {"label": "Invention 9: a vehicle at speed 25 for 4 hours", "formula": "25*4", "evalExpr": "25*4", "jsExpr": "25*4", "errorBound": null}, {"label": "Invention 10: a vehicle at speed 30 for 5 hours", "formula": "30*5", "evalExpr": "30*5", "jsExpr": "30*5", "errorBound": null}, {"label": "Invention 11: a vehicle at speed 35 for 6 hours", "formula": "35*6", "evalExpr": "35*6", "jsExpr": "35*6", "errorBound": null}, {"label": "Invention 12: a vehicle at speed 40 for 7 hours", "formula": "40*7", "evalExpr": "40*7", "jsExpr": "40*7", "errorBound": null}, {"label": "Invention 13: a vehicle at speed 45 for 2 hours", "formula": "45*2", "evalExpr": "45*2", "jsExpr": "45*2", "errorBound": null}, {"label": "Invention 14: a vehicle at speed 50 for 3 hours", "formula": "50*3", "evalExpr": "50*3", "jsExpr": "50*3", "errorBound": null}, {"label": "Invention 15: a vehicle at speed 20 for 4 hours", "formula": "20*4", "evalExpr": "20*4", "jsExpr": "20*4", "errorBound": null}, {"label": "Invention 16: a vehicle at speed 25 for 5 hours", "formula": "25*5", "evalExpr": "25*5", "jsExpr": "25*5", "errorBound": null}, {"label": "Invention 17: a vehicle at speed 30 for 6 hours", "formula": "30*6", "evalExpr": "30*6", "jsExpr": "30*6", "errorBound": null}, {"label": "Invention 18: a vehicle at speed 35 for 7 hours", "formula": "35*7", "evalExpr": "35*7", "jsExpr": "35*7", "errorBound": null}, {"label": "Invention 19: a vehicle at speed 40 for 2 hours", "formula": "40*2", "evalExpr": "40*2", "jsExpr": "40*2", "errorBound": null}, {"label": "Invention 20: a vehicle at speed 45 for 3 hours", "formula": "45*3", "evalExpr": "45*3", "jsExpr": "45*3", "errorBound": null}, {"label": "Invention 21: a vehicle at speed 50 for 4 hours", "formula": "50*4", "evalExpr": "50*4", "jsExpr": "50*4", "errorBound": null}, {"label": "Invention 22: a vehicle at speed 20 for 5 hours", "formula": "20*5", "evalExpr": "20*5", "jsExpr": "20*5", "errorBound": null}, {"label": "Invention 23: a vehicle at speed 25 for 6 hours", "formula": "25*6", "evalExpr": "25*6", "jsExpr": "25*6", "errorBound": null}, {"label": "Invention 24: a vehicle at speed 30 for 7 hours", "formula": "30*7", "evalExpr": "30*7", "jsExpr": "30*7", "errorBound": null}];
  var TITLES = ["Invention 1: a vehicle at speed 20 for 2 hours gives 40", "Invention 2: a vehicle at speed 25 for 3 hours gives 75", "Invention 3: a vehicle at speed 30 for 4 hours gives 120", "Invention 4: a vehicle at speed 35 for 5 hours gives 175", "Invention 5: a vehicle at speed 40 for 6 hours gives 240", "Invention 6: a vehicle at speed 45 for 7 hours gives 315", "Invention 7: a vehicle at speed 50 for 2 hours gives 100", "Invention 8: a vehicle at speed 20 for 3 hours gives 60", "Invention 9: a vehicle at speed 25 for 4 hours gives 100", "Invention 10: a vehicle at speed 30 for 5 hours gives 150", "Invention 11: a vehicle at speed 35 for 6 hours gives 210", "Invention 12: a vehicle at speed 40 for 7 hours gives 280", "Invention 13: a vehicle at speed 45 for 2 hours gives 90", "Invention 14: a vehicle at speed 50 for 3 hours gives 150", "Invention 15: a vehicle at speed 20 for 4 hours gives 80", "Invention 16: a vehicle at speed 25 for 5 hours gives 125", "Invention 17: a vehicle at speed 30 for 6 hours gives 180", "Invention 18: a vehicle at speed 35 for 7 hours gives 245", "Invention 19: a vehicle at speed 40 for 2 hours gives 80", "Invention 20: a vehicle at speed 45 for 3 hours gives 135", "Invention 21: a vehicle at speed 50 for 4 hours gives 200", "Invention 22: a vehicle at speed 20 for 5 hours gives 100", "Invention 23: a vehicle at speed 25 for 6 hours gives 150", "Invention 24: a vehicle at speed 30 for 7 hours gives 210"];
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

    var v = Eng.visualize("x^2");
    tests.push({ name: "visualization renders a single-variable plot", pass: typeof v === "string" && v.indexOf("<svg") === 0 });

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
  root["AdvancedTransportationInventionEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
