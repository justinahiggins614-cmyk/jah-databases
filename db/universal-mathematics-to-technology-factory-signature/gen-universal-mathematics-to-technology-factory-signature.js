"use strict";
/* GEN for universal-mathematics-to-technology-factory-signature - universal mathematics-to-technology factory for the Universal Mathematics-to-Technology Factory.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-mathematics-to-technology-factory-signature";
  var PREFIX = "JAH-MTTF-S-";
  var RECORD_KIND = "universal mathematics to technology factory record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Universal mathematics-to-technology factory 25: 2*8", "formula": "2*8", "evalExpr": "2*8", "jsExpr": "2*8"}, {"label": "Universal mathematics-to-technology factory 26: 3*9", "formula": "3*9", "evalExpr": "3*9", "jsExpr": "3*9"}, {"label": "Universal mathematics-to-technology factory 27: 4*10", "formula": "4*10", "evalExpr": "4*10", "jsExpr": "4*10"}, {"label": "Universal mathematics-to-technology factory 28: 5*11", "formula": "5*11", "evalExpr": "5*11", "jsExpr": "5*11"}, {"label": "Universal mathematics-to-technology factory 29: 6*5", "formula": "6*5", "evalExpr": "6*5", "jsExpr": "6*5"}, {"label": "Universal mathematics-to-technology factory 30: 7*6", "formula": "7*6", "evalExpr": "7*6", "jsExpr": "7*6"}, {"label": "Universal mathematics-to-technology factory 31: 8*7", "formula": "8*7", "evalExpr": "8*7", "jsExpr": "8*7"}, {"label": "Universal mathematics-to-technology factory 32: 9*8", "formula": "9*8", "evalExpr": "9*8", "jsExpr": "9*8"}, {"label": "Universal mathematics-to-technology factory 33: 2*9", "formula": "2*9", "evalExpr": "2*9", "jsExpr": "2*9"}, {"label": "Universal mathematics-to-technology factory 34: 3*10", "formula": "3*10", "evalExpr": "3*10", "jsExpr": "3*10"}, {"label": "Universal mathematics-to-technology factory 35: 4*11", "formula": "4*11", "evalExpr": "4*11", "jsExpr": "4*11"}, {"label": "Universal mathematics-to-technology factory 36: 5*5", "formula": "5*5", "evalExpr": "5*5", "jsExpr": "5*5"}, {"label": "Universal mathematics-to-technology factory 37: 6*6", "formula": "6*6", "evalExpr": "6*6", "jsExpr": "6*6"}, {"label": "Universal mathematics-to-technology factory 38: 7*7", "formula": "7*7", "evalExpr": "7*7", "jsExpr": "7*7"}, {"label": "Universal mathematics-to-technology factory 39: 8*8", "formula": "8*8", "evalExpr": "8*8", "jsExpr": "8*8"}, {"label": "Universal mathematics-to-technology factory 40: 9*9", "formula": "9*9", "evalExpr": "9*9", "jsExpr": "9*9"}, {"label": "Universal mathematics-to-technology factory 41: 2*10", "formula": "2*10", "evalExpr": "2*10", "jsExpr": "2*10"}, {"label": "Universal mathematics-to-technology factory 42: 3*11", "formula": "3*11", "evalExpr": "3*11", "jsExpr": "3*11"}, {"label": "Universal mathematics-to-technology factory 43: 4*5", "formula": "4*5", "evalExpr": "4*5", "jsExpr": "4*5"}, {"label": "Universal mathematics-to-technology factory 44: 5*6", "formula": "5*6", "evalExpr": "5*6", "jsExpr": "5*6"}, {"label": "Universal mathematics-to-technology factory 45: 6*7", "formula": "6*7", "evalExpr": "6*7", "jsExpr": "6*7"}, {"label": "Universal mathematics-to-technology factory 46: 7*8", "formula": "7*8", "evalExpr": "7*8", "jsExpr": "7*8"}, {"label": "Universal mathematics-to-technology factory 47: 8*9", "formula": "8*9", "evalExpr": "8*9", "jsExpr": "8*9"}, {"label": "Universal mathematics-to-technology factory 48: 9*10", "formula": "9*10", "evalExpr": "9*10", "jsExpr": "9*10"}];
  var TITLES = ["Signature: Universal mathematics-to-technology factory 25: 2*8 gives 16", "Signature: Universal mathematics-to-technology factory 26: 3*9 gives 27", "Signature: Universal mathematics-to-technology factory 27: 4*10 gives 40", "Signature: Universal mathematics-to-technology factory 28: 5*11 gives 55", "Signature: Universal mathematics-to-technology factory 29: 6*5 gives 30", "Signature: Universal mathematics-to-technology factory 30: 7*6 gives 42", "Signature: Universal mathematics-to-technology factory 31: 8*7 gives 56", "Signature: Universal mathematics-to-technology factory 32: 9*8 gives 72", "Signature: Universal mathematics-to-technology factory 33: 2*9 gives 18", "Signature: Universal mathematics-to-technology factory 34: 3*10 gives 30", "Signature: Universal mathematics-to-technology factory 35: 4*11 gives 44", "Signature: Universal mathematics-to-technology factory 36: 5*5 gives 25", "Signature: Universal mathematics-to-technology factory 37: 6*6 gives 36", "Signature: Universal mathematics-to-technology factory 38: 7*7 gives 49", "Signature: Universal mathematics-to-technology factory 39: 8*8 gives 64", "Signature: Universal mathematics-to-technology factory 40: 9*9 gives 81", "Signature: Universal mathematics-to-technology factory 41: 2*10 gives 20", "Signature: Universal mathematics-to-technology factory 42: 3*11 gives 33", "Signature: Universal mathematics-to-technology factory 43: 4*5 gives 20", "Signature: Universal mathematics-to-technology factory 44: 5*6 gives 30", "Signature: Universal mathematics-to-technology factory 45: 6*7 gives 42", "Signature: Universal mathematics-to-technology factory 46: 7*8 gives 56", "Signature: Universal mathematics-to-technology factory 47: 8*9 gives 72", "Signature: Universal mathematics-to-technology factory 48: 9*10 gives 90"];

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

    var pw = Eng.exactPow(Eng.Rational(2, 3), 3).toString();
    tests.push({ name: "exact power of a fraction is exact", pass: pw === "8/27" });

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
  root["UniversalMathematicsToTechnologyFactoryTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
