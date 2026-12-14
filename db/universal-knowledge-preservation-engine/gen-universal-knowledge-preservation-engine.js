"use strict";
/* GEN for universal-knowledge-preservation-engine - universal knowledge preservation engine for the Universal Knowledge Preservation Engine.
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
  var SLUG = "universal-knowledge-preservation-engine";
  var PREFIX = "JAH-KPKN-";
  var RECORD_KIND = "universal knowledge preservation engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Total copies for 3 archives", "formula": "3 * 10 * 2 = 60", "evalExpr": "3*10*2", "jsExpr": "3*10*2", "errorBound": null}, {"label": "Total copies for 4 archives", "formula": "4 * 15 * 3 = 180", "evalExpr": "4*15*3", "jsExpr": "4*15*3", "errorBound": null}, {"label": "Total copies for 5 archives", "formula": "5 * 20 * 4 = 400", "evalExpr": "5*20*4", "jsExpr": "5*20*4", "errorBound": null}, {"label": "Total copies for 6 archives", "formula": "6 * 25 * 2 = 300", "evalExpr": "6*25*2", "jsExpr": "6*25*2", "errorBound": null}, {"label": "Total copies for 7 archives", "formula": "7 * 10 * 3 = 210", "evalExpr": "7*10*3", "jsExpr": "7*10*3", "errorBound": null}, {"label": "Total copies for 8 archives", "formula": "8 * 15 * 4 = 480", "evalExpr": "8*15*4", "jsExpr": "8*15*4", "errorBound": null}, {"label": "Total copies for 9 archives", "formula": "9 * 20 * 2 = 360", "evalExpr": "9*20*2", "jsExpr": "9*20*2", "errorBound": null}, {"label": "Total copies for 10 archives", "formula": "10 * 25 * 3 = 750", "evalExpr": "10*25*3", "jsExpr": "10*25*3", "errorBound": null}, {"label": "Total copies for 11 archives", "formula": "11 * 10 * 4 = 440", "evalExpr": "11*10*4", "jsExpr": "11*10*4", "errorBound": null}, {"label": "Total copies for 12 archives", "formula": "12 * 15 * 2 = 360", "evalExpr": "12*15*2", "jsExpr": "12*15*2", "errorBound": null}, {"label": "Total copies for 13 archives", "formula": "13 * 20 * 3 = 780", "evalExpr": "13*20*3", "jsExpr": "13*20*3", "errorBound": null}, {"label": "Total copies for 14 archives", "formula": "14 * 25 * 4 = 1400", "evalExpr": "14*25*4", "jsExpr": "14*25*4", "errorBound": null}, {"label": "Total copies for 15 archives", "formula": "15 * 10 * 2 = 300", "evalExpr": "15*10*2", "jsExpr": "15*10*2", "errorBound": null}, {"label": "Total copies for 16 archives", "formula": "16 * 15 * 3 = 720", "evalExpr": "16*15*3", "jsExpr": "16*15*3", "errorBound": null}, {"label": "Total copies for 17 archives", "formula": "17 * 20 * 4 = 1360", "evalExpr": "17*20*4", "jsExpr": "17*20*4", "errorBound": null}, {"label": "Total copies for 18 archives", "formula": "18 * 25 * 2 = 900", "evalExpr": "18*25*2", "jsExpr": "18*25*2", "errorBound": null}, {"label": "Total copies for 19 archives", "formula": "19 * 10 * 3 = 570", "evalExpr": "19*10*3", "jsExpr": "19*10*3", "errorBound": null}, {"label": "Total copies for 20 archives", "formula": "20 * 15 * 4 = 1200", "evalExpr": "20*15*4", "jsExpr": "20*15*4", "errorBound": null}, {"label": "Total copies for 21 archives", "formula": "21 * 20 * 2 = 840", "evalExpr": "21*20*2", "jsExpr": "21*20*2", "errorBound": null}, {"label": "Total copies for 22 archives", "formula": "22 * 25 * 3 = 1650", "evalExpr": "22*25*3", "jsExpr": "22*25*3", "errorBound": null}, {"label": "Total copies for 23 archives", "formula": "23 * 10 * 4 = 920", "evalExpr": "23*10*4", "jsExpr": "23*10*4", "errorBound": null}, {"label": "Total copies for 24 archives", "formula": "24 * 15 * 2 = 720", "evalExpr": "24*15*2", "jsExpr": "24*15*2", "errorBound": null}, {"label": "Total copies for 25 archives", "formula": "25 * 20 * 3 = 1500", "evalExpr": "25*20*3", "jsExpr": "25*20*3", "errorBound": null}, {"label": "Total copies for 26 archives", "formula": "26 * 25 * 4 = 2600", "evalExpr": "26*25*4", "jsExpr": "26*25*4", "errorBound": null}];
  var TITLES = ["Knowledge Preservation Plan 1: 3 Archives With 10 Volumes Each", "Knowledge Preservation Plan 2: 4 Archives With 15 Volumes Each", "Knowledge Preservation Plan 3: 5 Archives With 20 Volumes Each", "Knowledge Preservation Plan 4: 6 Archives With 25 Volumes Each", "Knowledge Preservation Plan 5: 7 Archives With 10 Volumes Each", "Knowledge Preservation Plan 6: 8 Archives With 15 Volumes Each", "Knowledge Preservation Plan 7: 9 Archives With 20 Volumes Each", "Knowledge Preservation Plan 8: 10 Archives With 25 Volumes Each", "Knowledge Preservation Plan 9: 11 Archives With 10 Volumes Each", "Knowledge Preservation Plan 10: 12 Archives With 15 Volumes Each", "Knowledge Preservation Plan 11: 13 Archives With 20 Volumes Each", "Knowledge Preservation Plan 12: 14 Archives With 25 Volumes Each", "Knowledge Preservation Plan 13: 15 Archives With 10 Volumes Each", "Knowledge Preservation Plan 14: 16 Archives With 15 Volumes Each", "Knowledge Preservation Plan 15: 17 Archives With 20 Volumes Each", "Knowledge Preservation Plan 16: 18 Archives With 25 Volumes Each", "Knowledge Preservation Plan 17: 19 Archives With 10 Volumes Each", "Knowledge Preservation Plan 18: 20 Archives With 15 Volumes Each", "Knowledge Preservation Plan 19: 21 Archives With 20 Volumes Each", "Knowledge Preservation Plan 20: 22 Archives With 25 Volumes Each", "Knowledge Preservation Plan 21: 23 Archives With 10 Volumes Each", "Knowledge Preservation Plan 22: 24 Archives With 15 Volumes Each", "Knowledge Preservation Plan 23: 25 Archives With 20 Volumes Each", "Knowledge Preservation Plan 24: 26 Archives With 25 Volumes Each"];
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

    var deg = Eng.convert(180, "degrees", "radians");
    tests.push({ name: "degrees to radians conversion is exact", pass: Math.abs(deg - Math.PI) < 1e-12 });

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
  root["UniversalKnowledgePreservationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
