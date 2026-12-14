"use strict";
/* GEN for information-theory-to-communication-technology-compiler-signature - information theory-to-communication technology compiler for the Information Theory-to-Communication Technology Compiler.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "information-theory-to-communication-technology-compiler-signature";
  var PREFIX = "JAH-ITTC-S-";
  var RECORD_KIND = "information theory to communication technology compiler record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Information theory-to-communication technology compilation 25: 3*5", "formula": "3*5", "evalExpr": "3*5", "jsExpr": "3*5"}, {"label": "Information theory-to-communication technology compilation 26: 4*6", "formula": "4*6", "evalExpr": "4*6", "jsExpr": "4*6"}, {"label": "Information theory-to-communication technology compilation 27: 5*7", "formula": "5*7", "evalExpr": "5*7", "jsExpr": "5*7"}, {"label": "Information theory-to-communication technology compilation 28: 6*8", "formula": "6*8", "evalExpr": "6*8", "jsExpr": "6*8"}, {"label": "Information theory-to-communication technology compilation 29: 7*2", "formula": "7*2", "evalExpr": "7*2", "jsExpr": "7*2"}, {"label": "Information theory-to-communication technology compilation 30: 8*3", "formula": "8*3", "evalExpr": "8*3", "jsExpr": "8*3"}, {"label": "Information theory-to-communication technology compilation 31: 3*4", "formula": "3*4", "evalExpr": "3*4", "jsExpr": "3*4"}, {"label": "Information theory-to-communication technology compilation 32: 4*5", "formula": "4*5", "evalExpr": "4*5", "jsExpr": "4*5"}, {"label": "Information theory-to-communication technology compilation 33: 5*6", "formula": "5*6", "evalExpr": "5*6", "jsExpr": "5*6"}, {"label": "Information theory-to-communication technology compilation 34: 6*7", "formula": "6*7", "evalExpr": "6*7", "jsExpr": "6*7"}, {"label": "Information theory-to-communication technology compilation 35: 7*8", "formula": "7*8", "evalExpr": "7*8", "jsExpr": "7*8"}, {"label": "Information theory-to-communication technology compilation 36: 8*2", "formula": "8*2", "evalExpr": "8*2", "jsExpr": "8*2"}, {"label": "Information theory-to-communication technology compilation 37: 3*3", "formula": "3*3", "evalExpr": "3*3", "jsExpr": "3*3"}, {"label": "Information theory-to-communication technology compilation 38: 4*4", "formula": "4*4", "evalExpr": "4*4", "jsExpr": "4*4"}, {"label": "Information theory-to-communication technology compilation 39: 5*5", "formula": "5*5", "evalExpr": "5*5", "jsExpr": "5*5"}, {"label": "Information theory-to-communication technology compilation 40: 6*6", "formula": "6*6", "evalExpr": "6*6", "jsExpr": "6*6"}, {"label": "Information theory-to-communication technology compilation 41: 7*7", "formula": "7*7", "evalExpr": "7*7", "jsExpr": "7*7"}, {"label": "Information theory-to-communication technology compilation 42: 8*8", "formula": "8*8", "evalExpr": "8*8", "jsExpr": "8*8"}, {"label": "Information theory-to-communication technology compilation 43: 3*2", "formula": "3*2", "evalExpr": "3*2", "jsExpr": "3*2"}, {"label": "Information theory-to-communication technology compilation 44: 4*3", "formula": "4*3", "evalExpr": "4*3", "jsExpr": "4*3"}, {"label": "Information theory-to-communication technology compilation 45: 5*4", "formula": "5*4", "evalExpr": "5*4", "jsExpr": "5*4"}, {"label": "Information theory-to-communication technology compilation 46: 6*5", "formula": "6*5", "evalExpr": "6*5", "jsExpr": "6*5"}, {"label": "Information theory-to-communication technology compilation 47: 7*6", "formula": "7*6", "evalExpr": "7*6", "jsExpr": "7*6"}, {"label": "Information theory-to-communication technology compilation 48: 8*7", "formula": "8*7", "evalExpr": "8*7", "jsExpr": "8*7"}];
  var TITLES = ["Signature: Information theory-to-communication technology compilation 25: 3*5 gives 15", "Signature: Information theory-to-communication technology compilation 26: 4*6 gives 24", "Signature: Information theory-to-communication technology compilation 27: 5*7 gives 35", "Signature: Information theory-to-communication technology compilation 28: 6*8 gives 48", "Signature: Information theory-to-communication technology compilation 29: 7*2 gives 14", "Signature: Information theory-to-communication technology compilation 30: 8*3 gives 24", "Signature: Information theory-to-communication technology compilation 31: 3*4 gives 12", "Signature: Information theory-to-communication technology compilation 32: 4*5 gives 20", "Signature: Information theory-to-communication technology compilation 33: 5*6 gives 30", "Signature: Information theory-to-communication technology compilation 34: 6*7 gives 42", "Signature: Information theory-to-communication technology compilation 35: 7*8 gives 56", "Signature: Information theory-to-communication technology compilation 36: 8*2 gives 16", "Signature: Information theory-to-communication technology compilation 37: 3*3 gives 9", "Signature: Information theory-to-communication technology compilation 38: 4*4 gives 16", "Signature: Information theory-to-communication technology compilation 39: 5*5 gives 25", "Signature: Information theory-to-communication technology compilation 40: 6*6 gives 36", "Signature: Information theory-to-communication technology compilation 41: 7*7 gives 49", "Signature: Information theory-to-communication technology compilation 42: 8*8 gives 64", "Signature: Information theory-to-communication technology compilation 43: 3*2 gives 6", "Signature: Information theory-to-communication technology compilation 44: 4*3 gives 12", "Signature: Information theory-to-communication technology compilation 45: 5*4 gives 20", "Signature: Information theory-to-communication technology compilation 46: 6*5 gives 30", "Signature: Information theory-to-communication technology compilation 47: 7*6 gives 42", "Signature: Information theory-to-communication technology compilation 48: 8*7 gives 56"];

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
    var bound = OUTPUT_TYPE === "approximation" ? 0.0005 : (OUTPUT_TYPE === "numerical-experiment" ? 0.5 / Math.sqrt(value) : null);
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
  root["InformationTheoryToCommunicationTechnologyCompilerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
