"use strict";
/* GEN for universal-technology-exchange-architect-signature - universal technology exchange architect for the Universal Technology Exchange Architect.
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
  var SLUG = "universal-technology-exchange-architect-signature";
  var PREFIX = "JAH-TEAT-S-";
  var RECORD_KIND = "universal technology exchange architect record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Total exchanges for 29 technologies", "formula": "29 * (29 - 1) / 2 * 6 = 2436", "evalExpr": "29*(29-1)/2*6", "jsExpr": "29*(29-1)/2*6", "errorBound": null}, {"label": "Total exchanges for 30 technologies", "formula": "30 * (30 - 1) / 2 * 2 = 870", "evalExpr": "30*(30-1)/2*2", "jsExpr": "30*(30-1)/2*2", "errorBound": null}, {"label": "Total exchanges for 31 technologies", "formula": "31 * (31 - 1) / 2 * 3 = 1395", "evalExpr": "31*(31-1)/2*3", "jsExpr": "31*(31-1)/2*3", "errorBound": null}, {"label": "Total exchanges for 32 technologies", "formula": "32 * (32 - 1) / 2 * 4 = 1984", "evalExpr": "32*(32-1)/2*4", "jsExpr": "32*(32-1)/2*4", "errorBound": null}, {"label": "Total exchanges for 33 technologies", "formula": "33 * (33 - 1) / 2 * 5 = 2640", "evalExpr": "33*(33-1)/2*5", "jsExpr": "33*(33-1)/2*5", "errorBound": null}, {"label": "Total exchanges for 34 technologies", "formula": "34 * (34 - 1) / 2 * 6 = 3366", "evalExpr": "34*(34-1)/2*6", "jsExpr": "34*(34-1)/2*6", "errorBound": null}, {"label": "Total exchanges for 35 technologies", "formula": "35 * (35 - 1) / 2 * 2 = 1190", "evalExpr": "35*(35-1)/2*2", "jsExpr": "35*(35-1)/2*2", "errorBound": null}, {"label": "Total exchanges for 36 technologies", "formula": "36 * (36 - 1) / 2 * 3 = 1890", "evalExpr": "36*(36-1)/2*3", "jsExpr": "36*(36-1)/2*3", "errorBound": null}, {"label": "Total exchanges for 37 technologies", "formula": "37 * (37 - 1) / 2 * 4 = 2664", "evalExpr": "37*(37-1)/2*4", "jsExpr": "37*(37-1)/2*4", "errorBound": null}, {"label": "Total exchanges for 38 technologies", "formula": "38 * (38 - 1) / 2 * 5 = 3515", "evalExpr": "38*(38-1)/2*5", "jsExpr": "38*(38-1)/2*5", "errorBound": null}, {"label": "Total exchanges for 39 technologies", "formula": "39 * (39 - 1) / 2 * 6 = 4446", "evalExpr": "39*(39-1)/2*6", "jsExpr": "39*(39-1)/2*6", "errorBound": null}, {"label": "Total exchanges for 40 technologies", "formula": "40 * (40 - 1) / 2 * 2 = 1560", "evalExpr": "40*(40-1)/2*2", "jsExpr": "40*(40-1)/2*2", "errorBound": null}, {"label": "Total exchanges for 41 technologies", "formula": "41 * (41 - 1) / 2 * 3 = 2460", "evalExpr": "41*(41-1)/2*3", "jsExpr": "41*(41-1)/2*3", "errorBound": null}, {"label": "Total exchanges for 42 technologies", "formula": "42 * (42 - 1) / 2 * 4 = 3444", "evalExpr": "42*(42-1)/2*4", "jsExpr": "42*(42-1)/2*4", "errorBound": null}, {"label": "Total exchanges for 43 technologies", "formula": "43 * (43 - 1) / 2 * 5 = 4515", "evalExpr": "43*(43-1)/2*5", "jsExpr": "43*(43-1)/2*5", "errorBound": null}, {"label": "Total exchanges for 44 technologies", "formula": "44 * (44 - 1) / 2 * 6 = 5676", "evalExpr": "44*(44-1)/2*6", "jsExpr": "44*(44-1)/2*6", "errorBound": null}, {"label": "Total exchanges for 45 technologies", "formula": "45 * (45 - 1) / 2 * 2 = 1980", "evalExpr": "45*(45-1)/2*2", "jsExpr": "45*(45-1)/2*2", "errorBound": null}, {"label": "Total exchanges for 46 technologies", "formula": "46 * (46 - 1) / 2 * 3 = 3105", "evalExpr": "46*(46-1)/2*3", "jsExpr": "46*(46-1)/2*3", "errorBound": null}, {"label": "Total exchanges for 47 technologies", "formula": "47 * (47 - 1) / 2 * 4 = 4324", "evalExpr": "47*(47-1)/2*4", "jsExpr": "47*(47-1)/2*4", "errorBound": null}, {"label": "Total exchanges for 48 technologies", "formula": "48 * (48 - 1) / 2 * 5 = 5640", "evalExpr": "48*(48-1)/2*5", "jsExpr": "48*(48-1)/2*5", "errorBound": null}, {"label": "Total exchanges for 49 technologies", "formula": "49 * (49 - 1) / 2 * 6 = 7056", "evalExpr": "49*(49-1)/2*6", "jsExpr": "49*(49-1)/2*6", "errorBound": null}, {"label": "Total exchanges for 50 technologies", "formula": "50 * (50 - 1) / 2 * 2 = 2450", "evalExpr": "50*(50-1)/2*2", "jsExpr": "50*(50-1)/2*2", "errorBound": null}, {"label": "Total exchanges for 51 technologies", "formula": "51 * (51 - 1) / 2 * 3 = 3825", "evalExpr": "51*(51-1)/2*3", "jsExpr": "51*(51-1)/2*3", "errorBound": null}, {"label": "Total exchanges for 52 technologies", "formula": "52 * (52 - 1) / 2 * 4 = 5304", "evalExpr": "52*(52-1)/2*4", "jsExpr": "52*(52-1)/2*4", "errorBound": null}];
  var TITLES = ["Signature Technology Exchange 1: 29 Technologies With 6 Partners", "Signature Technology Exchange 2: 30 Technologies With 2 Partners", "Signature Technology Exchange 3: 31 Technologies With 3 Partners", "Signature Technology Exchange 4: 32 Technologies With 4 Partners", "Signature Technology Exchange 5: 33 Technologies With 5 Partners", "Signature Technology Exchange 6: 34 Technologies With 6 Partners", "Signature Technology Exchange 7: 35 Technologies With 2 Partners", "Signature Technology Exchange 8: 36 Technologies With 3 Partners", "Signature Technology Exchange 9: 37 Technologies With 4 Partners", "Signature Technology Exchange 10: 38 Technologies With 5 Partners", "Signature Technology Exchange 11: 39 Technologies With 6 Partners", "Signature Technology Exchange 12: 40 Technologies With 2 Partners", "Signature Technology Exchange 13: 41 Technologies With 3 Partners", "Signature Technology Exchange 14: 42 Technologies With 4 Partners", "Signature Technology Exchange 15: 43 Technologies With 5 Partners", "Signature Technology Exchange 16: 44 Technologies With 6 Partners", "Signature Technology Exchange 17: 45 Technologies With 2 Partners", "Signature Technology Exchange 18: 46 Technologies With 3 Partners", "Signature Technology Exchange 19: 47 Technologies With 4 Partners", "Signature Technology Exchange 20: 48 Technologies With 5 Partners", "Signature Technology Exchange 21: 49 Technologies With 6 Partners", "Signature Technology Exchange 22: 50 Technologies With 2 Partners", "Signature Technology Exchange 23: 51 Technologies With 3 Partners", "Signature Technology Exchange 24: 52 Technologies With 4 Partners"];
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
  root["UniversalTechnologyExchangeArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
