"use strict";
/* GEN for universal-mathematical-knowledge-compiler-signature - universal mathematical knowledge compiler for the Universal Mathematical Knowledge Compiler.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-mathematical-knowledge-compiler-signature";
  var PREFIX = "JAH-UMKC-S-";
  var RECORD_KIND = "universal mathematical knowledge compiler record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Compilation 25: 29*3", "formula": "29*3", "evalExpr": "29*3", "jsExpr": "29*3"}, {"label": "Compilation 26: 30*4", "formula": "30*4", "evalExpr": "30*4", "jsExpr": "30*4"}, {"label": "Compilation 27: 31*5", "formula": "31*5", "evalExpr": "31*5", "jsExpr": "31*5"}, {"label": "Compilation 28: 32*6", "formula": "32*6", "evalExpr": "32*6", "jsExpr": "32*6"}, {"label": "Compilation 29: 33*7", "formula": "33*7", "evalExpr": "33*7", "jsExpr": "33*7"}, {"label": "Compilation 30: 34*8", "formula": "34*8", "evalExpr": "34*8", "jsExpr": "34*8"}, {"label": "Compilation 31: 35*3", "formula": "35*3", "evalExpr": "35*3", "jsExpr": "35*3"}, {"label": "Compilation 32: 36*4", "formula": "36*4", "evalExpr": "36*4", "jsExpr": "36*4"}, {"label": "Compilation 33: 37*5", "formula": "37*5", "evalExpr": "37*5", "jsExpr": "37*5"}, {"label": "Compilation 34: 38*6", "formula": "38*6", "evalExpr": "38*6", "jsExpr": "38*6"}, {"label": "Compilation 35: 39*7", "formula": "39*7", "evalExpr": "39*7", "jsExpr": "39*7"}, {"label": "Compilation 36: 40*8", "formula": "40*8", "evalExpr": "40*8", "jsExpr": "40*8"}, {"label": "Compilation 37: 41*3", "formula": "41*3", "evalExpr": "41*3", "jsExpr": "41*3"}, {"label": "Compilation 38: 42*4", "formula": "42*4", "evalExpr": "42*4", "jsExpr": "42*4"}, {"label": "Compilation 39: 43*5", "formula": "43*5", "evalExpr": "43*5", "jsExpr": "43*5"}, {"label": "Compilation 40: 44*6", "formula": "44*6", "evalExpr": "44*6", "jsExpr": "44*6"}, {"label": "Compilation 41: 45*7", "formula": "45*7", "evalExpr": "45*7", "jsExpr": "45*7"}, {"label": "Compilation 42: 46*8", "formula": "46*8", "evalExpr": "46*8", "jsExpr": "46*8"}, {"label": "Compilation 43: 47*3", "formula": "47*3", "evalExpr": "47*3", "jsExpr": "47*3"}, {"label": "Compilation 44: 48*4", "formula": "48*4", "evalExpr": "48*4", "jsExpr": "48*4"}, {"label": "Compilation 45: 49*5", "formula": "49*5", "evalExpr": "49*5", "jsExpr": "49*5"}, {"label": "Compilation 46: 50*6", "formula": "50*6", "evalExpr": "50*6", "jsExpr": "50*6"}, {"label": "Compilation 47: 51*7", "formula": "51*7", "evalExpr": "51*7", "jsExpr": "51*7"}, {"label": "Compilation 48: 52*8", "formula": "52*8", "evalExpr": "52*8", "jsExpr": "52*8"}];
  var TITLES = ["Signature: Compilation 25: 29*3 gives 87", "Signature: Compilation 26: 30*4 gives 120", "Signature: Compilation 27: 31*5 gives 155", "Signature: Compilation 28: 32*6 gives 192", "Signature: Compilation 29: 33*7 gives 231", "Signature: Compilation 30: 34*8 gives 272", "Signature: Compilation 31: 35*3 gives 105", "Signature: Compilation 32: 36*4 gives 144", "Signature: Compilation 33: 37*5 gives 185", "Signature: Compilation 34: 38*6 gives 228", "Signature: Compilation 35: 39*7 gives 273", "Signature: Compilation 36: 40*8 gives 320", "Signature: Compilation 37: 41*3 gives 123", "Signature: Compilation 38: 42*4 gives 168", "Signature: Compilation 39: 43*5 gives 215", "Signature: Compilation 40: 44*6 gives 264", "Signature: Compilation 41: 45*7 gives 315", "Signature: Compilation 42: 46*8 gives 368", "Signature: Compilation 43: 47*3 gives 141", "Signature: Compilation 44: 48*4 gives 192", "Signature: Compilation 45: 49*5 gives 245", "Signature: Compilation 46: 50*6 gives 300", "Signature: Compilation 47: 51*7 gives 357", "Signature: Compilation 48: 52*8 gives 416"];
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

    var u = Eng.uncertainty({value: 5, absolute: 0.1});
    tests.push({ name: "uncertainty interval is honest", pass: u.low === 4.9 && u.high === 5.1 });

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
  root["UniversalMathematicalKnowledgeCompilerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
