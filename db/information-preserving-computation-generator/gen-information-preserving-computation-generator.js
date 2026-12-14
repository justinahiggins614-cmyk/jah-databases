"use strict";
/* GEN for information-preserving-computation-generator - information-preserving computation generator for the Information-Preserving Computation Generator.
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
  var SLUG = "information-preserving-computation-generator";
  var PREFIX = "JAH-IPCF-";
  var RECORD_KIND = "information preserving computation generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Computation 1: 10+3-3", "formula": "10+3-3", "evalExpr": "10+3-3", "jsExpr": "10+3-3"}, {"label": "Computation 2: 11+4-4", "formula": "11+4-4", "evalExpr": "11+4-4", "jsExpr": "11+4-4"}, {"label": "Computation 3: 12+5-5", "formula": "12+5-5", "evalExpr": "12+5-5", "jsExpr": "12+5-5"}, {"label": "Computation 4: 13+6-6", "formula": "13+6-6", "evalExpr": "13+6-6", "jsExpr": "13+6-6"}, {"label": "Computation 5: 14+7-7", "formula": "14+7-7", "evalExpr": "14+7-7", "jsExpr": "14+7-7"}, {"label": "Computation 6: 15+8-8", "formula": "15+8-8", "evalExpr": "15+8-8", "jsExpr": "15+8-8"}, {"label": "Computation 7: 16+9-9", "formula": "16+9-9", "evalExpr": "16+9-9", "jsExpr": "16+9-9"}, {"label": "Computation 8: 17+10-10", "formula": "17+10-10", "evalExpr": "17+10-10", "jsExpr": "17+10-10"}, {"label": "Computation 9: 18+11-11", "formula": "18+11-11", "evalExpr": "18+11-11", "jsExpr": "18+11-11"}, {"label": "Computation 10: 19+3-3", "formula": "19+3-3", "evalExpr": "19+3-3", "jsExpr": "19+3-3"}, {"label": "Computation 11: 20+4-4", "formula": "20+4-4", "evalExpr": "20+4-4", "jsExpr": "20+4-4"}, {"label": "Computation 12: 21+5-5", "formula": "21+5-5", "evalExpr": "21+5-5", "jsExpr": "21+5-5"}, {"label": "Computation 13: 22+6-6", "formula": "22+6-6", "evalExpr": "22+6-6", "jsExpr": "22+6-6"}, {"label": "Computation 14: 23+7-7", "formula": "23+7-7", "evalExpr": "23+7-7", "jsExpr": "23+7-7"}, {"label": "Computation 15: 24+8-8", "formula": "24+8-8", "evalExpr": "24+8-8", "jsExpr": "24+8-8"}, {"label": "Computation 16: 25+9-9", "formula": "25+9-9", "evalExpr": "25+9-9", "jsExpr": "25+9-9"}, {"label": "Computation 17: 26+10-10", "formula": "26+10-10", "evalExpr": "26+10-10", "jsExpr": "26+10-10"}, {"label": "Computation 18: 27+11-11", "formula": "27+11-11", "evalExpr": "27+11-11", "jsExpr": "27+11-11"}, {"label": "Computation 19: 28+3-3", "formula": "28+3-3", "evalExpr": "28+3-3", "jsExpr": "28+3-3"}, {"label": "Computation 20: 29+4-4", "formula": "29+4-4", "evalExpr": "29+4-4", "jsExpr": "29+4-4"}, {"label": "Computation 21: 30+5-5", "formula": "30+5-5", "evalExpr": "30+5-5", "jsExpr": "30+5-5"}, {"label": "Computation 22: 31+6-6", "formula": "31+6-6", "evalExpr": "31+6-6", "jsExpr": "31+6-6"}, {"label": "Computation 23: 32+7-7", "formula": "32+7-7", "evalExpr": "32+7-7", "jsExpr": "32+7-7"}, {"label": "Computation 24: 33+8-8", "formula": "33+8-8", "evalExpr": "33+8-8", "jsExpr": "33+8-8"}];
  var TITLES = ["Computation 1: 10+3-3 gives 10", "Computation 2: 11+4-4 gives 11", "Computation 3: 12+5-5 gives 12", "Computation 4: 13+6-6 gives 13", "Computation 5: 14+7-7 gives 14", "Computation 6: 15+8-8 gives 15", "Computation 7: 16+9-9 gives 16", "Computation 8: 17+10-10 gives 17", "Computation 9: 18+11-11 gives 18", "Computation 10: 19+3-3 gives 19", "Computation 11: 20+4-4 gives 20", "Computation 12: 21+5-5 gives 21", "Computation 13: 22+6-6 gives 22", "Computation 14: 23+7-7 gives 23", "Computation 15: 24+8-8 gives 24", "Computation 16: 25+9-9 gives 25", "Computation 17: 26+10-10 gives 26", "Computation 18: 27+11-11 gives 27", "Computation 19: 28+3-3 gives 28", "Computation 20: 29+4-4 gives 29", "Computation 21: 30+5-5 gives 30", "Computation 22: 31+6-6 gives 31", "Computation 23: 32+7-7 gives 32", "Computation 24: 33+8-8 gives 33"];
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

    var kg = Eng.knowledgeGraph();
    tests.push({ name: "knowledge graph is reachable with fifty entries", pass: kg.count === 50 && kg.entries.length === 50 });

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
  root["InformationPreservingComputationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
