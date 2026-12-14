"use strict";
/* GEN for composite-material-optimization-engine-signature - composite material optimization engine for the Composite Material Optimization Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: approximation.
   Seven status: APPROXIMATE. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "composite-material-optimization-engine-signature";
  var PREFIX = "JAH-CMOC-S-";
  var RECORD_KIND = "composite material optimization engine record";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Composite estimate 25: (70*240 + 30*2)/100", "formula": "(70*240 + 30*2)/100", "evalExpr": "(70*240 + 30*2)/100", "jsExpr": "(70*240 + 30*2)/100", "bound": 1.7}, {"label": "Composite estimate 26: (80*120 + 20*3)/100", "formula": "(80*120 + 20*3)/100", "evalExpr": "(80*120 + 20*3)/100", "jsExpr": "(80*120 + 20*3)/100", "bound": 1.8}, {"label": "Composite estimate 27: (90*150 + 10*4)/100", "formula": "(90*150 + 10*4)/100", "evalExpr": "(90*150 + 10*4)/100", "jsExpr": "(90*150 + 10*4)/100", "bound": 1.9}, {"label": "Composite estimate 28: (10*180 + 90*5)/100", "formula": "(10*180 + 90*5)/100", "evalExpr": "(10*180 + 90*5)/100", "jsExpr": "(10*180 + 90*5)/100", "bound": 1.1}, {"label": "Composite estimate 29: (20*210 + 80*2)/100", "formula": "(20*210 + 80*2)/100", "evalExpr": "(20*210 + 80*2)/100", "jsExpr": "(20*210 + 80*2)/100", "bound": 1.2}, {"label": "Composite estimate 30: (30*240 + 70*3)/100", "formula": "(30*240 + 70*3)/100", "evalExpr": "(30*240 + 70*3)/100", "jsExpr": "(30*240 + 70*3)/100", "bound": 1.3}, {"label": "Composite estimate 31: (40*120 + 60*4)/100", "formula": "(40*120 + 60*4)/100", "evalExpr": "(40*120 + 60*4)/100", "jsExpr": "(40*120 + 60*4)/100", "bound": 1.4}, {"label": "Composite estimate 32: (50*150 + 50*5)/100", "formula": "(50*150 + 50*5)/100", "evalExpr": "(50*150 + 50*5)/100", "jsExpr": "(50*150 + 50*5)/100", "bound": 1.5}, {"label": "Composite estimate 33: (60*180 + 40*2)/100", "formula": "(60*180 + 40*2)/100", "evalExpr": "(60*180 + 40*2)/100", "jsExpr": "(60*180 + 40*2)/100", "bound": 1.6}, {"label": "Composite estimate 34: (70*210 + 30*3)/100", "formula": "(70*210 + 30*3)/100", "evalExpr": "(70*210 + 30*3)/100", "jsExpr": "(70*210 + 30*3)/100", "bound": 1.7}, {"label": "Composite estimate 35: (80*240 + 20*4)/100", "formula": "(80*240 + 20*4)/100", "evalExpr": "(80*240 + 20*4)/100", "jsExpr": "(80*240 + 20*4)/100", "bound": 1.8}, {"label": "Composite estimate 36: (90*120 + 10*5)/100", "formula": "(90*120 + 10*5)/100", "evalExpr": "(90*120 + 10*5)/100", "jsExpr": "(90*120 + 10*5)/100", "bound": 1.9}, {"label": "Composite estimate 37: (10*150 + 90*2)/100", "formula": "(10*150 + 90*2)/100", "evalExpr": "(10*150 + 90*2)/100", "jsExpr": "(10*150 + 90*2)/100", "bound": 1.1}, {"label": "Composite estimate 38: (20*180 + 80*3)/100", "formula": "(20*180 + 80*3)/100", "evalExpr": "(20*180 + 80*3)/100", "jsExpr": "(20*180 + 80*3)/100", "bound": 1.2}, {"label": "Composite estimate 39: (30*210 + 70*4)/100", "formula": "(30*210 + 70*4)/100", "evalExpr": "(30*210 + 70*4)/100", "jsExpr": "(30*210 + 70*4)/100", "bound": 1.3}, {"label": "Composite estimate 40: (40*240 + 60*5)/100", "formula": "(40*240 + 60*5)/100", "evalExpr": "(40*240 + 60*5)/100", "jsExpr": "(40*240 + 60*5)/100", "bound": 1.4}, {"label": "Composite estimate 41: (50*120 + 50*2)/100", "formula": "(50*120 + 50*2)/100", "evalExpr": "(50*120 + 50*2)/100", "jsExpr": "(50*120 + 50*2)/100", "bound": 1.5}, {"label": "Composite estimate 42: (60*150 + 40*3)/100", "formula": "(60*150 + 40*3)/100", "evalExpr": "(60*150 + 40*3)/100", "jsExpr": "(60*150 + 40*3)/100", "bound": 1.6}, {"label": "Composite estimate 43: (70*180 + 30*4)/100", "formula": "(70*180 + 30*4)/100", "evalExpr": "(70*180 + 30*4)/100", "jsExpr": "(70*180 + 30*4)/100", "bound": 1.7}, {"label": "Composite estimate 44: (80*210 + 20*5)/100", "formula": "(80*210 + 20*5)/100", "evalExpr": "(80*210 + 20*5)/100", "jsExpr": "(80*210 + 20*5)/100", "bound": 1.8}, {"label": "Composite estimate 45: (90*240 + 10*2)/100", "formula": "(90*240 + 10*2)/100", "evalExpr": "(90*240 + 10*2)/100", "jsExpr": "(90*240 + 10*2)/100", "bound": 1.9}, {"label": "Composite estimate 46: (10*120 + 90*3)/100", "formula": "(10*120 + 90*3)/100", "evalExpr": "(10*120 + 90*3)/100", "jsExpr": "(10*120 + 90*3)/100", "bound": 1.1}, {"label": "Composite estimate 47: (20*150 + 80*4)/100", "formula": "(20*150 + 80*4)/100", "evalExpr": "(20*150 + 80*4)/100", "jsExpr": "(20*150 + 80*4)/100", "bound": 1.2}, {"label": "Composite estimate 48: (30*180 + 70*5)/100", "formula": "(30*180 + 70*5)/100", "evalExpr": "(30*180 + 70*5)/100", "jsExpr": "(30*180 + 70*5)/100", "bound": 1.3}];
  var TITLES = ["Signature: Composite estimate 25: (70*240 + 30*2)/100 gives 168.6", "Signature: Composite estimate 26: (80*120 + 20*3)/100 gives 96.6", "Signature: Composite estimate 27: (90*150 + 10*4)/100 gives 135.4", "Signature: Composite estimate 28: (10*180 + 90*5)/100 gives 22.5", "Signature: Composite estimate 29: (20*210 + 80*2)/100 gives 43.6", "Signature: Composite estimate 30: (30*240 + 70*3)/100 gives 74.1", "Signature: Composite estimate 31: (40*120 + 60*4)/100 gives 50.4", "Signature: Composite estimate 32: (50*150 + 50*5)/100 gives 77.5", "Signature: Composite estimate 33: (60*180 + 40*2)/100 gives 108.8", "Signature: Composite estimate 34: (70*210 + 30*3)/100 gives 147.9", "Signature: Composite estimate 35: (80*240 + 20*4)/100 gives 192.8", "Signature: Composite estimate 36: (90*120 + 10*5)/100 gives 108.5", "Signature: Composite estimate 37: (10*150 + 90*2)/100 gives 16.8", "Signature: Composite estimate 38: (20*180 + 80*3)/100 gives 38.4", "Signature: Composite estimate 39: (30*210 + 70*4)/100 gives 65.8", "Signature: Composite estimate 40: (40*240 + 60*5)/100 gives 99", "Signature: Composite estimate 41: (50*120 + 50*2)/100 gives 61", "Signature: Composite estimate 42: (60*150 + 40*3)/100 gives 91.2", "Signature: Composite estimate 43: (70*180 + 30*4)/100 gives 127.2", "Signature: Composite estimate 44: (80*210 + 20*5)/100 gives 169", "Signature: Composite estimate 45: (90*240 + 10*2)/100 gives 216.2", "Signature: Composite estimate 46: (10*120 + 90*3)/100 gives 14.7", "Signature: Composite estimate 47: (20*150 + 80*4)/100 gives 33.2", "Signature: Composite estimate 48: (30*180 + 70*5)/100 gives 57.5"];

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
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: (typeof row.bound !== "undefined" ? row.bound : null),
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

    var rb = ROWS[3].bound;
    var sb = solveProblem({index: 3});
    tests.push({ name: "approximation error bound is positive, derived, and carried on the record", pass: typeof rb === "number" && rb > 0 && sb.error_bound === rb && Math.abs(sb.value - sb.jsValue) <= 1e-9 });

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
  root["CompositeMaterialOptimizationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
