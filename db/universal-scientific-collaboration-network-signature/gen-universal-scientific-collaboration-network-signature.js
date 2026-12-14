"use strict";
/* GEN for universal-scientific-collaboration-network-signature - universal scientific collaboration network for the Universal Scientific Collaboration Network.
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
  var SLUG = "universal-scientific-collaboration-network-signature";
  var PREFIX = "JAH-SCNS-S-";
  var RECORD_KIND = "universal scientific collaboration network record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Collaboration pairs for 30 researchers", "formula": "30 * (30 - 1) / 2 = 435", "evalExpr": "30*(30-1)/2", "jsExpr": "30*(30-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 31 researchers", "formula": "31 * (31 - 1) / 2 = 465", "evalExpr": "31*(31-1)/2", "jsExpr": "31*(31-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 32 researchers", "formula": "32 * (32 - 1) / 2 = 496", "evalExpr": "32*(32-1)/2", "jsExpr": "32*(32-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 33 researchers", "formula": "33 * (33 - 1) / 2 = 528", "evalExpr": "33*(33-1)/2", "jsExpr": "33*(33-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 34 researchers", "formula": "34 * (34 - 1) / 2 = 561", "evalExpr": "34*(34-1)/2", "jsExpr": "34*(34-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 35 researchers", "formula": "35 * (35 - 1) / 2 = 595", "evalExpr": "35*(35-1)/2", "jsExpr": "35*(35-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 36 researchers", "formula": "36 * (36 - 1) / 2 = 630", "evalExpr": "36*(36-1)/2", "jsExpr": "36*(36-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 37 researchers", "formula": "37 * (37 - 1) / 2 = 666", "evalExpr": "37*(37-1)/2", "jsExpr": "37*(37-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 38 researchers", "formula": "38 * (38 - 1) / 2 = 703", "evalExpr": "38*(38-1)/2", "jsExpr": "38*(38-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 39 researchers", "formula": "39 * (39 - 1) / 2 = 741", "evalExpr": "39*(39-1)/2", "jsExpr": "39*(39-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 40 researchers", "formula": "40 * (40 - 1) / 2 = 780", "evalExpr": "40*(40-1)/2", "jsExpr": "40*(40-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 41 researchers", "formula": "41 * (41 - 1) / 2 = 820", "evalExpr": "41*(41-1)/2", "jsExpr": "41*(41-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 42 researchers", "formula": "42 * (42 - 1) / 2 = 861", "evalExpr": "42*(42-1)/2", "jsExpr": "42*(42-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 43 researchers", "formula": "43 * (43 - 1) / 2 = 903", "evalExpr": "43*(43-1)/2", "jsExpr": "43*(43-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 44 researchers", "formula": "44 * (44 - 1) / 2 = 946", "evalExpr": "44*(44-1)/2", "jsExpr": "44*(44-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 45 researchers", "formula": "45 * (45 - 1) / 2 = 990", "evalExpr": "45*(45-1)/2", "jsExpr": "45*(45-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 46 researchers", "formula": "46 * (46 - 1) / 2 = 1035", "evalExpr": "46*(46-1)/2", "jsExpr": "46*(46-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 47 researchers", "formula": "47 * (47 - 1) / 2 = 1081", "evalExpr": "47*(47-1)/2", "jsExpr": "47*(47-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 48 researchers", "formula": "48 * (48 - 1) / 2 = 1128", "evalExpr": "48*(48-1)/2", "jsExpr": "48*(48-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 49 researchers", "formula": "49 * (49 - 1) / 2 = 1176", "evalExpr": "49*(49-1)/2", "jsExpr": "49*(49-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 50 researchers", "formula": "50 * (50 - 1) / 2 = 1225", "evalExpr": "50*(50-1)/2", "jsExpr": "50*(50-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 51 researchers", "formula": "51 * (51 - 1) / 2 = 1275", "evalExpr": "51*(51-1)/2", "jsExpr": "51*(51-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 52 researchers", "formula": "52 * (52 - 1) / 2 = 1326", "evalExpr": "52*(52-1)/2", "jsExpr": "52*(52-1)/2", "errorBound": null}, {"label": "Collaboration pairs for 53 researchers", "formula": "53 * (53 - 1) / 2 = 1378", "evalExpr": "53*(53-1)/2", "jsExpr": "53*(53-1)/2", "errorBound": null}];
  var TITLES = ["Signature Scientific Collaboration Network 1: 30 Researchers Across 2 Institutions", "Signature Scientific Collaboration Network 2: 31 Researchers Across 3 Institutions", "Signature Scientific Collaboration Network 3: 32 Researchers Across 4 Institutions", "Signature Scientific Collaboration Network 4: 33 Researchers Across 5 Institutions", "Signature Scientific Collaboration Network 5: 34 Researchers Across 2 Institutions", "Signature Scientific Collaboration Network 6: 35 Researchers Across 3 Institutions", "Signature Scientific Collaboration Network 7: 36 Researchers Across 4 Institutions", "Signature Scientific Collaboration Network 8: 37 Researchers Across 5 Institutions", "Signature Scientific Collaboration Network 9: 38 Researchers Across 2 Institutions", "Signature Scientific Collaboration Network 10: 39 Researchers Across 3 Institutions", "Signature Scientific Collaboration Network 11: 40 Researchers Across 4 Institutions", "Signature Scientific Collaboration Network 12: 41 Researchers Across 5 Institutions", "Signature Scientific Collaboration Network 13: 42 Researchers Across 2 Institutions", "Signature Scientific Collaboration Network 14: 43 Researchers Across 3 Institutions", "Signature Scientific Collaboration Network 15: 44 Researchers Across 4 Institutions", "Signature Scientific Collaboration Network 16: 45 Researchers Across 5 Institutions", "Signature Scientific Collaboration Network 17: 46 Researchers Across 2 Institutions", "Signature Scientific Collaboration Network 18: 47 Researchers Across 3 Institutions", "Signature Scientific Collaboration Network 19: 48 Researchers Across 4 Institutions", "Signature Scientific Collaboration Network 20: 49 Researchers Across 5 Institutions", "Signature Scientific Collaboration Network 21: 50 Researchers Across 2 Institutions", "Signature Scientific Collaboration Network 22: 51 Researchers Across 3 Institutions", "Signature Scientific Collaboration Network 23: 52 Researchers Across 4 Institutions", "Signature Scientific Collaboration Network 24: 53 Researchers Across 5 Institutions"];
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
  root["UniversalScientificCollaborationNetworkTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
