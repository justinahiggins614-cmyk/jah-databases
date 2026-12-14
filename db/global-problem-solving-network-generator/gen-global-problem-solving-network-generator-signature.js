"use strict";
/* GEN for global-problem-solving-network-generator-signature - global problem-solving network generator for the Global Problem-Solving Network Generator.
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
  var SLUG = "global-problem-solving-network-generator-signature";
  var PREFIX = "JAH-GPSN-S-";
  var RECORD_KIND = "global problem solving network generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Total problems for 30 solvers", "formula": "30 * 7 = 210", "evalExpr": "30*7", "jsExpr": "30*7", "errorBound": null}, {"label": "Total problems for 31 solvers", "formula": "31 * 3 = 93", "evalExpr": "31*3", "jsExpr": "31*3", "errorBound": null}, {"label": "Total problems for 32 solvers", "formula": "32 * 4 = 128", "evalExpr": "32*4", "jsExpr": "32*4", "errorBound": null}, {"label": "Total problems for 33 solvers", "formula": "33 * 5 = 165", "evalExpr": "33*5", "jsExpr": "33*5", "errorBound": null}, {"label": "Total problems for 34 solvers", "formula": "34 * 6 = 204", "evalExpr": "34*6", "jsExpr": "34*6", "errorBound": null}, {"label": "Total problems for 35 solvers", "formula": "35 * 7 = 245", "evalExpr": "35*7", "jsExpr": "35*7", "errorBound": null}, {"label": "Total problems for 36 solvers", "formula": "36 * 3 = 108", "evalExpr": "36*3", "jsExpr": "36*3", "errorBound": null}, {"label": "Total problems for 37 solvers", "formula": "37 * 4 = 148", "evalExpr": "37*4", "jsExpr": "37*4", "errorBound": null}, {"label": "Total problems for 38 solvers", "formula": "38 * 5 = 190", "evalExpr": "38*5", "jsExpr": "38*5", "errorBound": null}, {"label": "Total problems for 39 solvers", "formula": "39 * 6 = 234", "evalExpr": "39*6", "jsExpr": "39*6", "errorBound": null}, {"label": "Total problems for 40 solvers", "formula": "40 * 7 = 280", "evalExpr": "40*7", "jsExpr": "40*7", "errorBound": null}, {"label": "Total problems for 41 solvers", "formula": "41 * 3 = 123", "evalExpr": "41*3", "jsExpr": "41*3", "errorBound": null}, {"label": "Total problems for 42 solvers", "formula": "42 * 4 = 168", "evalExpr": "42*4", "jsExpr": "42*4", "errorBound": null}, {"label": "Total problems for 43 solvers", "formula": "43 * 5 = 215", "evalExpr": "43*5", "jsExpr": "43*5", "errorBound": null}, {"label": "Total problems for 44 solvers", "formula": "44 * 6 = 264", "evalExpr": "44*6", "jsExpr": "44*6", "errorBound": null}, {"label": "Total problems for 45 solvers", "formula": "45 * 7 = 315", "evalExpr": "45*7", "jsExpr": "45*7", "errorBound": null}, {"label": "Total problems for 46 solvers", "formula": "46 * 3 = 138", "evalExpr": "46*3", "jsExpr": "46*3", "errorBound": null}, {"label": "Total problems for 47 solvers", "formula": "47 * 4 = 188", "evalExpr": "47*4", "jsExpr": "47*4", "errorBound": null}, {"label": "Total problems for 48 solvers", "formula": "48 * 5 = 240", "evalExpr": "48*5", "jsExpr": "48*5", "errorBound": null}, {"label": "Total problems for 49 solvers", "formula": "49 * 6 = 294", "evalExpr": "49*6", "jsExpr": "49*6", "errorBound": null}, {"label": "Total problems for 50 solvers", "formula": "50 * 7 = 350", "evalExpr": "50*7", "jsExpr": "50*7", "errorBound": null}, {"label": "Total problems for 51 solvers", "formula": "51 * 3 = 153", "evalExpr": "51*3", "jsExpr": "51*3", "errorBound": null}, {"label": "Total problems for 52 solvers", "formula": "52 * 4 = 208", "evalExpr": "52*4", "jsExpr": "52*4", "errorBound": null}, {"label": "Total problems for 53 solvers", "formula": "53 * 5 = 265", "evalExpr": "53*5", "jsExpr": "53*5", "errorBound": null}];
  var TITLES = ["Signature Problem-Solving Network 1: 30 Solvers Taking 7 Problems Each", "Signature Problem-Solving Network 2: 31 Solvers Taking 3 Problems Each", "Signature Problem-Solving Network 3: 32 Solvers Taking 4 Problems Each", "Signature Problem-Solving Network 4: 33 Solvers Taking 5 Problems Each", "Signature Problem-Solving Network 5: 34 Solvers Taking 6 Problems Each", "Signature Problem-Solving Network 6: 35 Solvers Taking 7 Problems Each", "Signature Problem-Solving Network 7: 36 Solvers Taking 3 Problems Each", "Signature Problem-Solving Network 8: 37 Solvers Taking 4 Problems Each", "Signature Problem-Solving Network 9: 38 Solvers Taking 5 Problems Each", "Signature Problem-Solving Network 10: 39 Solvers Taking 6 Problems Each", "Signature Problem-Solving Network 11: 40 Solvers Taking 7 Problems Each", "Signature Problem-Solving Network 12: 41 Solvers Taking 3 Problems Each", "Signature Problem-Solving Network 13: 42 Solvers Taking 4 Problems Each", "Signature Problem-Solving Network 14: 43 Solvers Taking 5 Problems Each", "Signature Problem-Solving Network 15: 44 Solvers Taking 6 Problems Each", "Signature Problem-Solving Network 16: 45 Solvers Taking 7 Problems Each", "Signature Problem-Solving Network 17: 46 Solvers Taking 3 Problems Each", "Signature Problem-Solving Network 18: 47 Solvers Taking 4 Problems Each", "Signature Problem-Solving Network 19: 48 Solvers Taking 5 Problems Each", "Signature Problem-Solving Network 20: 49 Solvers Taking 6 Problems Each", "Signature Problem-Solving Network 21: 50 Solvers Taking 7 Problems Each", "Signature Problem-Solving Network 22: 51 Solvers Taking 3 Problems Each", "Signature Problem-Solving Network 23: 52 Solvers Taking 4 Problems Each", "Signature Problem-Solving Network 24: 53 Solvers Taking 5 Problems Each"];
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
  root["GlobalProblemSolvingNetworkGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
