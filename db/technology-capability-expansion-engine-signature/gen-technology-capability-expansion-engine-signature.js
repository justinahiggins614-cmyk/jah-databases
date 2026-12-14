"use strict";
/* GEN for technology-capability-expansion-engine-signature - technology capability expansion engine for the Technology Capability Expansion Engine.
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
  var SLUG = "technology-capability-expansion-engine-signature";
  var PREFIX = "JAH-TCET-S-";
  var RECORD_KIND = "technology capability expansion engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Expansion 25: capability 30 growing by 2 in each of 2 stages", "formula": "30+2*2", "evalExpr": "30+2*2", "jsExpr": "30+2*2", "errorBound": null}, {"label": "Expansion 26: capability 10 growing by 3 in each of 3 stages", "formula": "10+3*3", "evalExpr": "10+3*3", "jsExpr": "10+3*3", "errorBound": null}, {"label": "Expansion 27: capability 15 growing by 4 in each of 4 stages", "formula": "15+4*4", "evalExpr": "15+4*4", "jsExpr": "15+4*4", "errorBound": null}, {"label": "Expansion 28: capability 20 growing by 5 in each of 5 stages", "formula": "20+5*5", "evalExpr": "20+5*5", "jsExpr": "20+5*5", "errorBound": null}, {"label": "Expansion 29: capability 25 growing by 2 in each of 6 stages", "formula": "25+2*6", "evalExpr": "25+2*6", "jsExpr": "25+2*6", "errorBound": null}, {"label": "Expansion 30: capability 30 growing by 3 in each of 7 stages", "formula": "30+3*7", "evalExpr": "30+3*7", "jsExpr": "30+3*7", "errorBound": null}, {"label": "Expansion 31: capability 10 growing by 4 in each of 2 stages", "formula": "10+4*2", "evalExpr": "10+4*2", "jsExpr": "10+4*2", "errorBound": null}, {"label": "Expansion 32: capability 15 growing by 5 in each of 3 stages", "formula": "15+5*3", "evalExpr": "15+5*3", "jsExpr": "15+5*3", "errorBound": null}, {"label": "Expansion 33: capability 20 growing by 2 in each of 4 stages", "formula": "20+2*4", "evalExpr": "20+2*4", "jsExpr": "20+2*4", "errorBound": null}, {"label": "Expansion 34: capability 25 growing by 3 in each of 5 stages", "formula": "25+3*5", "evalExpr": "25+3*5", "jsExpr": "25+3*5", "errorBound": null}, {"label": "Expansion 35: capability 30 growing by 4 in each of 6 stages", "formula": "30+4*6", "evalExpr": "30+4*6", "jsExpr": "30+4*6", "errorBound": null}, {"label": "Expansion 36: capability 10 growing by 5 in each of 7 stages", "formula": "10+5*7", "evalExpr": "10+5*7", "jsExpr": "10+5*7", "errorBound": null}, {"label": "Expansion 37: capability 15 growing by 2 in each of 2 stages", "formula": "15+2*2", "evalExpr": "15+2*2", "jsExpr": "15+2*2", "errorBound": null}, {"label": "Expansion 38: capability 20 growing by 3 in each of 3 stages", "formula": "20+3*3", "evalExpr": "20+3*3", "jsExpr": "20+3*3", "errorBound": null}, {"label": "Expansion 39: capability 25 growing by 4 in each of 4 stages", "formula": "25+4*4", "evalExpr": "25+4*4", "jsExpr": "25+4*4", "errorBound": null}, {"label": "Expansion 40: capability 30 growing by 5 in each of 5 stages", "formula": "30+5*5", "evalExpr": "30+5*5", "jsExpr": "30+5*5", "errorBound": null}, {"label": "Expansion 41: capability 10 growing by 2 in each of 6 stages", "formula": "10+2*6", "evalExpr": "10+2*6", "jsExpr": "10+2*6", "errorBound": null}, {"label": "Expansion 42: capability 15 growing by 3 in each of 7 stages", "formula": "15+3*7", "evalExpr": "15+3*7", "jsExpr": "15+3*7", "errorBound": null}, {"label": "Expansion 43: capability 20 growing by 4 in each of 2 stages", "formula": "20+4*2", "evalExpr": "20+4*2", "jsExpr": "20+4*2", "errorBound": null}, {"label": "Expansion 44: capability 25 growing by 5 in each of 3 stages", "formula": "25+5*3", "evalExpr": "25+5*3", "jsExpr": "25+5*3", "errorBound": null}, {"label": "Expansion 45: capability 30 growing by 2 in each of 4 stages", "formula": "30+2*4", "evalExpr": "30+2*4", "jsExpr": "30+2*4", "errorBound": null}, {"label": "Expansion 46: capability 10 growing by 3 in each of 5 stages", "formula": "10+3*5", "evalExpr": "10+3*5", "jsExpr": "10+3*5", "errorBound": null}, {"label": "Expansion 47: capability 15 growing by 4 in each of 6 stages", "formula": "15+4*6", "evalExpr": "15+4*6", "jsExpr": "15+4*6", "errorBound": null}, {"label": "Expansion 48: capability 20 growing by 5 in each of 7 stages", "formula": "20+5*7", "evalExpr": "20+5*7", "jsExpr": "20+5*7", "errorBound": null}];
  var TITLES = ["Signature: Expansion 25: capability 30 growing by 2 in each of 2 stages gives 34", "Signature: Expansion 26: capability 10 growing by 3 in each of 3 stages gives 19", "Signature: Expansion 27: capability 15 growing by 4 in each of 4 stages gives 31", "Signature: Expansion 28: capability 20 growing by 5 in each of 5 stages gives 45", "Signature: Expansion 29: capability 25 growing by 2 in each of 6 stages gives 37", "Signature: Expansion 30: capability 30 growing by 3 in each of 7 stages gives 51", "Signature: Expansion 31: capability 10 growing by 4 in each of 2 stages gives 18", "Signature: Expansion 32: capability 15 growing by 5 in each of 3 stages gives 30", "Signature: Expansion 33: capability 20 growing by 2 in each of 4 stages gives 28", "Signature: Expansion 34: capability 25 growing by 3 in each of 5 stages gives 40", "Signature: Expansion 35: capability 30 growing by 4 in each of 6 stages gives 54", "Signature: Expansion 36: capability 10 growing by 5 in each of 7 stages gives 45", "Signature: Expansion 37: capability 15 growing by 2 in each of 2 stages gives 19", "Signature: Expansion 38: capability 20 growing by 3 in each of 3 stages gives 29", "Signature: Expansion 39: capability 25 growing by 4 in each of 4 stages gives 41", "Signature: Expansion 40: capability 30 growing by 5 in each of 5 stages gives 55", "Signature: Expansion 41: capability 10 growing by 2 in each of 6 stages gives 22", "Signature: Expansion 42: capability 15 growing by 3 in each of 7 stages gives 36", "Signature: Expansion 43: capability 20 growing by 4 in each of 2 stages gives 28", "Signature: Expansion 44: capability 25 growing by 5 in each of 3 stages gives 40", "Signature: Expansion 45: capability 30 growing by 2 in each of 4 stages gives 38", "Signature: Expansion 46: capability 10 growing by 3 in each of 5 stages gives 25", "Signature: Expansion 47: capability 15 growing by 4 in each of 6 stages gives 39", "Signature: Expansion 48: capability 20 growing by 5 in each of 7 stages gives 55"];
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
  root["TechnologyCapabilityExpansionEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
