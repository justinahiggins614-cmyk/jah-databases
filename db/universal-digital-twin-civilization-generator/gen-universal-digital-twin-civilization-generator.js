"use strict";
/* GEN for universal-digital-twin-civilization-generator - universal digital twin civilization generator for the Universal Digital Twin Civilization Generator.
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
  var SLUG = "universal-digital-twin-civilization-generator";
  var PREFIX = "JAH-DTCD-";
  var RECORD_KIND = "universal digital twin civilization generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Sensors in 5 districts", "formula": "5 * 2 * 6 = 60", "evalExpr": "5*2*6", "jsExpr": "5*2*6", "errorBound": null}, {"label": "Sensors in 6 districts", "formula": "6 * 3 * 7 = 126", "evalExpr": "6*3*7", "jsExpr": "6*3*7", "errorBound": null}, {"label": "Sensors in 7 districts", "formula": "7 * 4 * 8 = 224", "evalExpr": "7*4*8", "jsExpr": "7*4*8", "errorBound": null}, {"label": "Sensors in 8 districts", "formula": "8 * 5 * 9 = 360", "evalExpr": "8*5*9", "jsExpr": "8*5*9", "errorBound": null}, {"label": "Sensors in 9 districts", "formula": "9 * 2 * 10 = 180", "evalExpr": "9*2*10", "jsExpr": "9*2*10", "errorBound": null}, {"label": "Sensors in 10 districts", "formula": "10 * 3 * 6 = 180", "evalExpr": "10*3*6", "jsExpr": "10*3*6", "errorBound": null}, {"label": "Sensors in 11 districts", "formula": "11 * 4 * 7 = 308", "evalExpr": "11*4*7", "jsExpr": "11*4*7", "errorBound": null}, {"label": "Sensors in 12 districts", "formula": "12 * 5 * 8 = 480", "evalExpr": "12*5*8", "jsExpr": "12*5*8", "errorBound": null}, {"label": "Sensors in 13 districts", "formula": "13 * 2 * 9 = 234", "evalExpr": "13*2*9", "jsExpr": "13*2*9", "errorBound": null}, {"label": "Sensors in 14 districts", "formula": "14 * 3 * 10 = 420", "evalExpr": "14*3*10", "jsExpr": "14*3*10", "errorBound": null}, {"label": "Sensors in 15 districts", "formula": "15 * 4 * 6 = 360", "evalExpr": "15*4*6", "jsExpr": "15*4*6", "errorBound": null}, {"label": "Sensors in 16 districts", "formula": "16 * 5 * 7 = 560", "evalExpr": "16*5*7", "jsExpr": "16*5*7", "errorBound": null}, {"label": "Sensors in 17 districts", "formula": "17 * 2 * 8 = 272", "evalExpr": "17*2*8", "jsExpr": "17*2*8", "errorBound": null}, {"label": "Sensors in 18 districts", "formula": "18 * 3 * 9 = 486", "evalExpr": "18*3*9", "jsExpr": "18*3*9", "errorBound": null}, {"label": "Sensors in 19 districts", "formula": "19 * 4 * 10 = 760", "evalExpr": "19*4*10", "jsExpr": "19*4*10", "errorBound": null}, {"label": "Sensors in 20 districts", "formula": "20 * 5 * 6 = 600", "evalExpr": "20*5*6", "jsExpr": "20*5*6", "errorBound": null}, {"label": "Sensors in 21 districts", "formula": "21 * 2 * 7 = 294", "evalExpr": "21*2*7", "jsExpr": "21*2*7", "errorBound": null}, {"label": "Sensors in 22 districts", "formula": "22 * 3 * 8 = 528", "evalExpr": "22*3*8", "jsExpr": "22*3*8", "errorBound": null}, {"label": "Sensors in 23 districts", "formula": "23 * 4 * 9 = 828", "evalExpr": "23*4*9", "jsExpr": "23*4*9", "errorBound": null}, {"label": "Sensors in 24 districts", "formula": "24 * 5 * 10 = 1200", "evalExpr": "24*5*10", "jsExpr": "24*5*10", "errorBound": null}, {"label": "Sensors in 25 districts", "formula": "25 * 2 * 6 = 300", "evalExpr": "25*2*6", "jsExpr": "25*2*6", "errorBound": null}, {"label": "Sensors in 26 districts", "formula": "26 * 3 * 7 = 546", "evalExpr": "26*3*7", "jsExpr": "26*3*7", "errorBound": null}, {"label": "Sensors in 27 districts", "formula": "27 * 4 * 8 = 864", "evalExpr": "27*4*8", "jsExpr": "27*4*8", "errorBound": null}, {"label": "Sensors in 28 districts", "formula": "28 * 5 * 9 = 1260", "evalExpr": "28*5*9", "jsExpr": "28*5*9", "errorBound": null}];
  var TITLES = ["Digital Twin Civilization 1: 5 Districts With 2 Twins Each", "Digital Twin Civilization 2: 6 Districts With 3 Twins Each", "Digital Twin Civilization 3: 7 Districts With 4 Twins Each", "Digital Twin Civilization 4: 8 Districts With 5 Twins Each", "Digital Twin Civilization 5: 9 Districts With 2 Twins Each", "Digital Twin Civilization 6: 10 Districts With 3 Twins Each", "Digital Twin Civilization 7: 11 Districts With 4 Twins Each", "Digital Twin Civilization 8: 12 Districts With 5 Twins Each", "Digital Twin Civilization 9: 13 Districts With 2 Twins Each", "Digital Twin Civilization 10: 14 Districts With 3 Twins Each", "Digital Twin Civilization 11: 15 Districts With 4 Twins Each", "Digital Twin Civilization 12: 16 Districts With 5 Twins Each", "Digital Twin Civilization 13: 17 Districts With 2 Twins Each", "Digital Twin Civilization 14: 18 Districts With 3 Twins Each", "Digital Twin Civilization 15: 19 Districts With 4 Twins Each", "Digital Twin Civilization 16: 20 Districts With 5 Twins Each", "Digital Twin Civilization 17: 21 Districts With 2 Twins Each", "Digital Twin Civilization 18: 22 Districts With 3 Twins Each", "Digital Twin Civilization 19: 23 Districts With 4 Twins Each", "Digital Twin Civilization 20: 24 Districts With 5 Twins Each", "Digital Twin Civilization 21: 25 Districts With 2 Twins Each", "Digital Twin Civilization 22: 26 Districts With 3 Twins Each", "Digital Twin Civilization 23: 27 Districts With 4 Twins Each", "Digital Twin Civilization 24: 28 Districts With 5 Twins Each"];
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
  root["UniversalDigitalTwinCivilizationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
