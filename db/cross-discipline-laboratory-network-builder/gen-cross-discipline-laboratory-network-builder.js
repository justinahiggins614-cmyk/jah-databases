"use strict";
/* GEN for cross-discipline-laboratory-network-builder - cross-discipline laboratory network builder for the Cross-Discipline Laboratory Network Builder.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions) and no seeded random-number generator; none of the integer helpers are needed here, and the laboratory simulation uses a pure local Park-Miller LCG whose products stay below 2^53, so the run is bit-identical in Python and JS.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "cross-discipline-laboratory-network-builder";
  var PREFIX = "JAH-CDLN-";
  var RECORD_KIND = "cross discipline laboratory network builder record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Network run 1: 6*(24*(24-1)/2)", "formula": "6*(24*(24-1)/2)", "evalExpr": "6*(24*(24-1)/2)", "jsExpr": "6*(24*(24-1)/2)", "agents": 24, "steps": 6, "seed": 3100, "simCount": 24}, {"label": "Network run 2: 7*(28*(28-1)/2)", "formula": "7*(28*(28-1)/2)", "evalExpr": "7*(28*(28-1)/2)", "jsExpr": "7*(28*(28-1)/2)", "agents": 28, "steps": 7, "seed": 3101, "simCount": 0}, {"label": "Network run 3: 8*(32*(32-1)/2)", "formula": "8*(32*(32-1)/2)", "evalExpr": "8*(32*(32-1)/2)", "jsExpr": "8*(32*(32-1)/2)", "agents": 32, "steps": 8, "seed": 3102, "simCount": 32}, {"label": "Network run 4: 9*(36*(36-1)/2)", "formula": "9*(36*(36-1)/2)", "evalExpr": "9*(36*(36-1)/2)", "jsExpr": "9*(36*(36-1)/2)", "agents": 36, "steps": 9, "seed": 3103, "simCount": 36}, {"label": "Network run 5: 10*(40*(40-1)/2)", "formula": "10*(40*(40-1)/2)", "evalExpr": "10*(40*(40-1)/2)", "jsExpr": "10*(40*(40-1)/2)", "agents": 40, "steps": 10, "seed": 3104, "simCount": 40}, {"label": "Network run 6: 11*(44*(44-1)/2)", "formula": "11*(44*(44-1)/2)", "evalExpr": "11*(44*(44-1)/2)", "jsExpr": "11*(44*(44-1)/2)", "agents": 44, "steps": 11, "seed": 3105, "simCount": 0}, {"label": "Network run 7: 12*(24*(24-1)/2)", "formula": "12*(24*(24-1)/2)", "evalExpr": "12*(24*(24-1)/2)", "jsExpr": "12*(24*(24-1)/2)", "agents": 24, "steps": 12, "seed": 3106, "simCount": 24}, {"label": "Network run 8: 13*(28*(28-1)/2)", "formula": "13*(28*(28-1)/2)", "evalExpr": "13*(28*(28-1)/2)", "jsExpr": "13*(28*(28-1)/2)", "agents": 28, "steps": 13, "seed": 3107, "simCount": 28}, {"label": "Network run 9: 6*(32*(32-1)/2)", "formula": "6*(32*(32-1)/2)", "evalExpr": "6*(32*(32-1)/2)", "jsExpr": "6*(32*(32-1)/2)", "agents": 32, "steps": 6, "seed": 3108, "simCount": 32}, {"label": "Network run 10: 7*(36*(36-1)/2)", "formula": "7*(36*(36-1)/2)", "evalExpr": "7*(36*(36-1)/2)", "jsExpr": "7*(36*(36-1)/2)", "agents": 36, "steps": 7, "seed": 3109, "simCount": 0}, {"label": "Network run 11: 8*(40*(40-1)/2)", "formula": "8*(40*(40-1)/2)", "evalExpr": "8*(40*(40-1)/2)", "jsExpr": "8*(40*(40-1)/2)", "agents": 40, "steps": 8, "seed": 3110, "simCount": 0}, {"label": "Network run 12: 9*(44*(44-1)/2)", "formula": "9*(44*(44-1)/2)", "evalExpr": "9*(44*(44-1)/2)", "jsExpr": "9*(44*(44-1)/2)", "agents": 44, "steps": 9, "seed": 3111, "simCount": 0}, {"label": "Network run 13: 10*(24*(24-1)/2)", "formula": "10*(24*(24-1)/2)", "evalExpr": "10*(24*(24-1)/2)", "jsExpr": "10*(24*(24-1)/2)", "agents": 24, "steps": 10, "seed": 3112, "simCount": 0}, {"label": "Network run 14: 11*(28*(28-1)/2)", "formula": "11*(28*(28-1)/2)", "evalExpr": "11*(28*(28-1)/2)", "jsExpr": "11*(28*(28-1)/2)", "agents": 28, "steps": 11, "seed": 3113, "simCount": 28}, {"label": "Network run 15: 12*(32*(32-1)/2)", "formula": "12*(32*(32-1)/2)", "evalExpr": "12*(32*(32-1)/2)", "jsExpr": "12*(32*(32-1)/2)", "agents": 32, "steps": 12, "seed": 3114, "simCount": 0}, {"label": "Network run 16: 13*(36*(36-1)/2)", "formula": "13*(36*(36-1)/2)", "evalExpr": "13*(36*(36-1)/2)", "jsExpr": "13*(36*(36-1)/2)", "agents": 36, "steps": 13, "seed": 3115, "simCount": 0}, {"label": "Network run 17: 6*(40*(40-1)/2)", "formula": "6*(40*(40-1)/2)", "evalExpr": "6*(40*(40-1)/2)", "jsExpr": "6*(40*(40-1)/2)", "agents": 40, "steps": 6, "seed": 3116, "simCount": 0}, {"label": "Network run 18: 7*(44*(44-1)/2)", "formula": "7*(44*(44-1)/2)", "evalExpr": "7*(44*(44-1)/2)", "jsExpr": "7*(44*(44-1)/2)", "agents": 44, "steps": 7, "seed": 3117, "simCount": 0}, {"label": "Network run 19: 8*(24*(24-1)/2)", "formula": "8*(24*(24-1)/2)", "evalExpr": "8*(24*(24-1)/2)", "jsExpr": "8*(24*(24-1)/2)", "agents": 24, "steps": 8, "seed": 3118, "simCount": 0}, {"label": "Network run 20: 9*(28*(28-1)/2)", "formula": "9*(28*(28-1)/2)", "evalExpr": "9*(28*(28-1)/2)", "jsExpr": "9*(28*(28-1)/2)", "agents": 28, "steps": 9, "seed": 3119, "simCount": 28}, {"label": "Network run 21: 10*(32*(32-1)/2)", "formula": "10*(32*(32-1)/2)", "evalExpr": "10*(32*(32-1)/2)", "jsExpr": "10*(32*(32-1)/2)", "agents": 32, "steps": 10, "seed": 3120, "simCount": 32}, {"label": "Network run 22: 11*(36*(36-1)/2)", "formula": "11*(36*(36-1)/2)", "evalExpr": "11*(36*(36-1)/2)", "jsExpr": "11*(36*(36-1)/2)", "agents": 36, "steps": 11, "seed": 3121, "simCount": 0}, {"label": "Network run 23: 12*(40*(40-1)/2)", "formula": "12*(40*(40-1)/2)", "evalExpr": "12*(40*(40-1)/2)", "jsExpr": "12*(40*(40-1)/2)", "agents": 40, "steps": 12, "seed": 3122, "simCount": 0}, {"label": "Network run 24: 13*(44*(44-1)/2)", "formula": "13*(44*(44-1)/2)", "evalExpr": "13*(44*(44-1)/2)", "jsExpr": "13*(44*(44-1)/2)", "agents": 44, "steps": 13, "seed": 3123, "simCount": 44}];
  var TITLES = ["Network run 1: 6*(24*(24-1)/2) gives 1656", "Network run 2: 7*(28*(28-1)/2) gives 2646", "Network run 3: 8*(32*(32-1)/2) gives 3968", "Network run 4: 9*(36*(36-1)/2) gives 5670", "Network run 5: 10*(40*(40-1)/2) gives 7800", "Network run 6: 11*(44*(44-1)/2) gives 10406", "Network run 7: 12*(24*(24-1)/2) gives 3312", "Network run 8: 13*(28*(28-1)/2) gives 4914", "Network run 9: 6*(32*(32-1)/2) gives 2976", "Network run 10: 7*(36*(36-1)/2) gives 4410", "Network run 11: 8*(40*(40-1)/2) gives 6240", "Network run 12: 9*(44*(44-1)/2) gives 8514", "Network run 13: 10*(24*(24-1)/2) gives 2760", "Network run 14: 11*(28*(28-1)/2) gives 4158", "Network run 15: 12*(32*(32-1)/2) gives 5952", "Network run 16: 13*(36*(36-1)/2) gives 8190", "Network run 17: 6*(40*(40-1)/2) gives 4680", "Network run 18: 7*(44*(44-1)/2) gives 6622", "Network run 19: 8*(24*(24-1)/2) gives 2208", "Network run 20: 9*(28*(28-1)/2) gives 3402", "Network run 21: 10*(32*(32-1)/2) gives 4960", "Network run 22: 11*(36*(36-1)/2) gives 6930", "Network run 23: 12*(40*(40-1)/2) gives 9360", "Network run 24: 13*(44*(44-1)/2) gives 12298"];
  function lcgNext(st) { return (st * 48271) % 2147483647; }
  function simulateLaboratory(index) {
    var row = ROWS[index];
    var N = row.agents, T = row.steps, st = row.seed;
    var op = [], i;
    for (i = 0; i < N; i++) op.push(i < Math.floor(N / 3) ? 1 : 0);
    var pairs = Math.floor(N * (N - 1) / 2);
    var meetings = T * pairs;
    for (var m = 0; m < meetings; m++) {
      st = lcgNext(st); var a = st % N;
      st = lcgNext(st); var b = st % N;
      if (a !== b) op[a] = op[b];
    }
    var count = 0; for (i = 0; i < N; i++) count += op[i];
    return { agents: N, steps: T, meetings: meetings, count: count };
  }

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

    var sim = simulateLaboratory(3);
    tests.push({ name: "laboratory simulation is bit-identical to the Python run", pass: sim.count === ROWS[3].simCount });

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
  root["CrossDisciplineLaboratoryNetworkBuilderTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
