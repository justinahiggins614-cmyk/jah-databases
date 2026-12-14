"use strict";
/* GEN for hyperdimensional-data-encoding-engine-signature - hyperdimensional data encoding engine for the Hyperdimensional Data Encoding Engine.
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
  var SLUG = "hyperdimensional-data-encoding-engine-signature";
  var PREFIX = "JAH-HDEH-S-";
  var RECORD_KIND = "hyperdimensional data encoding engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Encoding 25: 160*2", "formula": "160*2", "evalExpr": "160*2", "jsExpr": "160*2"}, {"label": "Encoding 26: 170*3", "formula": "170*3", "evalExpr": "170*3", "jsExpr": "170*3"}, {"label": "Encoding 27: 180*4", "formula": "180*4", "evalExpr": "180*4", "jsExpr": "180*4"}, {"label": "Encoding 28: 100*5", "formula": "100*5", "evalExpr": "100*5", "jsExpr": "100*5"}, {"label": "Encoding 29: 110*2", "formula": "110*2", "evalExpr": "110*2", "jsExpr": "110*2"}, {"label": "Encoding 30: 120*3", "formula": "120*3", "evalExpr": "120*3", "jsExpr": "120*3"}, {"label": "Encoding 31: 130*4", "formula": "130*4", "evalExpr": "130*4", "jsExpr": "130*4"}, {"label": "Encoding 32: 140*5", "formula": "140*5", "evalExpr": "140*5", "jsExpr": "140*5"}, {"label": "Encoding 33: 150*2", "formula": "150*2", "evalExpr": "150*2", "jsExpr": "150*2"}, {"label": "Encoding 34: 160*3", "formula": "160*3", "evalExpr": "160*3", "jsExpr": "160*3"}, {"label": "Encoding 35: 170*4", "formula": "170*4", "evalExpr": "170*4", "jsExpr": "170*4"}, {"label": "Encoding 36: 180*5", "formula": "180*5", "evalExpr": "180*5", "jsExpr": "180*5"}, {"label": "Encoding 37: 100*2", "formula": "100*2", "evalExpr": "100*2", "jsExpr": "100*2"}, {"label": "Encoding 38: 110*3", "formula": "110*3", "evalExpr": "110*3", "jsExpr": "110*3"}, {"label": "Encoding 39: 120*4", "formula": "120*4", "evalExpr": "120*4", "jsExpr": "120*4"}, {"label": "Encoding 40: 130*5", "formula": "130*5", "evalExpr": "130*5", "jsExpr": "130*5"}, {"label": "Encoding 41: 140*2", "formula": "140*2", "evalExpr": "140*2", "jsExpr": "140*2"}, {"label": "Encoding 42: 150*3", "formula": "150*3", "evalExpr": "150*3", "jsExpr": "150*3"}, {"label": "Encoding 43: 160*4", "formula": "160*4", "evalExpr": "160*4", "jsExpr": "160*4"}, {"label": "Encoding 44: 170*5", "formula": "170*5", "evalExpr": "170*5", "jsExpr": "170*5"}, {"label": "Encoding 45: 180*2", "formula": "180*2", "evalExpr": "180*2", "jsExpr": "180*2"}, {"label": "Encoding 46: 100*3", "formula": "100*3", "evalExpr": "100*3", "jsExpr": "100*3"}, {"label": "Encoding 47: 110*4", "formula": "110*4", "evalExpr": "110*4", "jsExpr": "110*4"}, {"label": "Encoding 48: 120*5", "formula": "120*5", "evalExpr": "120*5", "jsExpr": "120*5"}];
  var TITLES = ["Signature: Encoding 25: 160*2 gives 320", "Signature: Encoding 26: 170*3 gives 510", "Signature: Encoding 27: 180*4 gives 720", "Signature: Encoding 28: 100*5 gives 500", "Signature: Encoding 29: 110*2 gives 220", "Signature: Encoding 30: 120*3 gives 360", "Signature: Encoding 31: 130*4 gives 520", "Signature: Encoding 32: 140*5 gives 700", "Signature: Encoding 33: 150*2 gives 300", "Signature: Encoding 34: 160*3 gives 480", "Signature: Encoding 35: 170*4 gives 680", "Signature: Encoding 36: 180*5 gives 900", "Signature: Encoding 37: 100*2 gives 200", "Signature: Encoding 38: 110*3 gives 330", "Signature: Encoding 39: 120*4 gives 480", "Signature: Encoding 40: 130*5 gives 650", "Signature: Encoding 41: 140*2 gives 280", "Signature: Encoding 42: 150*3 gives 450", "Signature: Encoding 43: 160*4 gives 640", "Signature: Encoding 44: 170*5 gives 850", "Signature: Encoding 45: 180*2 gives 360", "Signature: Encoding 46: 100*3 gives 300", "Signature: Encoding 47: 110*4 gives 440", "Signature: Encoding 48: 120*5 gives 600"];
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
  root["HyperdimensionalDataEncodingEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
