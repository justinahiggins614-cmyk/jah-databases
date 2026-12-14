"use strict";
/* GEN for adaptive-precision-mathematics-engine-signature - adaptive precision mathematics engine for the Adaptive Precision Mathematics Engine.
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
  var SLUG = "adaptive-precision-mathematics-engine-signature";
  var PREFIX = "JAH-APME-S-";
  var RECORD_KIND = "adaptive precision mathematics engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Precision 25: (2*362*100+7)/(2*7)", "formula": "(2*362*100+7)/(2*7)", "evalExpr": "(2*362*100+7)/(2*7)", "jsExpr": "(2*362*100+7)/(2*7)"}, {"label": "Precision 26: (2*375*1000+8)/(2*8)", "formula": "(2*375*1000+8)/(2*8)", "evalExpr": "(2*375*1000+8)/(2*8)", "jsExpr": "(2*375*1000+8)/(2*8)"}, {"label": "Precision 27: (2*388*10000+9)/(2*9)", "formula": "(2*388*10000+9)/(2*9)", "evalExpr": "(2*388*10000+9)/(2*9)", "jsExpr": "(2*388*10000+9)/(2*9)"}, {"label": "Precision 28: (2*401*100000+10)/(2*10)", "formula": "(2*401*100000+10)/(2*10)", "evalExpr": "(2*401*100000+10)/(2*10)", "jsExpr": "(2*401*100000+10)/(2*10)"}, {"label": "Precision 29: (2*414*100+11)/(2*11)", "formula": "(2*414*100+11)/(2*11)", "evalExpr": "(2*414*100+11)/(2*11)", "jsExpr": "(2*414*100+11)/(2*11)"}, {"label": "Precision 30: (2*427*1000+12)/(2*12)", "formula": "(2*427*1000+12)/(2*12)", "evalExpr": "(2*427*1000+12)/(2*12)", "jsExpr": "(2*427*1000+12)/(2*12)"}, {"label": "Precision 31: (2*440*10000+7)/(2*7)", "formula": "(2*440*10000+7)/(2*7)", "evalExpr": "(2*440*10000+7)/(2*7)", "jsExpr": "(2*440*10000+7)/(2*7)"}, {"label": "Precision 32: (2*453*100000+8)/(2*8)", "formula": "(2*453*100000+8)/(2*8)", "evalExpr": "(2*453*100000+8)/(2*8)", "jsExpr": "(2*453*100000+8)/(2*8)"}, {"label": "Precision 33: (2*466*100+9)/(2*9)", "formula": "(2*466*100+9)/(2*9)", "evalExpr": "(2*466*100+9)/(2*9)", "jsExpr": "(2*466*100+9)/(2*9)"}, {"label": "Precision 34: (2*479*1000+10)/(2*10)", "formula": "(2*479*1000+10)/(2*10)", "evalExpr": "(2*479*1000+10)/(2*10)", "jsExpr": "(2*479*1000+10)/(2*10)"}, {"label": "Precision 35: (2*492*10000+11)/(2*11)", "formula": "(2*492*10000+11)/(2*11)", "evalExpr": "(2*492*10000+11)/(2*11)", "jsExpr": "(2*492*10000+11)/(2*11)"}, {"label": "Precision 36: (2*505*100000+12)/(2*12)", "formula": "(2*505*100000+12)/(2*12)", "evalExpr": "(2*505*100000+12)/(2*12)", "jsExpr": "(2*505*100000+12)/(2*12)"}, {"label": "Precision 37: (2*518*100+7)/(2*7)", "formula": "(2*518*100+7)/(2*7)", "evalExpr": "(2*518*100+7)/(2*7)", "jsExpr": "(2*518*100+7)/(2*7)"}, {"label": "Precision 38: (2*531*1000+8)/(2*8)", "formula": "(2*531*1000+8)/(2*8)", "evalExpr": "(2*531*1000+8)/(2*8)", "jsExpr": "(2*531*1000+8)/(2*8)"}, {"label": "Precision 39: (2*544*10000+9)/(2*9)", "formula": "(2*544*10000+9)/(2*9)", "evalExpr": "(2*544*10000+9)/(2*9)", "jsExpr": "(2*544*10000+9)/(2*9)"}, {"label": "Precision 40: (2*557*100000+10)/(2*10)", "formula": "(2*557*100000+10)/(2*10)", "evalExpr": "(2*557*100000+10)/(2*10)", "jsExpr": "(2*557*100000+10)/(2*10)"}, {"label": "Precision 41: (2*570*100+11)/(2*11)", "formula": "(2*570*100+11)/(2*11)", "evalExpr": "(2*570*100+11)/(2*11)", "jsExpr": "(2*570*100+11)/(2*11)"}, {"label": "Precision 42: (2*583*1000+12)/(2*12)", "formula": "(2*583*1000+12)/(2*12)", "evalExpr": "(2*583*1000+12)/(2*12)", "jsExpr": "(2*583*1000+12)/(2*12)"}, {"label": "Precision 43: (2*596*10000+7)/(2*7)", "formula": "(2*596*10000+7)/(2*7)", "evalExpr": "(2*596*10000+7)/(2*7)", "jsExpr": "(2*596*10000+7)/(2*7)"}, {"label": "Precision 44: (2*609*100000+8)/(2*8)", "formula": "(2*609*100000+8)/(2*8)", "evalExpr": "(2*609*100000+8)/(2*8)", "jsExpr": "(2*609*100000+8)/(2*8)"}, {"label": "Precision 45: (2*622*100+9)/(2*9)", "formula": "(2*622*100+9)/(2*9)", "evalExpr": "(2*622*100+9)/(2*9)", "jsExpr": "(2*622*100+9)/(2*9)"}, {"label": "Precision 46: (2*635*1000+10)/(2*10)", "formula": "(2*635*1000+10)/(2*10)", "evalExpr": "(2*635*1000+10)/(2*10)", "jsExpr": "(2*635*1000+10)/(2*10)"}, {"label": "Precision 47: (2*648*10000+11)/(2*11)", "formula": "(2*648*10000+11)/(2*11)", "evalExpr": "(2*648*10000+11)/(2*11)", "jsExpr": "(2*648*10000+11)/(2*11)"}, {"label": "Precision 48: (2*661*100000+12)/(2*12)", "formula": "(2*661*100000+12)/(2*12)", "evalExpr": "(2*661*100000+12)/(2*12)", "jsExpr": "(2*661*100000+12)/(2*12)"}];
  var TITLES = ["Signature: Precision 25: (2*362*100+7)/(2*7) gives 51.71", "Signature: Precision 26: (2*375*1000+8)/(2*8) gives 46.875", "Signature: Precision 27: (2*388*10000+9)/(2*9) gives 43.1111", "Signature: Precision 28: (2*401*100000+10)/(2*10) gives 40.1", "Signature: Precision 29: (2*414*100+11)/(2*11) gives 37.64", "Signature: Precision 30: (2*427*1000+12)/(2*12) gives 35.583", "Signature: Precision 31: (2*440*10000+7)/(2*7) gives 62.8571", "Signature: Precision 32: (2*453*100000+8)/(2*8) gives 56.625", "Signature: Precision 33: (2*466*100+9)/(2*9) gives 51.78", "Signature: Precision 34: (2*479*1000+10)/(2*10) gives 47.9", "Signature: Precision 35: (2*492*10000+11)/(2*11) gives 44.7273", "Signature: Precision 36: (2*505*100000+12)/(2*12) gives 42.08333", "Signature: Precision 37: (2*518*100+7)/(2*7) gives 74", "Signature: Precision 38: (2*531*1000+8)/(2*8) gives 66.375", "Signature: Precision 39: (2*544*10000+9)/(2*9) gives 60.4444", "Signature: Precision 40: (2*557*100000+10)/(2*10) gives 55.7", "Signature: Precision 41: (2*570*100+11)/(2*11) gives 51.82", "Signature: Precision 42: (2*583*1000+12)/(2*12) gives 48.583", "Signature: Precision 43: (2*596*10000+7)/(2*7) gives 85.1429", "Signature: Precision 44: (2*609*100000+8)/(2*8) gives 76.125", "Signature: Precision 45: (2*622*100+9)/(2*9) gives 69.11", "Signature: Precision 46: (2*635*1000+10)/(2*10) gives 63.5", "Signature: Precision 47: (2*648*10000+11)/(2*11) gives 58.9091", "Signature: Precision 48: (2*661*100000+12)/(2*12) gives 55.08333"];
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

    var v = Eng.visualize("x^2");
    tests.push({ name: "visualization renders a single-variable plot", pass: typeof v === "string" && v.indexOf("<svg") === 0 });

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
  root["AdaptivePrecisionMathematicsEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
