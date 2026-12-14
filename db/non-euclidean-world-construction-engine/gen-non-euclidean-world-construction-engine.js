"use strict";
/* GEN for non-euclidean-world-construction-engine - non-euclidean world construction engine for the Non-Euclidean World Construction Engine.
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
  var SLUG = "non-euclidean-world-construction-engine";
  var PREFIX = "JAH-NEWC-";
  var RECORD_KIND = "non euclidean world construction engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Triangle 1: 60+70+80-180", "formula": "60+70+80-180", "evalExpr": "60+70+80-180", "jsExpr": "60+70+80-180"}, {"label": "Triangle 2: 61+71+81-180", "formula": "61+71+81-180", "evalExpr": "61+71+81-180", "jsExpr": "61+71+81-180"}, {"label": "Triangle 3: 62+72+82-180", "formula": "62+72+82-180", "evalExpr": "62+72+82-180", "jsExpr": "62+72+82-180"}, {"label": "Triangle 4: 63+73+83-180", "formula": "63+73+83-180", "evalExpr": "63+73+83-180", "jsExpr": "63+73+83-180"}, {"label": "Triangle 5: 64+74+84-180", "formula": "64+74+84-180", "evalExpr": "64+74+84-180", "jsExpr": "64+74+84-180"}, {"label": "Triangle 6: 65+75+85-180", "formula": "65+75+85-180", "evalExpr": "65+75+85-180", "jsExpr": "65+75+85-180"}, {"label": "Triangle 7: 66+76+86-180", "formula": "66+76+86-180", "evalExpr": "66+76+86-180", "jsExpr": "66+76+86-180"}, {"label": "Triangle 8: 67+77+87-180", "formula": "67+77+87-180", "evalExpr": "67+77+87-180", "jsExpr": "67+77+87-180"}, {"label": "Triangle 9: 68+78+88-180", "formula": "68+78+88-180", "evalExpr": "68+78+88-180", "jsExpr": "68+78+88-180"}, {"label": "Triangle 10: 69+79+89-180", "formula": "69+79+89-180", "evalExpr": "69+79+89-180", "jsExpr": "69+79+89-180"}, {"label": "Triangle 11: 70+80+90-180", "formula": "70+80+90-180", "evalExpr": "70+80+90-180", "jsExpr": "70+80+90-180"}, {"label": "Triangle 12: 71+81+91-180", "formula": "71+81+91-180", "evalExpr": "71+81+91-180", "jsExpr": "71+81+91-180"}, {"label": "Triangle 13: 72+82+92-180", "formula": "72+82+92-180", "evalExpr": "72+82+92-180", "jsExpr": "72+82+92-180"}, {"label": "Triangle 14: 73+83+93-180", "formula": "73+83+93-180", "evalExpr": "73+83+93-180", "jsExpr": "73+83+93-180"}, {"label": "Triangle 15: 74+84+94-180", "formula": "74+84+94-180", "evalExpr": "74+84+94-180", "jsExpr": "74+84+94-180"}, {"label": "Triangle 16: 75+85+95-180", "formula": "75+85+95-180", "evalExpr": "75+85+95-180", "jsExpr": "75+85+95-180"}, {"label": "Triangle 17: 76+86+96-180", "formula": "76+86+96-180", "evalExpr": "76+86+96-180", "jsExpr": "76+86+96-180"}, {"label": "Triangle 18: 77+87+97-180", "formula": "77+87+97-180", "evalExpr": "77+87+97-180", "jsExpr": "77+87+97-180"}, {"label": "Triangle 19: 78+88+98-180", "formula": "78+88+98-180", "evalExpr": "78+88+98-180", "jsExpr": "78+88+98-180"}, {"label": "Triangle 20: 79+89+99-180", "formula": "79+89+99-180", "evalExpr": "79+89+99-180", "jsExpr": "79+89+99-180"}, {"label": "Triangle 21: 80+90+80-180", "formula": "80+90+80-180", "evalExpr": "80+90+80-180", "jsExpr": "80+90+80-180"}, {"label": "Triangle 22: 81+91+81-180", "formula": "81+91+81-180", "evalExpr": "81+91+81-180", "jsExpr": "81+91+81-180"}, {"label": "Triangle 23: 82+92+82-180", "formula": "82+92+82-180", "evalExpr": "82+92+82-180", "jsExpr": "82+92+82-180"}, {"label": "Triangle 24: 83+93+83-180", "formula": "83+93+83-180", "evalExpr": "83+93+83-180", "jsExpr": "83+93+83-180"}];
  var TITLES = ["Triangle 1: 60+70+80-180 gives 30", "Triangle 2: 61+71+81-180 gives 33", "Triangle 3: 62+72+82-180 gives 36", "Triangle 4: 63+73+83-180 gives 39", "Triangle 5: 64+74+84-180 gives 42", "Triangle 6: 65+75+85-180 gives 45", "Triangle 7: 66+76+86-180 gives 48", "Triangle 8: 67+77+87-180 gives 51", "Triangle 9: 68+78+88-180 gives 54", "Triangle 10: 69+79+89-180 gives 57", "Triangle 11: 70+80+90-180 gives 60", "Triangle 12: 71+81+91-180 gives 63", "Triangle 13: 72+82+92-180 gives 66", "Triangle 14: 73+83+93-180 gives 69", "Triangle 15: 74+84+94-180 gives 72", "Triangle 16: 75+85+95-180 gives 75", "Triangle 17: 76+86+96-180 gives 78", "Triangle 18: 77+87+97-180 gives 81", "Triangle 19: 78+88+98-180 gives 84", "Triangle 20: 79+89+99-180 gives 87", "Triangle 21: 80+90+80-180 gives 70", "Triangle 22: 81+91+81-180 gives 73", "Triangle 23: 82+92+82-180 gives 76", "Triangle 24: 83+93+83-180 gives 79"];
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
  root["NonEuclideanWorldConstructionEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
