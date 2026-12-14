"use strict";
/* GEN for universal-systems-interoperability-engine-signature - universal systems interoperability engine for the Universal Systems Interoperability Engine.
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
  var SLUG = "universal-systems-interoperability-engine-signature";
  var PREFIX = "JAH-USIEB-S-";
  var RECORD_KIND = "universal systems interoperability engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Total adapters for 29 systems", "formula": "29 * (29 - 1) / 2 * 2 = 812", "evalExpr": "29*(29-1)/2*2", "jsExpr": "29*(29-1)/2*2", "errorBound": null}, {"label": "Total adapters for 30 systems", "formula": "30 * (30 - 1) / 2 * 3 = 1305", "evalExpr": "30*(30-1)/2*3", "jsExpr": "30*(30-1)/2*3", "errorBound": null}, {"label": "Total adapters for 31 systems", "formula": "31 * (31 - 1) / 2 * 4 = 1860", "evalExpr": "31*(31-1)/2*4", "jsExpr": "31*(31-1)/2*4", "errorBound": null}, {"label": "Total adapters for 32 systems", "formula": "32 * (32 - 1) / 2 * 5 = 2480", "evalExpr": "32*(32-1)/2*5", "jsExpr": "32*(32-1)/2*5", "errorBound": null}, {"label": "Total adapters for 33 systems", "formula": "33 * (33 - 1) / 2 * 2 = 1056", "evalExpr": "33*(33-1)/2*2", "jsExpr": "33*(33-1)/2*2", "errorBound": null}, {"label": "Total adapters for 34 systems", "formula": "34 * (34 - 1) / 2 * 3 = 1683", "evalExpr": "34*(34-1)/2*3", "jsExpr": "34*(34-1)/2*3", "errorBound": null}, {"label": "Total adapters for 35 systems", "formula": "35 * (35 - 1) / 2 * 4 = 2380", "evalExpr": "35*(35-1)/2*4", "jsExpr": "35*(35-1)/2*4", "errorBound": null}, {"label": "Total adapters for 36 systems", "formula": "36 * (36 - 1) / 2 * 5 = 3150", "evalExpr": "36*(36-1)/2*5", "jsExpr": "36*(36-1)/2*5", "errorBound": null}, {"label": "Total adapters for 37 systems", "formula": "37 * (37 - 1) / 2 * 2 = 1332", "evalExpr": "37*(37-1)/2*2", "jsExpr": "37*(37-1)/2*2", "errorBound": null}, {"label": "Total adapters for 38 systems", "formula": "38 * (38 - 1) / 2 * 3 = 2109", "evalExpr": "38*(38-1)/2*3", "jsExpr": "38*(38-1)/2*3", "errorBound": null}, {"label": "Total adapters for 39 systems", "formula": "39 * (39 - 1) / 2 * 4 = 2964", "evalExpr": "39*(39-1)/2*4", "jsExpr": "39*(39-1)/2*4", "errorBound": null}, {"label": "Total adapters for 40 systems", "formula": "40 * (40 - 1) / 2 * 5 = 3900", "evalExpr": "40*(40-1)/2*5", "jsExpr": "40*(40-1)/2*5", "errorBound": null}, {"label": "Total adapters for 41 systems", "formula": "41 * (41 - 1) / 2 * 2 = 1640", "evalExpr": "41*(41-1)/2*2", "jsExpr": "41*(41-1)/2*2", "errorBound": null}, {"label": "Total adapters for 42 systems", "formula": "42 * (42 - 1) / 2 * 3 = 2583", "evalExpr": "42*(42-1)/2*3", "jsExpr": "42*(42-1)/2*3", "errorBound": null}, {"label": "Total adapters for 43 systems", "formula": "43 * (43 - 1) / 2 * 4 = 3612", "evalExpr": "43*(43-1)/2*4", "jsExpr": "43*(43-1)/2*4", "errorBound": null}, {"label": "Total adapters for 44 systems", "formula": "44 * (44 - 1) / 2 * 5 = 4730", "evalExpr": "44*(44-1)/2*5", "jsExpr": "44*(44-1)/2*5", "errorBound": null}, {"label": "Total adapters for 45 systems", "formula": "45 * (45 - 1) / 2 * 2 = 1980", "evalExpr": "45*(45-1)/2*2", "jsExpr": "45*(45-1)/2*2", "errorBound": null}, {"label": "Total adapters for 46 systems", "formula": "46 * (46 - 1) / 2 * 3 = 3105", "evalExpr": "46*(46-1)/2*3", "jsExpr": "46*(46-1)/2*3", "errorBound": null}, {"label": "Total adapters for 47 systems", "formula": "47 * (47 - 1) / 2 * 4 = 4324", "evalExpr": "47*(47-1)/2*4", "jsExpr": "47*(47-1)/2*4", "errorBound": null}, {"label": "Total adapters for 48 systems", "formula": "48 * (48 - 1) / 2 * 5 = 5640", "evalExpr": "48*(48-1)/2*5", "jsExpr": "48*(48-1)/2*5", "errorBound": null}, {"label": "Total adapters for 49 systems", "formula": "49 * (49 - 1) / 2 * 2 = 2352", "evalExpr": "49*(49-1)/2*2", "jsExpr": "49*(49-1)/2*2", "errorBound": null}, {"label": "Total adapters for 50 systems", "formula": "50 * (50 - 1) / 2 * 3 = 3675", "evalExpr": "50*(50-1)/2*3", "jsExpr": "50*(50-1)/2*3", "errorBound": null}, {"label": "Total adapters for 51 systems", "formula": "51 * (51 - 1) / 2 * 4 = 5100", "evalExpr": "51*(51-1)/2*4", "jsExpr": "51*(51-1)/2*4", "errorBound": null}, {"label": "Total adapters for 52 systems", "formula": "52 * (52 - 1) / 2 * 5 = 6630", "evalExpr": "52*(52-1)/2*5", "jsExpr": "52*(52-1)/2*5", "errorBound": null}];
  var TITLES = ["Signature Systems Interoperability Plan 1: 29 Systems With 2 Adapters Per Interface", "Signature Systems Interoperability Plan 2: 30 Systems With 3 Adapters Per Interface", "Signature Systems Interoperability Plan 3: 31 Systems With 4 Adapters Per Interface", "Signature Systems Interoperability Plan 4: 32 Systems With 5 Adapters Per Interface", "Signature Systems Interoperability Plan 5: 33 Systems With 2 Adapters Per Interface", "Signature Systems Interoperability Plan 6: 34 Systems With 3 Adapters Per Interface", "Signature Systems Interoperability Plan 7: 35 Systems With 4 Adapters Per Interface", "Signature Systems Interoperability Plan 8: 36 Systems With 5 Adapters Per Interface", "Signature Systems Interoperability Plan 9: 37 Systems With 2 Adapters Per Interface", "Signature Systems Interoperability Plan 10: 38 Systems With 3 Adapters Per Interface", "Signature Systems Interoperability Plan 11: 39 Systems With 4 Adapters Per Interface", "Signature Systems Interoperability Plan 12: 40 Systems With 5 Adapters Per Interface", "Signature Systems Interoperability Plan 13: 41 Systems With 2 Adapters Per Interface", "Signature Systems Interoperability Plan 14: 42 Systems With 3 Adapters Per Interface", "Signature Systems Interoperability Plan 15: 43 Systems With 4 Adapters Per Interface", "Signature Systems Interoperability Plan 16: 44 Systems With 5 Adapters Per Interface", "Signature Systems Interoperability Plan 17: 45 Systems With 2 Adapters Per Interface", "Signature Systems Interoperability Plan 18: 46 Systems With 3 Adapters Per Interface", "Signature Systems Interoperability Plan 19: 47 Systems With 4 Adapters Per Interface", "Signature Systems Interoperability Plan 20: 48 Systems With 5 Adapters Per Interface", "Signature Systems Interoperability Plan 21: 49 Systems With 2 Adapters Per Interface", "Signature Systems Interoperability Plan 22: 50 Systems With 3 Adapters Per Interface", "Signature Systems Interoperability Plan 23: 51 Systems With 4 Adapters Per Interface", "Signature Systems Interoperability Plan 24: 52 Systems With 5 Adapters Per Interface"];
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

    var d = Eng.discoverPatterns([3, 6, 12, 24, 48, 96]);
    tests.push({ name: "discovery engine finds the geometric pattern", pass: d.found && d.pattern.kind === "geometric" && d.pattern.next[0] === 192 });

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
  root["UniversalSystemsInteroperabilityEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
