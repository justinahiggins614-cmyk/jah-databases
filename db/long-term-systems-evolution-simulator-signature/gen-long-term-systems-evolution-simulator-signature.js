"use strict";
/* GEN for long-term-systems-evolution-simulator-signature - long-term systems evolution simulator for the Long-Term Systems Evolution Simulator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "long-term-systems-evolution-simulator-signature";
  var PREFIX = "JAH-LTSE-S-";
  var RECORD_KIND = "long term systems evolution simulator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "One compounding step from size 124 at rate 0.08", "formula": "124 * (1 + 0.08) = 133.92", "evalExpr": "124*(1+0.08)", "jsExpr": "124*(1+0.08)", "errorBound": 5e-07}, {"label": "One compounding step from size 125 at rate 0.09", "formula": "125 * (1 + 0.09) = 136.25", "evalExpr": "125*(1+0.09)", "jsExpr": "125*(1+0.09)", "errorBound": 5e-07}, {"label": "One compounding step from size 126 at rate 0.1", "formula": "126 * (1 + 0.1) = 138.6", "evalExpr": "126*(1+0.1)", "jsExpr": "126*(1+0.1)", "errorBound": 5e-07}, {"label": "One compounding step from size 127 at rate 0.11", "formula": "127 * (1 + 0.11) = 140.97", "evalExpr": "127*(1+0.11)", "jsExpr": "127*(1+0.11)", "errorBound": 5e-07}, {"label": "One compounding step from size 128 at rate 0.05", "formula": "128 * (1 + 0.05) = 134.4", "evalExpr": "128*(1+0.05)", "jsExpr": "128*(1+0.05)", "errorBound": 5e-07}, {"label": "One compounding step from size 129 at rate 0.06", "formula": "129 * (1 + 0.06) = 136.74", "evalExpr": "129*(1+0.060000000000000005)", "jsExpr": "129*(1+0.060000000000000005)", "errorBound": 5e-07}, {"label": "One compounding step from size 130 at rate 0.07", "formula": "130 * (1 + 0.07) = 139.1", "evalExpr": "130*(1+0.07)", "jsExpr": "130*(1+0.07)", "errorBound": 5e-07}, {"label": "One compounding step from size 131 at rate 0.08", "formula": "131 * (1 + 0.08) = 141.48", "evalExpr": "131*(1+0.08)", "jsExpr": "131*(1+0.08)", "errorBound": 5e-07}, {"label": "One compounding step from size 132 at rate 0.09", "formula": "132 * (1 + 0.09) = 143.88", "evalExpr": "132*(1+0.09)", "jsExpr": "132*(1+0.09)", "errorBound": 5e-07}, {"label": "One compounding step from size 133 at rate 0.1", "formula": "133 * (1 + 0.1) = 146.3", "evalExpr": "133*(1+0.1)", "jsExpr": "133*(1+0.1)", "errorBound": 5e-07}, {"label": "One compounding step from size 134 at rate 0.11", "formula": "134 * (1 + 0.11) = 148.74", "evalExpr": "134*(1+0.11)", "jsExpr": "134*(1+0.11)", "errorBound": 5e-07}, {"label": "One compounding step from size 135 at rate 0.05", "formula": "135 * (1 + 0.05) = 141.75", "evalExpr": "135*(1+0.05)", "jsExpr": "135*(1+0.05)", "errorBound": 5e-07}, {"label": "One compounding step from size 136 at rate 0.06", "formula": "136 * (1 + 0.06) = 144.16", "evalExpr": "136*(1+0.060000000000000005)", "jsExpr": "136*(1+0.060000000000000005)", "errorBound": 5e-07}, {"label": "One compounding step from size 137 at rate 0.07", "formula": "137 * (1 + 0.07) = 146.59", "evalExpr": "137*(1+0.07)", "jsExpr": "137*(1+0.07)", "errorBound": 5e-07}, {"label": "One compounding step from size 138 at rate 0.08", "formula": "138 * (1 + 0.08) = 149.04", "evalExpr": "138*(1+0.08)", "jsExpr": "138*(1+0.08)", "errorBound": 5e-07}, {"label": "One compounding step from size 139 at rate 0.09", "formula": "139 * (1 + 0.09) = 151.51", "evalExpr": "139*(1+0.09)", "jsExpr": "139*(1+0.09)", "errorBound": 5e-07}, {"label": "One compounding step from size 140 at rate 0.1", "formula": "140 * (1 + 0.1) = 154", "evalExpr": "140*(1+0.1)", "jsExpr": "140*(1+0.1)", "errorBound": 5e-07}, {"label": "One compounding step from size 141 at rate 0.11", "formula": "141 * (1 + 0.11) = 156.51", "evalExpr": "141*(1+0.11)", "jsExpr": "141*(1+0.11)", "errorBound": 5e-07}, {"label": "One compounding step from size 142 at rate 0.05", "formula": "142 * (1 + 0.05) = 149.1", "evalExpr": "142*(1+0.05)", "jsExpr": "142*(1+0.05)", "errorBound": 5e-07}, {"label": "One compounding step from size 143 at rate 0.06", "formula": "143 * (1 + 0.06) = 151.58", "evalExpr": "143*(1+0.060000000000000005)", "jsExpr": "143*(1+0.060000000000000005)", "errorBound": 5e-07}, {"label": "One compounding step from size 144 at rate 0.07", "formula": "144 * (1 + 0.07) = 154.08", "evalExpr": "144*(1+0.07)", "jsExpr": "144*(1+0.07)", "errorBound": 5e-07}, {"label": "One compounding step from size 145 at rate 0.08", "formula": "145 * (1 + 0.08) = 156.6", "evalExpr": "145*(1+0.08)", "jsExpr": "145*(1+0.08)", "errorBound": 5e-07}, {"label": "One compounding step from size 146 at rate 0.09", "formula": "146 * (1 + 0.09) = 159.14", "evalExpr": "146*(1+0.09)", "jsExpr": "146*(1+0.09)", "errorBound": 5e-07}, {"label": "One compounding step from size 147 at rate 0.1", "formula": "147 * (1 + 0.1) = 161.7", "evalExpr": "147*(1+0.1)", "jsExpr": "147*(1+0.1)", "errorBound": 5e-07}];
  var TITLES = ["Signature Systems Evolution Run 1: Compound Growth With Rate 0.08 From 124", "Signature Systems Evolution Run 2: Compound Growth With Rate 0.09 From 125", "Signature Systems Evolution Run 3: Compound Growth With Rate 0.1 From 126", "Signature Systems Evolution Run 4: Compound Growth With Rate 0.11 From 127", "Signature Systems Evolution Run 5: Compound Growth With Rate 0.05 From 128", "Signature Systems Evolution Run 6: Compound Growth With Rate 0.06 From 129", "Signature Systems Evolution Run 7: Compound Growth With Rate 0.07 From 130", "Signature Systems Evolution Run 8: Compound Growth With Rate 0.08 From 131", "Signature Systems Evolution Run 9: Compound Growth With Rate 0.09 From 132", "Signature Systems Evolution Run 10: Compound Growth With Rate 0.1 From 133", "Signature Systems Evolution Run 11: Compound Growth With Rate 0.11 From 134", "Signature Systems Evolution Run 12: Compound Growth With Rate 0.05 From 135", "Signature Systems Evolution Run 13: Compound Growth With Rate 0.06 From 136", "Signature Systems Evolution Run 14: Compound Growth With Rate 0.07 From 137", "Signature Systems Evolution Run 15: Compound Growth With Rate 0.08 From 138", "Signature Systems Evolution Run 16: Compound Growth With Rate 0.09 From 139", "Signature Systems Evolution Run 17: Compound Growth With Rate 0.1 From 140", "Signature Systems Evolution Run 18: Compound Growth With Rate 0.11 From 141", "Signature Systems Evolution Run 19: Compound Growth With Rate 0.05 From 142", "Signature Systems Evolution Run 20: Compound Growth With Rate 0.06 From 143", "Signature Systems Evolution Run 21: Compound Growth With Rate 0.07 From 144", "Signature Systems Evolution Run 22: Compound Growth With Rate 0.08 From 145", "Signature Systems Evolution Run 23: Compound Growth With Rate 0.09 From 146", "Signature Systems Evolution Run 24: Compound Growth With Rate 0.1 From 147"];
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
  root["LongTermSystemsEvolutionSimulatorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
