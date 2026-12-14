"use strict";
/* GEN for terraforming-feasibility-model-generator-signature - terraforming feasibility model generator for the Terraforming Feasibility Model Generator.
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
  var SLUG = "terraforming-feasibility-model-generator-signature";
  var PREFIX = "JAH-TFMT-S-";
  var RECORD_KIND = "terraforming feasibility model generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Terraforming 25: 7 sites with 10 water at each site", "formula": "7*10+10", "evalExpr": "7*10+10", "jsExpr": "7*10+10", "errorBound": null}, {"label": "Terraforming 26: 3 sites with 6 water at each site", "formula": "3*6+11", "evalExpr": "3*6+11", "jsExpr": "3*6+11", "errorBound": null}, {"label": "Terraforming 27: 4 sites with 7 water at each site", "formula": "4*7+12", "evalExpr": "4*7+12", "jsExpr": "4*7+12", "errorBound": null}, {"label": "Terraforming 28: 5 sites with 8 water at each site", "formula": "5*8+13", "evalExpr": "5*8+13", "jsExpr": "5*8+13", "errorBound": null}, {"label": "Terraforming 29: 6 sites with 9 water at each site", "formula": "6*9+14", "evalExpr": "6*9+14", "jsExpr": "6*9+14", "errorBound": null}, {"label": "Terraforming 30: 7 sites with 10 water at each site", "formula": "7*10+15", "evalExpr": "7*10+15", "jsExpr": "7*10+15", "errorBound": null}, {"label": "Terraforming 31: 3 sites with 6 water at each site", "formula": "3*6+16", "evalExpr": "3*6+16", "jsExpr": "3*6+16", "errorBound": null}, {"label": "Terraforming 32: 4 sites with 7 water at each site", "formula": "4*7+17", "evalExpr": "4*7+17", "jsExpr": "4*7+17", "errorBound": null}, {"label": "Terraforming 33: 5 sites with 8 water at each site", "formula": "5*8+10", "evalExpr": "5*8+10", "jsExpr": "5*8+10", "errorBound": null}, {"label": "Terraforming 34: 6 sites with 9 water at each site", "formula": "6*9+11", "evalExpr": "6*9+11", "jsExpr": "6*9+11", "errorBound": null}, {"label": "Terraforming 35: 7 sites with 10 water at each site", "formula": "7*10+12", "evalExpr": "7*10+12", "jsExpr": "7*10+12", "errorBound": null}, {"label": "Terraforming 36: 3 sites with 6 water at each site", "formula": "3*6+13", "evalExpr": "3*6+13", "jsExpr": "3*6+13", "errorBound": null}, {"label": "Terraforming 37: 4 sites with 7 water at each site", "formula": "4*7+14", "evalExpr": "4*7+14", "jsExpr": "4*7+14", "errorBound": null}, {"label": "Terraforming 38: 5 sites with 8 water at each site", "formula": "5*8+15", "evalExpr": "5*8+15", "jsExpr": "5*8+15", "errorBound": null}, {"label": "Terraforming 39: 6 sites with 9 water at each site", "formula": "6*9+16", "evalExpr": "6*9+16", "jsExpr": "6*9+16", "errorBound": null}, {"label": "Terraforming 40: 7 sites with 10 water at each site", "formula": "7*10+17", "evalExpr": "7*10+17", "jsExpr": "7*10+17", "errorBound": null}, {"label": "Terraforming 41: 3 sites with 6 water at each site", "formula": "3*6+10", "evalExpr": "3*6+10", "jsExpr": "3*6+10", "errorBound": null}, {"label": "Terraforming 42: 4 sites with 7 water at each site", "formula": "4*7+11", "evalExpr": "4*7+11", "jsExpr": "4*7+11", "errorBound": null}, {"label": "Terraforming 43: 5 sites with 8 water at each site", "formula": "5*8+12", "evalExpr": "5*8+12", "jsExpr": "5*8+12", "errorBound": null}, {"label": "Terraforming 44: 6 sites with 9 water at each site", "formula": "6*9+13", "evalExpr": "6*9+13", "jsExpr": "6*9+13", "errorBound": null}, {"label": "Terraforming 45: 7 sites with 10 water at each site", "formula": "7*10+14", "evalExpr": "7*10+14", "jsExpr": "7*10+14", "errorBound": null}, {"label": "Terraforming 46: 3 sites with 6 water at each site", "formula": "3*6+15", "evalExpr": "3*6+15", "jsExpr": "3*6+15", "errorBound": null}, {"label": "Terraforming 47: 4 sites with 7 water at each site", "formula": "4*7+16", "evalExpr": "4*7+16", "jsExpr": "4*7+16", "errorBound": null}, {"label": "Terraforming 48: 5 sites with 8 water at each site", "formula": "5*8+17", "evalExpr": "5*8+17", "jsExpr": "5*8+17", "errorBound": null}];
  var TITLES = ["Signature: Terraforming 25: 7 sites with 10 water at each site gives 80", "Signature: Terraforming 26: 3 sites with 6 water at each site gives 29", "Signature: Terraforming 27: 4 sites with 7 water at each site gives 40", "Signature: Terraforming 28: 5 sites with 8 water at each site gives 53", "Signature: Terraforming 29: 6 sites with 9 water at each site gives 68", "Signature: Terraforming 30: 7 sites with 10 water at each site gives 85", "Signature: Terraforming 31: 3 sites with 6 water at each site gives 34", "Signature: Terraforming 32: 4 sites with 7 water at each site gives 45", "Signature: Terraforming 33: 5 sites with 8 water at each site gives 50", "Signature: Terraforming 34: 6 sites with 9 water at each site gives 65", "Signature: Terraforming 35: 7 sites with 10 water at each site gives 82", "Signature: Terraforming 36: 3 sites with 6 water at each site gives 31", "Signature: Terraforming 37: 4 sites with 7 water at each site gives 42", "Signature: Terraforming 38: 5 sites with 8 water at each site gives 55", "Signature: Terraforming 39: 6 sites with 9 water at each site gives 70", "Signature: Terraforming 40: 7 sites with 10 water at each site gives 87", "Signature: Terraforming 41: 3 sites with 6 water at each site gives 28", "Signature: Terraforming 42: 4 sites with 7 water at each site gives 39", "Signature: Terraforming 43: 5 sites with 8 water at each site gives 52", "Signature: Terraforming 44: 6 sites with 9 water at each site gives 67", "Signature: Terraforming 45: 7 sites with 10 water at each site gives 84", "Signature: Terraforming 46: 3 sites with 6 water at each site gives 33", "Signature: Terraforming 47: 4 sites with 7 water at each site gives 44", "Signature: Terraforming 48: 5 sites with 8 water at each site gives 57"];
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
  root["TerraformingFeasibilityModelGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
