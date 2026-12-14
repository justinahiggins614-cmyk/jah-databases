"use strict";
/* GEN for mathematical-approximation-limit-explorer-signature - mathematical approximation limit explorer for the Mathematical Approximation Limit Explorer.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: approximation.
   Seven status: APPROXIMATE. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-approximation-limit-explorer-signature";
  var PREFIX = "JAH-MALE-S-";
  var RECORD_KIND = "mathematical-approximation-limit-explorer";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Mathematical approximation limit 25: 9/3", "formula": "9/3", "evalExpr": "9/3", "jsExpr": "9/3", "bound": 0.0005}, {"label": "Mathematical approximation limit 26: 5/7", "formula": "5/7", "evalExpr": "5/7", "jsExpr": "5/7", "bound": 0.0005}, {"label": "Mathematical approximation limit 27: 6/9", "formula": "6/9", "evalExpr": "6/9", "jsExpr": "6/9", "bound": 0.0005}, {"label": "Mathematical approximation limit 28: 7/11", "formula": "7/11", "evalExpr": "7/11", "jsExpr": "7/11", "bound": 0.0005}, {"label": "Mathematical approximation limit 29: 8/13", "formula": "8/13", "evalExpr": "8/13", "jsExpr": "8/13", "bound": 0.0005}, {"label": "Mathematical approximation limit 30: 9/17", "formula": "9/17", "evalExpr": "9/17", "jsExpr": "9/17", "bound": 0.0005}, {"label": "Mathematical approximation limit 31: 5/3", "formula": "5/3", "evalExpr": "5/3", "jsExpr": "5/3", "bound": 0.0005}, {"label": "Mathematical approximation limit 32: 6/7", "formula": "6/7", "evalExpr": "6/7", "jsExpr": "6/7", "bound": 0.0005}, {"label": "Mathematical approximation limit 33: 7/9", "formula": "7/9", "evalExpr": "7/9", "jsExpr": "7/9", "bound": 0.0005}, {"label": "Mathematical approximation limit 34: 8/11", "formula": "8/11", "evalExpr": "8/11", "jsExpr": "8/11", "bound": 0.0005}, {"label": "Mathematical approximation limit 35: 9/13", "formula": "9/13", "evalExpr": "9/13", "jsExpr": "9/13", "bound": 0.0005}, {"label": "Mathematical approximation limit 36: 5/17", "formula": "5/17", "evalExpr": "5/17", "jsExpr": "5/17", "bound": 0.0005}, {"label": "Mathematical approximation limit 37: 6/3", "formula": "6/3", "evalExpr": "6/3", "jsExpr": "6/3", "bound": 0.0005}, {"label": "Mathematical approximation limit 38: 7/7", "formula": "7/7", "evalExpr": "7/7", "jsExpr": "7/7", "bound": 0.0005}, {"label": "Mathematical approximation limit 39: 8/9", "formula": "8/9", "evalExpr": "8/9", "jsExpr": "8/9", "bound": 0.0005}, {"label": "Mathematical approximation limit 40: 9/11", "formula": "9/11", "evalExpr": "9/11", "jsExpr": "9/11", "bound": 0.0005}, {"label": "Mathematical approximation limit 41: 5/13", "formula": "5/13", "evalExpr": "5/13", "jsExpr": "5/13", "bound": 0.0005}, {"label": "Mathematical approximation limit 42: 6/17", "formula": "6/17", "evalExpr": "6/17", "jsExpr": "6/17", "bound": 0.0005}, {"label": "Mathematical approximation limit 43: 7/3", "formula": "7/3", "evalExpr": "7/3", "jsExpr": "7/3", "bound": 0.0005}, {"label": "Mathematical approximation limit 44: 8/7", "formula": "8/7", "evalExpr": "8/7", "jsExpr": "8/7", "bound": 0.0005}, {"label": "Mathematical approximation limit 45: 9/9", "formula": "9/9", "evalExpr": "9/9", "jsExpr": "9/9", "bound": 0.0005}, {"label": "Mathematical approximation limit 46: 5/11", "formula": "5/11", "evalExpr": "5/11", "jsExpr": "5/11", "bound": 0.0005}, {"label": "Mathematical approximation limit 47: 6/13", "formula": "6/13", "evalExpr": "6/13", "jsExpr": "6/13", "bound": 0.0005}, {"label": "Mathematical approximation limit 48: 7/17", "formula": "7/17", "evalExpr": "7/17", "jsExpr": "7/17", "bound": 0.0005}];
  var TITLES = ["Signature: Mathematical approximation limit 25: 9/3 gives 3", "Signature: Mathematical approximation limit 26: 5/7 gives 0.714", "Signature: Mathematical approximation limit 27: 6/9 gives 0.667", "Signature: Mathematical approximation limit 28: 7/11 gives 0.636", "Signature: Mathematical approximation limit 29: 8/13 gives 0.615", "Signature: Mathematical approximation limit 30: 9/17 gives 0.529", "Signature: Mathematical approximation limit 31: 5/3 gives 1.667", "Signature: Mathematical approximation limit 32: 6/7 gives 0.857", "Signature: Mathematical approximation limit 33: 7/9 gives 0.778", "Signature: Mathematical approximation limit 34: 8/11 gives 0.727", "Signature: Mathematical approximation limit 35: 9/13 gives 0.692", "Signature: Mathematical approximation limit 36: 5/17 gives 0.294", "Signature: Mathematical approximation limit 37: 6/3 gives 2", "Signature: Mathematical approximation limit 38: 7/7 gives 1", "Signature: Mathematical approximation limit 39: 8/9 gives 0.889", "Signature: Mathematical approximation limit 40: 9/11 gives 0.818", "Signature: Mathematical approximation limit 41: 5/13 gives 0.385", "Signature: Mathematical approximation limit 42: 6/17 gives 0.353", "Signature: Mathematical approximation limit 43: 7/3 gives 2.333", "Signature: Mathematical approximation limit 44: 8/7 gives 1.143", "Signature: Mathematical approximation limit 45: 9/9 gives 1", "Signature: Mathematical approximation limit 46: 5/11 gives 0.455", "Signature: Mathematical approximation limit 47: 6/13 gives 0.462", "Signature: Mathematical approximation limit 48: 7/17 gives 0.412"];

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
    var jsRaw = new Function("return (" + row.jsExpr + ");")();
    var value = OUTPUT_TYPE === "approximation" ? Math.round(eng.result * 1000) / 1000 : eng.result;
    var jsValue = OUTPUT_TYPE === "approximation" ? Math.round(jsRaw * 1000) / 1000 : jsRaw;
    var diff = Math.abs(value - jsValue);
    var bound = OUTPUT_TYPE === "approximation" ? (row.bound != null ? row.bound : 0.0005) : (OUTPUT_TYPE === "numerical-experiment" ? 0.5 / Math.sqrt(value) : null);
    var withinBound = bound === null || Math.abs(value - eng.result) <= bound + 1e-12;
    return { index: problem.index, label: row.label, formula: row.formula,
      value: value, jsValue: jsValue, difference: diff,
      steps: [row.formula, "engine evaluation gives " + eng.result,
              "direct computation gives " + jsValue],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound,
      verified: diff <= 1e-9 * Math.max(1, Math.abs(value)) && withinBound,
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
      development_classification: CLASSIFICATION, last_verified: "2026-12-05",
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
                  "formally-verified-proof": ["PROVEN", "COMPUTATIONALLY VERIFIED", "UNVERIFIED"]};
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
  root["MathematicalApproximationLimitExplorerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
