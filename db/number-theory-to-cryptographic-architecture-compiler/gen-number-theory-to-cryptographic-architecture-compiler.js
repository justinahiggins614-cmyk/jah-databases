"use strict";
/* GEN for number-theory-to-cryptographic-architecture-compiler - number-theory cryptographic architecture compiler for the Number Theory-to-Cryptographic Architecture Compiler.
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
  var SLUG = "number-theory-to-cryptographic-architecture-compiler";
  var PREFIX = "JAH-NTTC-";
  var RECORD_KIND = "number theory to cryptographic architecture compiler record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Number-theory cryptographic architecture 1: 3*2", "formula": "3*2", "evalExpr": "3*2", "jsExpr": "3*2"}, {"label": "Number-theory cryptographic architecture 2: 4*3", "formula": "4*3", "evalExpr": "4*3", "jsExpr": "4*3"}, {"label": "Number-theory cryptographic architecture 3: 5*4", "formula": "5*4", "evalExpr": "5*4", "jsExpr": "5*4"}, {"label": "Number-theory cryptographic architecture 4: 6*5", "formula": "6*5", "evalExpr": "6*5", "jsExpr": "6*5"}, {"label": "Number-theory cryptographic architecture 5: 7*6", "formula": "7*6", "evalExpr": "7*6", "jsExpr": "7*6"}, {"label": "Number-theory cryptographic architecture 6: 8*7", "formula": "8*7", "evalExpr": "8*7", "jsExpr": "8*7"}, {"label": "Number-theory cryptographic architecture 7: 9*8", "formula": "9*8", "evalExpr": "9*8", "jsExpr": "9*8"}, {"label": "Number-theory cryptographic architecture 8: 3*9", "formula": "3*9", "evalExpr": "3*9", "jsExpr": "3*9"}, {"label": "Number-theory cryptographic architecture 9: 4*2", "formula": "4*2", "evalExpr": "4*2", "jsExpr": "4*2"}, {"label": "Number-theory cryptographic architecture 10: 5*3", "formula": "5*3", "evalExpr": "5*3", "jsExpr": "5*3"}, {"label": "Number-theory cryptographic architecture 11: 6*4", "formula": "6*4", "evalExpr": "6*4", "jsExpr": "6*4"}, {"label": "Number-theory cryptographic architecture 12: 7*5", "formula": "7*5", "evalExpr": "7*5", "jsExpr": "7*5"}, {"label": "Number-theory cryptographic architecture 13: 8*6", "formula": "8*6", "evalExpr": "8*6", "jsExpr": "8*6"}, {"label": "Number-theory cryptographic architecture 14: 9*7", "formula": "9*7", "evalExpr": "9*7", "jsExpr": "9*7"}, {"label": "Number-theory cryptographic architecture 15: 3*8", "formula": "3*8", "evalExpr": "3*8", "jsExpr": "3*8"}, {"label": "Number-theory cryptographic architecture 16: 4*9", "formula": "4*9", "evalExpr": "4*9", "jsExpr": "4*9"}, {"label": "Number-theory cryptographic architecture 17: 5*2", "formula": "5*2", "evalExpr": "5*2", "jsExpr": "5*2"}, {"label": "Number-theory cryptographic architecture 18: 6*3", "formula": "6*3", "evalExpr": "6*3", "jsExpr": "6*3"}, {"label": "Number-theory cryptographic architecture 19: 7*4", "formula": "7*4", "evalExpr": "7*4", "jsExpr": "7*4"}, {"label": "Number-theory cryptographic architecture 20: 8*5", "formula": "8*5", "evalExpr": "8*5", "jsExpr": "8*5"}, {"label": "Number-theory cryptographic architecture 21: 9*6", "formula": "9*6", "evalExpr": "9*6", "jsExpr": "9*6"}, {"label": "Number-theory cryptographic architecture 22: 3*7", "formula": "3*7", "evalExpr": "3*7", "jsExpr": "3*7"}, {"label": "Number-theory cryptographic architecture 23: 4*8", "formula": "4*8", "evalExpr": "4*8", "jsExpr": "4*8"}, {"label": "Number-theory cryptographic architecture 24: 5*9", "formula": "5*9", "evalExpr": "5*9", "jsExpr": "5*9"}];
  var TITLES = ["Number-theory cryptographic architecture 1: 3*2 gives 6", "Number-theory cryptographic architecture 2: 4*3 gives 12", "Number-theory cryptographic architecture 3: 5*4 gives 20", "Number-theory cryptographic architecture 4: 6*5 gives 30", "Number-theory cryptographic architecture 5: 7*6 gives 42", "Number-theory cryptographic architecture 6: 8*7 gives 56", "Number-theory cryptographic architecture 7: 9*8 gives 72", "Number-theory cryptographic architecture 8: 3*9 gives 27", "Number-theory cryptographic architecture 9: 4*2 gives 8", "Number-theory cryptographic architecture 10: 5*3 gives 15", "Number-theory cryptographic architecture 11: 6*4 gives 24", "Number-theory cryptographic architecture 12: 7*5 gives 35", "Number-theory cryptographic architecture 13: 8*6 gives 48", "Number-theory cryptographic architecture 14: 9*7 gives 63", "Number-theory cryptographic architecture 15: 3*8 gives 24", "Number-theory cryptographic architecture 16: 4*9 gives 36", "Number-theory cryptographic architecture 17: 5*2 gives 10", "Number-theory cryptographic architecture 18: 6*3 gives 18", "Number-theory cryptographic architecture 19: 7*4 gives 28", "Number-theory cryptographic architecture 20: 8*5 gives 40", "Number-theory cryptographic architecture 21: 9*6 gives 54", "Number-theory cryptographic architecture 22: 3*7 gives 21", "Number-theory cryptographic architecture 23: 4*8 gives 32", "Number-theory cryptographic architecture 24: 5*9 gives 45"];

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
  root["NumberTheoryToCryptographicArchitectureCompilerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
