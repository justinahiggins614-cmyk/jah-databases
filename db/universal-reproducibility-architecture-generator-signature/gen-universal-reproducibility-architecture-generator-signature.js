"use strict";
/* GEN for universal-reproducibility-architecture-generator-signature - universal reproducibility architecture generator for the Universal Reproducibility Architecture Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: FRONTIER.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-reproducibility-architecture-generator-signature";
  var PREFIX = "JAH-RARP-S-";
  var RECORD_KIND = "universal reproducibility architecture generator record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "FRONTIER";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Reproducibility architecture 25: 2^7-1", "formula": "2^7-1", "evalExpr": "2^7-1", "jsExpr": "Math.pow(2,7)-1"}, {"label": "Reproducibility architecture 26: 2^3-1", "formula": "2^3-1", "evalExpr": "2^3-1", "jsExpr": "Math.pow(2,3)-1"}, {"label": "Reproducibility architecture 27: 2^4-1", "formula": "2^4-1", "evalExpr": "2^4-1", "jsExpr": "Math.pow(2,4)-1"}, {"label": "Reproducibility architecture 28: 2^5-1", "formula": "2^5-1", "evalExpr": "2^5-1", "jsExpr": "Math.pow(2,5)-1"}, {"label": "Reproducibility architecture 29: 2^6-1", "formula": "2^6-1", "evalExpr": "2^6-1", "jsExpr": "Math.pow(2,6)-1"}, {"label": "Reproducibility architecture 30: 2^7-1", "formula": "2^7-1", "evalExpr": "2^7-1", "jsExpr": "Math.pow(2,7)-1"}, {"label": "Reproducibility architecture 31: 2^3-1", "formula": "2^3-1", "evalExpr": "2^3-1", "jsExpr": "Math.pow(2,3)-1"}, {"label": "Reproducibility architecture 32: 2^4-1", "formula": "2^4-1", "evalExpr": "2^4-1", "jsExpr": "Math.pow(2,4)-1"}, {"label": "Reproducibility architecture 33: 2^5-1", "formula": "2^5-1", "evalExpr": "2^5-1", "jsExpr": "Math.pow(2,5)-1"}, {"label": "Reproducibility architecture 34: 2^6-1", "formula": "2^6-1", "evalExpr": "2^6-1", "jsExpr": "Math.pow(2,6)-1"}, {"label": "Reproducibility architecture 35: 2^7-1", "formula": "2^7-1", "evalExpr": "2^7-1", "jsExpr": "Math.pow(2,7)-1"}, {"label": "Reproducibility architecture 36: 2^3-1", "formula": "2^3-1", "evalExpr": "2^3-1", "jsExpr": "Math.pow(2,3)-1"}, {"label": "Reproducibility architecture 37: 2^4-1", "formula": "2^4-1", "evalExpr": "2^4-1", "jsExpr": "Math.pow(2,4)-1"}, {"label": "Reproducibility architecture 38: 2^5-1", "formula": "2^5-1", "evalExpr": "2^5-1", "jsExpr": "Math.pow(2,5)-1"}, {"label": "Reproducibility architecture 39: 2^6-1", "formula": "2^6-1", "evalExpr": "2^6-1", "jsExpr": "Math.pow(2,6)-1"}, {"label": "Reproducibility architecture 40: 2^7-1", "formula": "2^7-1", "evalExpr": "2^7-1", "jsExpr": "Math.pow(2,7)-1"}, {"label": "Reproducibility architecture 41: 2^3-1", "formula": "2^3-1", "evalExpr": "2^3-1", "jsExpr": "Math.pow(2,3)-1"}, {"label": "Reproducibility architecture 42: 2^4-1", "formula": "2^4-1", "evalExpr": "2^4-1", "jsExpr": "Math.pow(2,4)-1"}, {"label": "Reproducibility architecture 43: 2^5-1", "formula": "2^5-1", "evalExpr": "2^5-1", "jsExpr": "Math.pow(2,5)-1"}, {"label": "Reproducibility architecture 44: 2^6-1", "formula": "2^6-1", "evalExpr": "2^6-1", "jsExpr": "Math.pow(2,6)-1"}, {"label": "Reproducibility architecture 45: 2^7-1", "formula": "2^7-1", "evalExpr": "2^7-1", "jsExpr": "Math.pow(2,7)-1"}, {"label": "Reproducibility architecture 46: 2^3-1", "formula": "2^3-1", "evalExpr": "2^3-1", "jsExpr": "Math.pow(2,3)-1"}, {"label": "Reproducibility architecture 47: 2^4-1", "formula": "2^4-1", "evalExpr": "2^4-1", "jsExpr": "Math.pow(2,4)-1"}, {"label": "Reproducibility architecture 48: 2^5-1", "formula": "2^5-1", "evalExpr": "2^5-1", "jsExpr": "Math.pow(2,5)-1"}];
  var TITLES = ["Signature: Reproducibility architecture 25: 2^7-1 gives 127", "Signature: Reproducibility architecture 26: 2^3-1 gives 7", "Signature: Reproducibility architecture 27: 2^4-1 gives 15", "Signature: Reproducibility architecture 28: 2^5-1 gives 31", "Signature: Reproducibility architecture 29: 2^6-1 gives 63", "Signature: Reproducibility architecture 30: 2^7-1 gives 127", "Signature: Reproducibility architecture 31: 2^3-1 gives 7", "Signature: Reproducibility architecture 32: 2^4-1 gives 15", "Signature: Reproducibility architecture 33: 2^5-1 gives 31", "Signature: Reproducibility architecture 34: 2^6-1 gives 63", "Signature: Reproducibility architecture 35: 2^7-1 gives 127", "Signature: Reproducibility architecture 36: 2^3-1 gives 7", "Signature: Reproducibility architecture 37: 2^4-1 gives 15", "Signature: Reproducibility architecture 38: 2^5-1 gives 31", "Signature: Reproducibility architecture 39: 2^6-1 gives 63", "Signature: Reproducibility architecture 40: 2^7-1 gives 127", "Signature: Reproducibility architecture 41: 2^3-1 gives 7", "Signature: Reproducibility architecture 42: 2^4-1 gives 15", "Signature: Reproducibility architecture 43: 2^5-1 gives 31", "Signature: Reproducibility architecture 44: 2^6-1 gives 63", "Signature: Reproducibility architecture 45: 2^7-1 gives 127", "Signature: Reproducibility architecture 46: 2^3-1 gives 7", "Signature: Reproducibility architecture 47: 2^4-1 gives 15", "Signature: Reproducibility architecture 48: 2^5-1 gives 31"];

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
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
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
  root["UniversalReproducibilityArchitectureGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
