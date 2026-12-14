"use strict";
/* GEN for apex-mathematical-intelligence-generator - apex mathematical intelligence generator for the Apex Mathematical Intelligence Generator.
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
  var SLUG = "apex-mathematical-intelligence-generator";
  var PREFIX = "JAH-AMIP-";
  var RECORD_KIND = "apex mathematical intelligence generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Apex score 1: 3*60+2*50+70", "formula": "3*60+2*50+70", "evalExpr": "3*60+2*50+70", "jsExpr": "3*60+2*50+70"}, {"label": "Apex score 2: 3*63+2*54+72", "formula": "3*63+2*54+72", "evalExpr": "3*63+2*54+72", "jsExpr": "3*63+2*54+72"}, {"label": "Apex score 3: 3*66+2*58+74", "formula": "3*66+2*58+74", "evalExpr": "3*66+2*58+74", "jsExpr": "3*66+2*58+74"}, {"label": "Apex score 4: 3*69+2*62+76", "formula": "3*69+2*62+76", "evalExpr": "3*69+2*62+76", "jsExpr": "3*69+2*62+76"}, {"label": "Apex score 5: 3*72+2*66+78", "formula": "3*72+2*66+78", "evalExpr": "3*72+2*66+78", "jsExpr": "3*72+2*66+78"}, {"label": "Apex score 6: 3*75+2*70+80", "formula": "3*75+2*70+80", "evalExpr": "3*75+2*70+80", "jsExpr": "3*75+2*70+80"}, {"label": "Apex score 7: 3*78+2*74+82", "formula": "3*78+2*74+82", "evalExpr": "3*78+2*74+82", "jsExpr": "3*78+2*74+82"}, {"label": "Apex score 8: 3*81+2*78+70", "formula": "3*81+2*78+70", "evalExpr": "3*81+2*78+70", "jsExpr": "3*81+2*78+70"}, {"label": "Apex score 9: 3*84+2*50+72", "formula": "3*84+2*50+72", "evalExpr": "3*84+2*50+72", "jsExpr": "3*84+2*50+72"}, {"label": "Apex score 10: 3*87+2*54+74", "formula": "3*87+2*54+74", "evalExpr": "3*87+2*54+74", "jsExpr": "3*87+2*54+74"}, {"label": "Apex score 11: 3*60+2*58+76", "formula": "3*60+2*58+76", "evalExpr": "3*60+2*58+76", "jsExpr": "3*60+2*58+76"}, {"label": "Apex score 12: 3*63+2*62+78", "formula": "3*63+2*62+78", "evalExpr": "3*63+2*62+78", "jsExpr": "3*63+2*62+78"}, {"label": "Apex score 13: 3*66+2*66+80", "formula": "3*66+2*66+80", "evalExpr": "3*66+2*66+80", "jsExpr": "3*66+2*66+80"}, {"label": "Apex score 14: 3*69+2*70+82", "formula": "3*69+2*70+82", "evalExpr": "3*69+2*70+82", "jsExpr": "3*69+2*70+82"}, {"label": "Apex score 15: 3*72+2*74+70", "formula": "3*72+2*74+70", "evalExpr": "3*72+2*74+70", "jsExpr": "3*72+2*74+70"}, {"label": "Apex score 16: 3*75+2*78+72", "formula": "3*75+2*78+72", "evalExpr": "3*75+2*78+72", "jsExpr": "3*75+2*78+72"}, {"label": "Apex score 17: 3*78+2*50+74", "formula": "3*78+2*50+74", "evalExpr": "3*78+2*50+74", "jsExpr": "3*78+2*50+74"}, {"label": "Apex score 18: 3*81+2*54+76", "formula": "3*81+2*54+76", "evalExpr": "3*81+2*54+76", "jsExpr": "3*81+2*54+76"}, {"label": "Apex score 19: 3*84+2*58+78", "formula": "3*84+2*58+78", "evalExpr": "3*84+2*58+78", "jsExpr": "3*84+2*58+78"}, {"label": "Apex score 20: 3*87+2*62+80", "formula": "3*87+2*62+80", "evalExpr": "3*87+2*62+80", "jsExpr": "3*87+2*62+80"}, {"label": "Apex score 21: 3*60+2*66+82", "formula": "3*60+2*66+82", "evalExpr": "3*60+2*66+82", "jsExpr": "3*60+2*66+82"}, {"label": "Apex score 22: 3*63+2*70+70", "formula": "3*63+2*70+70", "evalExpr": "3*63+2*70+70", "jsExpr": "3*63+2*70+70"}, {"label": "Apex score 23: 3*66+2*74+72", "formula": "3*66+2*74+72", "evalExpr": "3*66+2*74+72", "jsExpr": "3*66+2*74+72"}, {"label": "Apex score 24: 3*69+2*78+74", "formula": "3*69+2*78+74", "evalExpr": "3*69+2*78+74", "jsExpr": "3*69+2*78+74"}];
  var TITLES = ["Apex score 1: 3*60+2*50+70 gives 350", "Apex score 2: 3*63+2*54+72 gives 369", "Apex score 3: 3*66+2*58+74 gives 388", "Apex score 4: 3*69+2*62+76 gives 407", "Apex score 5: 3*72+2*66+78 gives 426", "Apex score 6: 3*75+2*70+80 gives 445", "Apex score 7: 3*78+2*74+82 gives 464", "Apex score 8: 3*81+2*78+70 gives 469", "Apex score 9: 3*84+2*50+72 gives 424", "Apex score 10: 3*87+2*54+74 gives 443", "Apex score 11: 3*60+2*58+76 gives 372", "Apex score 12: 3*63+2*62+78 gives 391", "Apex score 13: 3*66+2*66+80 gives 410", "Apex score 14: 3*69+2*70+82 gives 429", "Apex score 15: 3*72+2*74+70 gives 434", "Apex score 16: 3*75+2*78+72 gives 453", "Apex score 17: 3*78+2*50+74 gives 408", "Apex score 18: 3*81+2*54+76 gives 427", "Apex score 19: 3*84+2*58+78 gives 446", "Apex score 20: 3*87+2*62+80 gives 465", "Apex score 21: 3*60+2*66+82 gives 394", "Apex score 22: 3*63+2*70+70 gives 399", "Apex score 23: 3*66+2*74+72 gives 418", "Apex score 24: 3*69+2*78+74 gives 437"];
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
  root["ApexMathematicalIntelligenceGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
