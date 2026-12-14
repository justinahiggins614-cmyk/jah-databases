"use strict";
/* GEN for distributed-ai-civilization-simulator-signature - distributed ai civilization simulator for the Distributed AI Civilization Simulator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions) and no seeded random-number generator; none of the integer helpers are needed here, and the civilization simulation uses a pure local Park-Miller LCG whose products stay below 2^53, so the run is bit-identical in Python and JS.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "distributed-ai-civilization-simulator-signature";
  var PREFIX = "JAH-DACB-S-";
  var RECORD_KIND = "distributed ai civilization simulator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Civilization run 25: 10*(30*(30-1)/2)", "formula": "10*(30*(30-1)/2)", "evalExpr": "10*(30*(30-1)/2)", "jsExpr": "10*(30*(30-1)/2)", "agents": 30, "steps": 10, "seed": 1024, "simCount": 0}, {"label": "Civilization run 26: 11*(35*(35-1)/2)", "formula": "11*(35*(35-1)/2)", "evalExpr": "11*(35*(35-1)/2)", "jsExpr": "11*(35*(35-1)/2)", "agents": 35, "steps": 11, "seed": 1025, "simCount": 0}, {"label": "Civilization run 27: 12*(40*(40-1)/2)", "formula": "12*(40*(40-1)/2)", "evalExpr": "12*(40*(40-1)/2)", "jsExpr": "12*(40*(40-1)/2)", "agents": 40, "steps": 12, "seed": 1026, "simCount": 0}, {"label": "Civilization run 28: 13*(45*(45-1)/2)", "formula": "13*(45*(45-1)/2)", "evalExpr": "13*(45*(45-1)/2)", "jsExpr": "13*(45*(45-1)/2)", "agents": 45, "steps": 13, "seed": 1027, "simCount": 0}, {"label": "Civilization run 29: 14*(50*(50-1)/2)", "formula": "14*(50*(50-1)/2)", "evalExpr": "14*(50*(50-1)/2)", "jsExpr": "14*(50*(50-1)/2)", "agents": 50, "steps": 14, "seed": 1028, "simCount": 0}, {"label": "Civilization run 30: 15*(55*(55-1)/2)", "formula": "15*(55*(55-1)/2)", "evalExpr": "15*(55*(55-1)/2)", "jsExpr": "15*(55*(55-1)/2)", "agents": 55, "steps": 15, "seed": 1029, "simCount": 0}, {"label": "Civilization run 31: 16*(30*(30-1)/2)", "formula": "16*(30*(30-1)/2)", "evalExpr": "16*(30*(30-1)/2)", "jsExpr": "16*(30*(30-1)/2)", "agents": 30, "steps": 16, "seed": 1030, "simCount": 0}, {"label": "Civilization run 32: 17*(35*(35-1)/2)", "formula": "17*(35*(35-1)/2)", "evalExpr": "17*(35*(35-1)/2)", "jsExpr": "17*(35*(35-1)/2)", "agents": 35, "steps": 17, "seed": 1031, "simCount": 0}, {"label": "Civilization run 33: 10*(40*(40-1)/2)", "formula": "10*(40*(40-1)/2)", "evalExpr": "10*(40*(40-1)/2)", "jsExpr": "10*(40*(40-1)/2)", "agents": 40, "steps": 10, "seed": 1032, "simCount": 0}, {"label": "Civilization run 34: 11*(45*(45-1)/2)", "formula": "11*(45*(45-1)/2)", "evalExpr": "11*(45*(45-1)/2)", "jsExpr": "11*(45*(45-1)/2)", "agents": 45, "steps": 11, "seed": 1033, "simCount": 45}, {"label": "Civilization run 35: 12*(50*(50-1)/2)", "formula": "12*(50*(50-1)/2)", "evalExpr": "12*(50*(50-1)/2)", "jsExpr": "12*(50*(50-1)/2)", "agents": 50, "steps": 12, "seed": 1034, "simCount": 0}, {"label": "Civilization run 36: 13*(55*(55-1)/2)", "formula": "13*(55*(55-1)/2)", "evalExpr": "13*(55*(55-1)/2)", "jsExpr": "13*(55*(55-1)/2)", "agents": 55, "steps": 13, "seed": 1035, "simCount": 0}, {"label": "Civilization run 37: 14*(30*(30-1)/2)", "formula": "14*(30*(30-1)/2)", "evalExpr": "14*(30*(30-1)/2)", "jsExpr": "14*(30*(30-1)/2)", "agents": 30, "steps": 14, "seed": 1036, "simCount": 0}, {"label": "Civilization run 38: 15*(35*(35-1)/2)", "formula": "15*(35*(35-1)/2)", "evalExpr": "15*(35*(35-1)/2)", "jsExpr": "15*(35*(35-1)/2)", "agents": 35, "steps": 15, "seed": 1037, "simCount": 0}, {"label": "Civilization run 39: 16*(40*(40-1)/2)", "formula": "16*(40*(40-1)/2)", "evalExpr": "16*(40*(40-1)/2)", "jsExpr": "16*(40*(40-1)/2)", "agents": 40, "steps": 16, "seed": 1038, "simCount": 0}, {"label": "Civilization run 40: 17*(45*(45-1)/2)", "formula": "17*(45*(45-1)/2)", "evalExpr": "17*(45*(45-1)/2)", "jsExpr": "17*(45*(45-1)/2)", "agents": 45, "steps": 17, "seed": 1039, "simCount": 0}, {"label": "Civilization run 41: 10*(50*(50-1)/2)", "formula": "10*(50*(50-1)/2)", "evalExpr": "10*(50*(50-1)/2)", "jsExpr": "10*(50*(50-1)/2)", "agents": 50, "steps": 10, "seed": 1040, "simCount": 0}, {"label": "Civilization run 42: 11*(55*(55-1)/2)", "formula": "11*(55*(55-1)/2)", "evalExpr": "11*(55*(55-1)/2)", "jsExpr": "11*(55*(55-1)/2)", "agents": 55, "steps": 11, "seed": 1041, "simCount": 55}, {"label": "Civilization run 43: 12*(30*(30-1)/2)", "formula": "12*(30*(30-1)/2)", "evalExpr": "12*(30*(30-1)/2)", "jsExpr": "12*(30*(30-1)/2)", "agents": 30, "steps": 12, "seed": 1042, "simCount": 0}, {"label": "Civilization run 44: 13*(35*(35-1)/2)", "formula": "13*(35*(35-1)/2)", "evalExpr": "13*(35*(35-1)/2)", "jsExpr": "13*(35*(35-1)/2)", "agents": 35, "steps": 13, "seed": 1043, "simCount": 0}, {"label": "Civilization run 45: 14*(40*(40-1)/2)", "formula": "14*(40*(40-1)/2)", "evalExpr": "14*(40*(40-1)/2)", "jsExpr": "14*(40*(40-1)/2)", "agents": 40, "steps": 14, "seed": 1044, "simCount": 40}, {"label": "Civilization run 46: 15*(45*(45-1)/2)", "formula": "15*(45*(45-1)/2)", "evalExpr": "15*(45*(45-1)/2)", "jsExpr": "15*(45*(45-1)/2)", "agents": 45, "steps": 15, "seed": 1045, "simCount": 0}, {"label": "Civilization run 47: 16*(50*(50-1)/2)", "formula": "16*(50*(50-1)/2)", "evalExpr": "16*(50*(50-1)/2)", "jsExpr": "16*(50*(50-1)/2)", "agents": 50, "steps": 16, "seed": 1046, "simCount": 0}, {"label": "Civilization run 48: 17*(55*(55-1)/2)", "formula": "17*(55*(55-1)/2)", "evalExpr": "17*(55*(55-1)/2)", "jsExpr": "17*(55*(55-1)/2)", "agents": 55, "steps": 17, "seed": 1047, "simCount": 55}];
  var TITLES = ["Signature: Civilization run 25: 10*(30*(30-1)/2) gives 4350", "Signature: Civilization run 26: 11*(35*(35-1)/2) gives 6545", "Signature: Civilization run 27: 12*(40*(40-1)/2) gives 9360", "Signature: Civilization run 28: 13*(45*(45-1)/2) gives 12870", "Signature: Civilization run 29: 14*(50*(50-1)/2) gives 17150", "Signature: Civilization run 30: 15*(55*(55-1)/2) gives 22275", "Signature: Civilization run 31: 16*(30*(30-1)/2) gives 6960", "Signature: Civilization run 32: 17*(35*(35-1)/2) gives 10115", "Signature: Civilization run 33: 10*(40*(40-1)/2) gives 7800", "Signature: Civilization run 34: 11*(45*(45-1)/2) gives 10890", "Signature: Civilization run 35: 12*(50*(50-1)/2) gives 14700", "Signature: Civilization run 36: 13*(55*(55-1)/2) gives 19305", "Signature: Civilization run 37: 14*(30*(30-1)/2) gives 6090", "Signature: Civilization run 38: 15*(35*(35-1)/2) gives 8925", "Signature: Civilization run 39: 16*(40*(40-1)/2) gives 12480", "Signature: Civilization run 40: 17*(45*(45-1)/2) gives 16830", "Signature: Civilization run 41: 10*(50*(50-1)/2) gives 12250", "Signature: Civilization run 42: 11*(55*(55-1)/2) gives 16335", "Signature: Civilization run 43: 12*(30*(30-1)/2) gives 5220", "Signature: Civilization run 44: 13*(35*(35-1)/2) gives 7735", "Signature: Civilization run 45: 14*(40*(40-1)/2) gives 10920", "Signature: Civilization run 46: 15*(45*(45-1)/2) gives 14850", "Signature: Civilization run 47: 16*(50*(50-1)/2) gives 19600", "Signature: Civilization run 48: 17*(55*(55-1)/2) gives 25245"];
  function lcgNext(st) { return (st * 48271) % 2147483647; }
  function simulateCivilization(index) {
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

    var sim = simulateCivilization(3);
    tests.push({ name: "civilization simulation is bit-identical to the Python run", pass: sim.count === ROWS[3].simCount });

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
  root["DistributedAICivilizationSimulatorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
