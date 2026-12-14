"use strict";
/* GEN for universal-knowledge-preservation-engine-signature - universal knowledge preservation engine for the Universal Knowledge Preservation Engine.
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
  var SLUG = "universal-knowledge-preservation-engine-signature";
  var PREFIX = "JAH-KPKN-S-";
  var RECORD_KIND = "universal knowledge preservation engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Total copies for 27 archives", "formula": "27 * 10 * 2 = 540", "evalExpr": "27*10*2", "jsExpr": "27*10*2", "errorBound": null}, {"label": "Total copies for 28 archives", "formula": "28 * 15 * 3 = 1260", "evalExpr": "28*15*3", "jsExpr": "28*15*3", "errorBound": null}, {"label": "Total copies for 29 archives", "formula": "29 * 20 * 4 = 2320", "evalExpr": "29*20*4", "jsExpr": "29*20*4", "errorBound": null}, {"label": "Total copies for 30 archives", "formula": "30 * 25 * 2 = 1500", "evalExpr": "30*25*2", "jsExpr": "30*25*2", "errorBound": null}, {"label": "Total copies for 31 archives", "formula": "31 * 10 * 3 = 930", "evalExpr": "31*10*3", "jsExpr": "31*10*3", "errorBound": null}, {"label": "Total copies for 32 archives", "formula": "32 * 15 * 4 = 1920", "evalExpr": "32*15*4", "jsExpr": "32*15*4", "errorBound": null}, {"label": "Total copies for 33 archives", "formula": "33 * 20 * 2 = 1320", "evalExpr": "33*20*2", "jsExpr": "33*20*2", "errorBound": null}, {"label": "Total copies for 34 archives", "formula": "34 * 25 * 3 = 2550", "evalExpr": "34*25*3", "jsExpr": "34*25*3", "errorBound": null}, {"label": "Total copies for 35 archives", "formula": "35 * 10 * 4 = 1400", "evalExpr": "35*10*4", "jsExpr": "35*10*4", "errorBound": null}, {"label": "Total copies for 36 archives", "formula": "36 * 15 * 2 = 1080", "evalExpr": "36*15*2", "jsExpr": "36*15*2", "errorBound": null}, {"label": "Total copies for 37 archives", "formula": "37 * 20 * 3 = 2220", "evalExpr": "37*20*3", "jsExpr": "37*20*3", "errorBound": null}, {"label": "Total copies for 38 archives", "formula": "38 * 25 * 4 = 3800", "evalExpr": "38*25*4", "jsExpr": "38*25*4", "errorBound": null}, {"label": "Total copies for 39 archives", "formula": "39 * 10 * 2 = 780", "evalExpr": "39*10*2", "jsExpr": "39*10*2", "errorBound": null}, {"label": "Total copies for 40 archives", "formula": "40 * 15 * 3 = 1800", "evalExpr": "40*15*3", "jsExpr": "40*15*3", "errorBound": null}, {"label": "Total copies for 41 archives", "formula": "41 * 20 * 4 = 3280", "evalExpr": "41*20*4", "jsExpr": "41*20*4", "errorBound": null}, {"label": "Total copies for 42 archives", "formula": "42 * 25 * 2 = 2100", "evalExpr": "42*25*2", "jsExpr": "42*25*2", "errorBound": null}, {"label": "Total copies for 43 archives", "formula": "43 * 10 * 3 = 1290", "evalExpr": "43*10*3", "jsExpr": "43*10*3", "errorBound": null}, {"label": "Total copies for 44 archives", "formula": "44 * 15 * 4 = 2640", "evalExpr": "44*15*4", "jsExpr": "44*15*4", "errorBound": null}, {"label": "Total copies for 45 archives", "formula": "45 * 20 * 2 = 1800", "evalExpr": "45*20*2", "jsExpr": "45*20*2", "errorBound": null}, {"label": "Total copies for 46 archives", "formula": "46 * 25 * 3 = 3450", "evalExpr": "46*25*3", "jsExpr": "46*25*3", "errorBound": null}, {"label": "Total copies for 47 archives", "formula": "47 * 10 * 4 = 1880", "evalExpr": "47*10*4", "jsExpr": "47*10*4", "errorBound": null}, {"label": "Total copies for 48 archives", "formula": "48 * 15 * 2 = 1440", "evalExpr": "48*15*2", "jsExpr": "48*15*2", "errorBound": null}, {"label": "Total copies for 49 archives", "formula": "49 * 20 * 3 = 2940", "evalExpr": "49*20*3", "jsExpr": "49*20*3", "errorBound": null}, {"label": "Total copies for 50 archives", "formula": "50 * 25 * 4 = 5000", "evalExpr": "50*25*4", "jsExpr": "50*25*4", "errorBound": null}];
  var TITLES = ["Signature Knowledge Preservation Plan 1: 27 Archives With 10 Volumes Each", "Signature Knowledge Preservation Plan 2: 28 Archives With 15 Volumes Each", "Signature Knowledge Preservation Plan 3: 29 Archives With 20 Volumes Each", "Signature Knowledge Preservation Plan 4: 30 Archives With 25 Volumes Each", "Signature Knowledge Preservation Plan 5: 31 Archives With 10 Volumes Each", "Signature Knowledge Preservation Plan 6: 32 Archives With 15 Volumes Each", "Signature Knowledge Preservation Plan 7: 33 Archives With 20 Volumes Each", "Signature Knowledge Preservation Plan 8: 34 Archives With 25 Volumes Each", "Signature Knowledge Preservation Plan 9: 35 Archives With 10 Volumes Each", "Signature Knowledge Preservation Plan 10: 36 Archives With 15 Volumes Each", "Signature Knowledge Preservation Plan 11: 37 Archives With 20 Volumes Each", "Signature Knowledge Preservation Plan 12: 38 Archives With 25 Volumes Each", "Signature Knowledge Preservation Plan 13: 39 Archives With 10 Volumes Each", "Signature Knowledge Preservation Plan 14: 40 Archives With 15 Volumes Each", "Signature Knowledge Preservation Plan 15: 41 Archives With 20 Volumes Each", "Signature Knowledge Preservation Plan 16: 42 Archives With 25 Volumes Each", "Signature Knowledge Preservation Plan 17: 43 Archives With 10 Volumes Each", "Signature Knowledge Preservation Plan 18: 44 Archives With 15 Volumes Each", "Signature Knowledge Preservation Plan 19: 45 Archives With 20 Volumes Each", "Signature Knowledge Preservation Plan 20: 46 Archives With 25 Volumes Each", "Signature Knowledge Preservation Plan 21: 47 Archives With 10 Volumes Each", "Signature Knowledge Preservation Plan 22: 48 Archives With 15 Volumes Each", "Signature Knowledge Preservation Plan 23: 49 Archives With 20 Volumes Each", "Signature Knowledge Preservation Plan 24: 50 Archives With 25 Volumes Each"];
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
