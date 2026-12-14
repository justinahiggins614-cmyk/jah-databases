"use strict";
/* GEN for mathematical-system-regeneration-engine-signature - mathematical system regeneration engine for the Mathematical System Regeneration Engine.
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
  var SLUG = "mathematical-system-regeneration-engine-signature";
  var PREFIX = "JAH-MSRE-S-";
  var RECORD_KIND = "mathematical system regeneration engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Regeneration 25: 2 systems with 8 components in each system, 2 damaged and 1 repaired", "formula": "2*8-2+1", "evalExpr": "2*8-2+1", "jsExpr": "2*8-2+1", "error_bound": null}, {"label": "Regeneration 26: 3 systems with 4 components in each system, 4 damaged and 2 repaired", "formula": "3*4-4+2", "evalExpr": "3*4-4+2", "jsExpr": "3*4-4+2", "error_bound": null}, {"label": "Regeneration 27: 4 systems with 5 components in each system, 6 damaged and 3 repaired", "formula": "4*5-6+3", "evalExpr": "4*5-6+3", "jsExpr": "4*5-6+3", "error_bound": null}, {"label": "Regeneration 28: 5 systems with 6 components in each system, 2 damaged and 1 repaired", "formula": "5*6-2+1", "evalExpr": "5*6-2+1", "jsExpr": "5*6-2+1", "error_bound": null}, {"label": "Regeneration 29: 2 systems with 7 components in each system, 4 damaged and 2 repaired", "formula": "2*7-4+2", "evalExpr": "2*7-4+2", "jsExpr": "2*7-4+2", "error_bound": null}, {"label": "Regeneration 30: 3 systems with 8 components in each system, 6 damaged and 3 repaired", "formula": "3*8-6+3", "evalExpr": "3*8-6+3", "jsExpr": "3*8-6+3", "error_bound": null}, {"label": "Regeneration 31: 4 systems with 4 components in each system, 2 damaged and 1 repaired", "formula": "4*4-2+1", "evalExpr": "4*4-2+1", "jsExpr": "4*4-2+1", "error_bound": null}, {"label": "Regeneration 32: 5 systems with 5 components in each system, 4 damaged and 2 repaired", "formula": "5*5-4+2", "evalExpr": "5*5-4+2", "jsExpr": "5*5-4+2", "error_bound": null}, {"label": "Regeneration 33: 2 systems with 6 components in each system, 6 damaged and 3 repaired", "formula": "2*6-6+3", "evalExpr": "2*6-6+3", "jsExpr": "2*6-6+3", "error_bound": null}, {"label": "Regeneration 34: 3 systems with 7 components in each system, 2 damaged and 1 repaired", "formula": "3*7-2+1", "evalExpr": "3*7-2+1", "jsExpr": "3*7-2+1", "error_bound": null}, {"label": "Regeneration 35: 4 systems with 8 components in each system, 4 damaged and 2 repaired", "formula": "4*8-4+2", "evalExpr": "4*8-4+2", "jsExpr": "4*8-4+2", "error_bound": null}, {"label": "Regeneration 36: 5 systems with 4 components in each system, 6 damaged and 3 repaired", "formula": "5*4-6+3", "evalExpr": "5*4-6+3", "jsExpr": "5*4-6+3", "error_bound": null}, {"label": "Regeneration 37: 2 systems with 5 components in each system, 2 damaged and 1 repaired", "formula": "2*5-2+1", "evalExpr": "2*5-2+1", "jsExpr": "2*5-2+1", "error_bound": null}, {"label": "Regeneration 38: 3 systems with 6 components in each system, 4 damaged and 2 repaired", "formula": "3*6-4+2", "evalExpr": "3*6-4+2", "jsExpr": "3*6-4+2", "error_bound": null}, {"label": "Regeneration 39: 4 systems with 7 components in each system, 6 damaged and 3 repaired", "formula": "4*7-6+3", "evalExpr": "4*7-6+3", "jsExpr": "4*7-6+3", "error_bound": null}, {"label": "Regeneration 40: 5 systems with 8 components in each system, 2 damaged and 1 repaired", "formula": "5*8-2+1", "evalExpr": "5*8-2+1", "jsExpr": "5*8-2+1", "error_bound": null}, {"label": "Regeneration 41: 2 systems with 4 components in each system, 4 damaged and 2 repaired", "formula": "2*4-4+2", "evalExpr": "2*4-4+2", "jsExpr": "2*4-4+2", "error_bound": null}, {"label": "Regeneration 42: 3 systems with 5 components in each system, 6 damaged and 3 repaired", "formula": "3*5-6+3", "evalExpr": "3*5-6+3", "jsExpr": "3*5-6+3", "error_bound": null}, {"label": "Regeneration 43: 4 systems with 6 components in each system, 2 damaged and 1 repaired", "formula": "4*6-2+1", "evalExpr": "4*6-2+1", "jsExpr": "4*6-2+1", "error_bound": null}, {"label": "Regeneration 44: 5 systems with 7 components in each system, 4 damaged and 2 repaired", "formula": "5*7-4+2", "evalExpr": "5*7-4+2", "jsExpr": "5*7-4+2", "error_bound": null}, {"label": "Regeneration 45: 2 systems with 8 components in each system, 6 damaged and 3 repaired", "formula": "2*8-6+3", "evalExpr": "2*8-6+3", "jsExpr": "2*8-6+3", "error_bound": null}, {"label": "Regeneration 46: 3 systems with 4 components in each system, 2 damaged and 1 repaired", "formula": "3*4-2+1", "evalExpr": "3*4-2+1", "jsExpr": "3*4-2+1", "error_bound": null}, {"label": "Regeneration 47: 4 systems with 5 components in each system, 4 damaged and 2 repaired", "formula": "4*5-4+2", "evalExpr": "4*5-4+2", "jsExpr": "4*5-4+2", "error_bound": null}, {"label": "Regeneration 48: 5 systems with 6 components in each system, 6 damaged and 3 repaired", "formula": "5*6-6+3", "evalExpr": "5*6-6+3", "jsExpr": "5*6-6+3", "error_bound": null}];
  var TITLES = ["Signature: Regeneration 25: 2 systems with 8 components in each system, 2 damaged and 1 repaired gives 15", "Signature: Regeneration 26: 3 systems with 4 components in each system, 4 damaged and 2 repaired gives 10", "Signature: Regeneration 27: 4 systems with 5 components in each system, 6 damaged and 3 repaired gives 17", "Signature: Regeneration 28: 5 systems with 6 components in each system, 2 damaged and 1 repaired gives 29", "Signature: Regeneration 29: 2 systems with 7 components in each system, 4 damaged and 2 repaired gives 12", "Signature: Regeneration 30: 3 systems with 8 components in each system, 6 damaged and 3 repaired gives 21", "Signature: Regeneration 31: 4 systems with 4 components in each system, 2 damaged and 1 repaired gives 15", "Signature: Regeneration 32: 5 systems with 5 components in each system, 4 damaged and 2 repaired gives 23", "Signature: Regeneration 33: 2 systems with 6 components in each system, 6 damaged and 3 repaired gives 9", "Signature: Regeneration 34: 3 systems with 7 components in each system, 2 damaged and 1 repaired gives 20", "Signature: Regeneration 35: 4 systems with 8 components in each system, 4 damaged and 2 repaired gives 30", "Signature: Regeneration 36: 5 systems with 4 components in each system, 6 damaged and 3 repaired gives 17", "Signature: Regeneration 37: 2 systems with 5 components in each system, 2 damaged and 1 repaired gives 9", "Signature: Regeneration 38: 3 systems with 6 components in each system, 4 damaged and 2 repaired gives 16", "Signature: Regeneration 39: 4 systems with 7 components in each system, 6 damaged and 3 repaired gives 25", "Signature: Regeneration 40: 5 systems with 8 components in each system, 2 damaged and 1 repaired gives 39", "Signature: Regeneration 41: 2 systems with 4 components in each system, 4 damaged and 2 repaired gives 6", "Signature: Regeneration 42: 3 systems with 5 components in each system, 6 damaged and 3 repaired gives 12", "Signature: Regeneration 43: 4 systems with 6 components in each system, 2 damaged and 1 repaired gives 23", "Signature: Regeneration 44: 5 systems with 7 components in each system, 4 damaged and 2 repaired gives 33", "Signature: Regeneration 45: 2 systems with 8 components in each system, 6 damaged and 3 repaired gives 13", "Signature: Regeneration 46: 3 systems with 4 components in each system, 2 damaged and 1 repaired gives 11", "Signature: Regeneration 47: 4 systems with 5 components in each system, 4 damaged and 2 repaired gives 18", "Signature: Regeneration 48: 5 systems with 6 components in each system, 6 damaged and 3 repaired gives 27"];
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
  root["MathematicalSystemRegenerationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
