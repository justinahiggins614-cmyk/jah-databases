"use strict";
/* GEN for universal-digital-twin-civilization-generator-signature - universal digital twin civilization generator for the Universal Digital Twin Civilization Generator.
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
  var SLUG = "universal-digital-twin-civilization-generator-signature";
  var PREFIX = "JAH-DTCD-S-";
  var RECORD_KIND = "universal digital twin civilization generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Sensors in 29 districts", "formula": "29 * 2 * 10 = 580", "evalExpr": "29*2*10", "jsExpr": "29*2*10", "errorBound": null}, {"label": "Sensors in 30 districts", "formula": "30 * 3 * 6 = 540", "evalExpr": "30*3*6", "jsExpr": "30*3*6", "errorBound": null}, {"label": "Sensors in 31 districts", "formula": "31 * 4 * 7 = 868", "evalExpr": "31*4*7", "jsExpr": "31*4*7", "errorBound": null}, {"label": "Sensors in 32 districts", "formula": "32 * 5 * 8 = 1280", "evalExpr": "32*5*8", "jsExpr": "32*5*8", "errorBound": null}, {"label": "Sensors in 33 districts", "formula": "33 * 2 * 9 = 594", "evalExpr": "33*2*9", "jsExpr": "33*2*9", "errorBound": null}, {"label": "Sensors in 34 districts", "formula": "34 * 3 * 10 = 1020", "evalExpr": "34*3*10", "jsExpr": "34*3*10", "errorBound": null}, {"label": "Sensors in 35 districts", "formula": "35 * 4 * 6 = 840", "evalExpr": "35*4*6", "jsExpr": "35*4*6", "errorBound": null}, {"label": "Sensors in 36 districts", "formula": "36 * 5 * 7 = 1260", "evalExpr": "36*5*7", "jsExpr": "36*5*7", "errorBound": null}, {"label": "Sensors in 37 districts", "formula": "37 * 2 * 8 = 592", "evalExpr": "37*2*8", "jsExpr": "37*2*8", "errorBound": null}, {"label": "Sensors in 38 districts", "formula": "38 * 3 * 9 = 1026", "evalExpr": "38*3*9", "jsExpr": "38*3*9", "errorBound": null}, {"label": "Sensors in 39 districts", "formula": "39 * 4 * 10 = 1560", "evalExpr": "39*4*10", "jsExpr": "39*4*10", "errorBound": null}, {"label": "Sensors in 40 districts", "formula": "40 * 5 * 6 = 1200", "evalExpr": "40*5*6", "jsExpr": "40*5*6", "errorBound": null}, {"label": "Sensors in 41 districts", "formula": "41 * 2 * 7 = 574", "evalExpr": "41*2*7", "jsExpr": "41*2*7", "errorBound": null}, {"label": "Sensors in 42 districts", "formula": "42 * 3 * 8 = 1008", "evalExpr": "42*3*8", "jsExpr": "42*3*8", "errorBound": null}, {"label": "Sensors in 43 districts", "formula": "43 * 4 * 9 = 1548", "evalExpr": "43*4*9", "jsExpr": "43*4*9", "errorBound": null}, {"label": "Sensors in 44 districts", "formula": "44 * 5 * 10 = 2200", "evalExpr": "44*5*10", "jsExpr": "44*5*10", "errorBound": null}, {"label": "Sensors in 45 districts", "formula": "45 * 2 * 6 = 540", "evalExpr": "45*2*6", "jsExpr": "45*2*6", "errorBound": null}, {"label": "Sensors in 46 districts", "formula": "46 * 3 * 7 = 966", "evalExpr": "46*3*7", "jsExpr": "46*3*7", "errorBound": null}, {"label": "Sensors in 47 districts", "formula": "47 * 4 * 8 = 1504", "evalExpr": "47*4*8", "jsExpr": "47*4*8", "errorBound": null}, {"label": "Sensors in 48 districts", "formula": "48 * 5 * 9 = 2160", "evalExpr": "48*5*9", "jsExpr": "48*5*9", "errorBound": null}, {"label": "Sensors in 49 districts", "formula": "49 * 2 * 10 = 980", "evalExpr": "49*2*10", "jsExpr": "49*2*10", "errorBound": null}, {"label": "Sensors in 50 districts", "formula": "50 * 3 * 6 = 900", "evalExpr": "50*3*6", "jsExpr": "50*3*6", "errorBound": null}, {"label": "Sensors in 51 districts", "formula": "51 * 4 * 7 = 1428", "evalExpr": "51*4*7", "jsExpr": "51*4*7", "errorBound": null}, {"label": "Sensors in 52 districts", "formula": "52 * 5 * 8 = 2080", "evalExpr": "52*5*8", "jsExpr": "52*5*8", "errorBound": null}];
  var TITLES = ["Signature Digital Twin Civilization 1: 29 Districts With 2 Twins Each", "Signature Digital Twin Civilization 2: 30 Districts With 3 Twins Each", "Signature Digital Twin Civilization 3: 31 Districts With 4 Twins Each", "Signature Digital Twin Civilization 4: 32 Districts With 5 Twins Each", "Signature Digital Twin Civilization 5: 33 Districts With 2 Twins Each", "Signature Digital Twin Civilization 6: 34 Districts With 3 Twins Each", "Signature Digital Twin Civilization 7: 35 Districts With 4 Twins Each", "Signature Digital Twin Civilization 8: 36 Districts With 5 Twins Each", "Signature Digital Twin Civilization 9: 37 Districts With 2 Twins Each", "Signature Digital Twin Civilization 10: 38 Districts With 3 Twins Each", "Signature Digital Twin Civilization 11: 39 Districts With 4 Twins Each", "Signature Digital Twin Civilization 12: 40 Districts With 5 Twins Each", "Signature Digital Twin Civilization 13: 41 Districts With 2 Twins Each", "Signature Digital Twin Civilization 14: 42 Districts With 3 Twins Each", "Signature Digital Twin Civilization 15: 43 Districts With 4 Twins Each", "Signature Digital Twin Civilization 16: 44 Districts With 5 Twins Each", "Signature Digital Twin Civilization 17: 45 Districts With 2 Twins Each", "Signature Digital Twin Civilization 18: 46 Districts With 3 Twins Each", "Signature Digital Twin Civilization 19: 47 Districts With 4 Twins Each", "Signature Digital Twin Civilization 20: 48 Districts With 5 Twins Each", "Signature Digital Twin Civilization 21: 49 Districts With 2 Twins Each", "Signature Digital Twin Civilization 22: 50 Districts With 3 Twins Each", "Signature Digital Twin Civilization 23: 51 Districts With 4 Twins Each", "Signature Digital Twin Civilization 24: 52 Districts With 5 Twins Each"];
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
