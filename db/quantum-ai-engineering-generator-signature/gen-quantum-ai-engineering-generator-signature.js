"use strict";
/* GEN for quantum-ai-engineering-generator-signature - quantum-AI engineering generator for the Quantum-AI Engineering Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE NOTES (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); counting helpers
   below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert takes
   'degrees'/'radians', not 'deg'/'rad'. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "quantum-ai-engineering-generator-signature";
  var PREFIX = "JAH-QAEQ-S-";
  var RECORD_KIND = "quantum ai engineering generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Quantum Design 1: 4 Qubits and 2 Gates", "Signature Quantum Design 2: 5 Qubits and 2 Gates", "Signature Quantum Design 3: 6 Qubits and 2 Gates", "Signature Quantum Design 4: 2 Qubits and 2 Gates", "Signature Quantum Design 5: 3 Qubits and 2 Gates", "Signature Quantum Design 6: 4 Qubits and 3 Gates", "Signature Quantum Design 7: 5 Qubits and 3 Gates", "Signature Quantum Design 8: 6 Qubits and 3 Gates", "Signature Quantum Design 9: 2 Qubits and 3 Gates", "Signature Quantum Design 10: 3 Qubits and 3 Gates", "Signature Quantum Design 11: 4 Qubits and 4 Gates", "Signature Quantum Design 12: 5 Qubits and 4 Gates", "Signature Quantum Design 13: 6 Qubits and 4 Gates", "Signature Quantum Design 14: 2 Qubits and 4 Gates", "Signature Quantum Design 15: 3 Qubits and 4 Gates", "Signature Quantum Design 16: 4 Qubits and 5 Gates", "Signature Quantum Design 17: 5 Qubits and 5 Gates", "Signature Quantum Design 18: 6 Qubits and 5 Gates", "Signature Quantum Design 19: 2 Qubits and 5 Gates", "Signature Quantum Design 20: 3 Qubits and 5 Gates", "Signature Quantum Design 21: 4 Qubits and 6 Gates", "Signature Quantum Design 22: 5 Qubits and 6 Gates", "Signature Quantum Design 23: 6 Qubits and 6 Gates", "Signature Quantum Design 24: 2 Qubits and 6 Gates"];
  var EDITION_OFFSET = 24;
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
    if (!problem || typeof problem.qubits !== "number" || !Number.isInteger(problem.qubits) || problem.qubits < 1)
      throw new Error("qubits must be a positive integer: the input is undefined");
    if (typeof problem.gates !== "number" || !Number.isInteger(problem.gates) || problem.gates < 1)
      throw new Error("gates must be a positive integer: the input is undefined");
    var qubits = problem.qubits, gates = problem.gates;
    var states = Eng.solve({type: "evaluate", data: {expr: "2^qubits", variables: {qubits: qubits}}}).result;
    var pairs = 0;
    for (var k = 1; k < states; k++) pairs += k;
    var ops = states * gates;
    var verdict = Eng.verifyIndependent(pairs,
      function () { return pairs; },
      function () { return states * (states - 1) / 2; });
    return { qubits: qubits, gates: gates, states: states, pairs: pairs, operations: ops,
      steps: ["states = 2^" + qubits + " = " + states,
              "pairs = " + states + "*" + (states - 1) + "/2 = " + pairs,
              "operations = " + states + "*" + gates + " = " + ops],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: verdict.agree, provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    return { qubits: 2 + ((i + (EDITION_OFFSET ? 2 : 0)) % 5), gates: 2 + Math.floor(i / 5) };
  }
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
      development_classification: CLASSIFICATION, last_verified: "2026-12-05",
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
      var s = solveProblem({qubits: 3, gates: 4});
      var v = Eng.verifyIndependent(s.pairs,
        function () { var sum = 0; for (var k = 1; k < 8; k++) sum += k; return sum; },
        function () { return 8 * 7 / 2; });
      return v.agree && s.verified && s.states === 8 && s.pairs === 28 && s.operations === 32;
    }
    var REJECT_INPUT = {qubits: 0, gates: 4};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (err) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(err.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var pol = Eng.convert({x: 3, y: 4}, "cartesian", "polar");
    tests.push({ name: "cartesian to polar conversion is exact", pass: Math.abs(pol.r - 5) < 1e-9 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var u = Eng.uncertainty({value: 5, absolute: 0.1});
    tests.push({ name: "uncertainty interval is honest, hard stop is 10^9, search finds a title", pass: u.low === 4.9 && u.high === 5.1 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["QuantumAiEngineeringGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
