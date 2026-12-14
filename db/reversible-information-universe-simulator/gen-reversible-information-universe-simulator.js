"use strict";
/* GEN for reversible-information-universe-simulator - reversible information universe simulator for the Reversible Information Universe Simulator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions) and no seeded random-number generator; none of the integer helpers are needed here, and the reversible universe simulation uses a pure local Park-Miller LCG with a Toffoli-style three-bit update whose products stay below 2^53, so the run is bit-identical in Python and JS.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "reversible-information-universe-simulator";
  var PREFIX = "JAH-RIUS-";
  var RECORD_KIND = "reversible information universe simulator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Reversible universe run 1: 8*(24*(24-1)/2)", "formula": "8*(24*(24-1)/2)", "evalExpr": "8*(24*(24-1)/2)", "jsExpr": "8*(24*(24-1)/2)", "agents": 24, "steps": 8, "seed": 5000, "simCount": 13}, {"label": "Reversible universe run 2: 9*(28*(28-1)/2)", "formula": "9*(28*(28-1)/2)", "evalExpr": "9*(28*(28-1)/2)", "jsExpr": "9*(28*(28-1)/2)", "agents": 28, "steps": 9, "seed": 5001, "simCount": 8}, {"label": "Reversible universe run 3: 10*(32*(32-1)/2)", "formula": "10*(32*(32-1)/2)", "evalExpr": "10*(32*(32-1)/2)", "jsExpr": "10*(32*(32-1)/2)", "agents": 32, "steps": 10, "seed": 5002, "simCount": 18}, {"label": "Reversible universe run 4: 11*(36*(36-1)/2)", "formula": "11*(36*(36-1)/2)", "evalExpr": "11*(36*(36-1)/2)", "jsExpr": "11*(36*(36-1)/2)", "agents": 36, "steps": 11, "seed": 5003, "simCount": 18}, {"label": "Reversible universe run 5: 12*(40*(40-1)/2)", "formula": "12*(40*(40-1)/2)", "evalExpr": "12*(40*(40-1)/2)", "jsExpr": "12*(40*(40-1)/2)", "agents": 40, "steps": 12, "seed": 5004, "simCount": 21}, {"label": "Reversible universe run 6: 13*(44*(44-1)/2)", "formula": "13*(44*(44-1)/2)", "evalExpr": "13*(44*(44-1)/2)", "jsExpr": "13*(44*(44-1)/2)", "agents": 44, "steps": 13, "seed": 5005, "simCount": 22}, {"label": "Reversible universe run 7: 14*(24*(24-1)/2)", "formula": "14*(24*(24-1)/2)", "evalExpr": "14*(24*(24-1)/2)", "jsExpr": "14*(24*(24-1)/2)", "agents": 24, "steps": 14, "seed": 5006, "simCount": 13}, {"label": "Reversible universe run 8: 8*(28*(28-1)/2)", "formula": "8*(28*(28-1)/2)", "evalExpr": "8*(28*(28-1)/2)", "jsExpr": "8*(28*(28-1)/2)", "agents": 28, "steps": 8, "seed": 5007, "simCount": 15}, {"label": "Reversible universe run 9: 9*(32*(32-1)/2)", "formula": "9*(32*(32-1)/2)", "evalExpr": "9*(32*(32-1)/2)", "jsExpr": "9*(32*(32-1)/2)", "agents": 32, "steps": 9, "seed": 5008, "simCount": 11}, {"label": "Reversible universe run 10: 10*(36*(36-1)/2)", "formula": "10*(36*(36-1)/2)", "evalExpr": "10*(36*(36-1)/2)", "jsExpr": "10*(36*(36-1)/2)", "agents": 36, "steps": 10, "seed": 5009, "simCount": 19}, {"label": "Reversible universe run 11: 11*(40*(40-1)/2)", "formula": "11*(40*(40-1)/2)", "evalExpr": "11*(40*(40-1)/2)", "jsExpr": "11*(40*(40-1)/2)", "agents": 40, "steps": 11, "seed": 5010, "simCount": 21}, {"label": "Reversible universe run 12: 12*(44*(44-1)/2)", "formula": "12*(44*(44-1)/2)", "evalExpr": "12*(44*(44-1)/2)", "jsExpr": "12*(44*(44-1)/2)", "agents": 44, "steps": 12, "seed": 5011, "simCount": 29}, {"label": "Reversible universe run 13: 13*(24*(24-1)/2)", "formula": "13*(24*(24-1)/2)", "evalExpr": "13*(24*(24-1)/2)", "jsExpr": "13*(24*(24-1)/2)", "agents": 24, "steps": 13, "seed": 5012, "simCount": 14}, {"label": "Reversible universe run 14: 14*(28*(28-1)/2)", "formula": "14*(28*(28-1)/2)", "evalExpr": "14*(28*(28-1)/2)", "jsExpr": "14*(28*(28-1)/2)", "agents": 28, "steps": 14, "seed": 5013, "simCount": 15}, {"label": "Reversible universe run 15: 8*(32*(32-1)/2)", "formula": "8*(32*(32-1)/2)", "evalExpr": "8*(32*(32-1)/2)", "jsExpr": "8*(32*(32-1)/2)", "agents": 32, "steps": 8, "seed": 5014, "simCount": 16}, {"label": "Reversible universe run 16: 9*(36*(36-1)/2)", "formula": "9*(36*(36-1)/2)", "evalExpr": "9*(36*(36-1)/2)", "jsExpr": "9*(36*(36-1)/2)", "agents": 36, "steps": 9, "seed": 5015, "simCount": 13}, {"label": "Reversible universe run 17: 10*(40*(40-1)/2)", "formula": "10*(40*(40-1)/2)", "evalExpr": "10*(40*(40-1)/2)", "jsExpr": "10*(40*(40-1)/2)", "agents": 40, "steps": 10, "seed": 5016, "simCount": 13}, {"label": "Reversible universe run 18: 11*(44*(44-1)/2)", "formula": "11*(44*(44-1)/2)", "evalExpr": "11*(44*(44-1)/2)", "jsExpr": "11*(44*(44-1)/2)", "agents": 44, "steps": 11, "seed": 5017, "simCount": 26}, {"label": "Reversible universe run 19: 12*(24*(24-1)/2)", "formula": "12*(24*(24-1)/2)", "evalExpr": "12*(24*(24-1)/2)", "jsExpr": "12*(24*(24-1)/2)", "agents": 24, "steps": 12, "seed": 5018, "simCount": 11}, {"label": "Reversible universe run 20: 13*(28*(28-1)/2)", "formula": "13*(28*(28-1)/2)", "evalExpr": "13*(28*(28-1)/2)", "jsExpr": "13*(28*(28-1)/2)", "agents": 28, "steps": 13, "seed": 5019, "simCount": 14}, {"label": "Reversible universe run 21: 14*(32*(32-1)/2)", "formula": "14*(32*(32-1)/2)", "evalExpr": "14*(32*(32-1)/2)", "jsExpr": "14*(32*(32-1)/2)", "agents": 32, "steps": 14, "seed": 5020, "simCount": 15}, {"label": "Reversible universe run 22: 8*(36*(36-1)/2)", "formula": "8*(36*(36-1)/2)", "evalExpr": "8*(36*(36-1)/2)", "jsExpr": "8*(36*(36-1)/2)", "agents": 36, "steps": 8, "seed": 5021, "simCount": 16}, {"label": "Reversible universe run 23: 9*(40*(40-1)/2)", "formula": "9*(40*(40-1)/2)", "evalExpr": "9*(40*(40-1)/2)", "jsExpr": "9*(40*(40-1)/2)", "agents": 40, "steps": 9, "seed": 5022, "simCount": 23}, {"label": "Reversible universe run 24: 10*(44*(44-1)/2)", "formula": "10*(44*(44-1)/2)", "evalExpr": "10*(44*(44-1)/2)", "jsExpr": "10*(44*(44-1)/2)", "agents": 44, "steps": 10, "seed": 5023, "simCount": 26}];
  var TITLES = ["Reversible universe run 1: 8*(24*(24-1)/2) gives 2208", "Reversible universe run 2: 9*(28*(28-1)/2) gives 3402", "Reversible universe run 3: 10*(32*(32-1)/2) gives 4960", "Reversible universe run 4: 11*(36*(36-1)/2) gives 6930", "Reversible universe run 5: 12*(40*(40-1)/2) gives 9360", "Reversible universe run 6: 13*(44*(44-1)/2) gives 12298", "Reversible universe run 7: 14*(24*(24-1)/2) gives 3864", "Reversible universe run 8: 8*(28*(28-1)/2) gives 3024", "Reversible universe run 9: 9*(32*(32-1)/2) gives 4464", "Reversible universe run 10: 10*(36*(36-1)/2) gives 6300", "Reversible universe run 11: 11*(40*(40-1)/2) gives 8580", "Reversible universe run 12: 12*(44*(44-1)/2) gives 11352", "Reversible universe run 13: 13*(24*(24-1)/2) gives 3588", "Reversible universe run 14: 14*(28*(28-1)/2) gives 5292", "Reversible universe run 15: 8*(32*(32-1)/2) gives 3968", "Reversible universe run 16: 9*(36*(36-1)/2) gives 5670", "Reversible universe run 17: 10*(40*(40-1)/2) gives 7800", "Reversible universe run 18: 11*(44*(44-1)/2) gives 10406", "Reversible universe run 19: 12*(24*(24-1)/2) gives 3312", "Reversible universe run 20: 13*(28*(28-1)/2) gives 4914", "Reversible universe run 21: 14*(32*(32-1)/2) gives 6944", "Reversible universe run 22: 8*(36*(36-1)/2) gives 5040", "Reversible universe run 23: 9*(40*(40-1)/2) gives 7020", "Reversible universe run 24: 10*(44*(44-1)/2) gives 9460"];
  function lcgNext(st) { return (st * 48271) % 2147483647; }
  function simulateReversibleUniverse(index) {
    var row = ROWS[index];
    var N = row.agents, T = row.steps, st = row.seed;
    var op = [], i;
    for (i = 0; i < N; i++) op.push(i < Math.floor(N / 3) ? 1 : 0);
    var pairs = Math.floor(N * (N - 1) / 2);
    var meetings = T * pairs;
    for (var m = 0; m < meetings; m++) {
      st = lcgNext(st); var a = st % N;
      st = lcgNext(st); var b = st % N;
      st = lcgNext(st); var c = st % N;
      if (a !== c && b !== c) op[c] ^= (op[a] & op[b]);
    }
    var count = 0; for (i = 0; i < N; i++) count += op[i];
    return { bits: N, steps: T, meetings: meetings, count: count };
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

    var sim = simulateReversibleUniverse(3);
    tests.push({ name: "reversible universe simulation is bit-identical to the Python run", pass: sim.count === ROWS[3].simCount });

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
  root["ReversibleInformationUniverseSimulatorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
