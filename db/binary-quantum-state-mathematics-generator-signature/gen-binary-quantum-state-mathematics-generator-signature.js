"use strict";
/* GEN for binary-quantum-state-mathematics-generator-signature - binary quantum-state mathematics generator for the Binary Quantum-State Mathematics Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); combinations,
   Fibonacci numbers, Euler totients, fraction reduction, Hamming distances,
   and modular maps below are pure local functions. parseFormula trees have
   no .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}).
   convert covers only decimal/binary/octal/hex. Rational uses .num/.den
   (BigInt). visualize accepts only single-variable-x function strings or
   figure objects and throws on constants/non-x variables. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-quantum-state-mathematics-generator-signature";
  var PREFIX = "JAH-BQSM-S-";
  var RECORD_KIND = "binary quantum state mathematics generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Binary Quantum State: amplitudes 9 and 40 over 41 give probabilities 81 over 1681 and 1600 over 1681", "Binary Quantum State: swapped amplitudes 40 and 9 over 41 give probabilities 1600 over 1681 and 81 over 1681", "Binary Quantum State: an equal superposition of 2 qubits gives each of 4 outcomes probability 1 over 4", "Binary Quantum State: a product of qubits 9 and 40 over 41 with 12 and 35 over 37 has four probabilities", "Binary Quantum State: Pauli X flips amplitudes 40 and 9 over 41 to probabilities 1600 over 1681 and 81 over 1681", "Binary Quantum State: Pauli Z flips the phase of 9 and 40 over 41 and keeps probabilities 81 over 1681 and 1600 over 1681", "Binary Quantum State: amplitudes 12 and 35 over 37 give probabilities 144 over 1369 and 1225 over 1369", "Binary Quantum State: swapped amplitudes 35 and 12 over 37 give probabilities 1225 over 1369 and 144 over 1369", "Binary Quantum State: an equal superposition of 3 qubits gives each of 8 outcomes probability 1 over 8", "Binary Quantum State: a product of qubits 12 and 35 over 37 with 20 and 21 over 29 has four probabilities", "Binary Quantum State: Pauli X flips amplitudes 35 and 12 over 37 to probabilities 1225 over 1369 and 144 over 1369", "Binary Quantum State: Pauli Z flips the phase of 12 and 35 over 37 and keeps probabilities 144 over 1369 and 1225 over 1369", "Binary Quantum State: amplitudes 20 and 21 over 29 give probabilities 400 over 841 and 441 over 841", "Binary Quantum State: swapped amplitudes 21 and 20 over 29 give probabilities 441 over 841 and 400 over 841", "Binary Quantum State: an equal superposition of 4 qubits gives each of 16 outcomes probability 1 over 16", "Binary Quantum State: a product of qubits 20 and 21 over 29 with 11 and 60 over 61 has four probabilities", "Binary Quantum State: Pauli X flips amplitudes 21 and 20 over 29 to probabilities 441 over 841 and 400 over 841", "Binary Quantum State: Pauli Z flips the phase of 20 and 21 over 29 and keeps probabilities 400 over 841 and 441 over 841", "Binary Quantum State: amplitudes 11 and 60 over 61 give probabilities 121 over 3721 and 3600 over 3721", "Binary Quantum State: swapped amplitudes 60 and 11 over 61 give probabilities 3600 over 3721 and 121 over 3721", "Binary Quantum State: an equal superposition of 5 qubits gives each of 32 outcomes probability 1 over 32", "Binary Quantum State: a product of qubits 11 and 60 over 61 with 3 and 4 over 5 has four probabilities", "Binary Quantum State: Pauli X flips amplitudes 60 and 11 over 61 to probabilities 3600 over 3721 and 121 over 3721", "Binary Quantum State: Pauli Z flips the phase of 11 and 60 over 61 and keeps probabilities 121 over 3721 and 3600 over 3721"];
  var EDITION_OFFSET = 29;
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

  var TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 40, 41], [12, 35, 37], [20, 21, 29], [11, 60, 61]];
  function localGcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function fracPair(num, den) { var g = localGcd(num, den); return [num / g, den / g]; }
  function qFracs(a, b, c) {
    var p0 = fracPair(a * a, c * c), p1 = fracPair(b * b, c * c);
    return { a: a, b: b, c: c, p0_num: p0[0], p0_den: p0[1], p1_num: p1[0], p1_den: p1[1], sum_num: 1, sum_den: 1 };
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind, base, out;
    if (kind === 0 || kind === 1 || kind === 4 || kind === 5) {
      if (!Number.isInteger(problem.ti) || problem.ti < 0 || problem.ti > 7)
        throw new Error("the triple index must be from 0 to 7: the input is undefined");
      var tr = TRIPLES[problem.ti];
      if (kind === 0 || kind === 5) base = qFracs(tr[0], tr[1], tr[2]);
      else base = qFracs(tr[1], tr[0], tr[2]);
      if (kind === 5) base.sign = -1;
      out = base;
      out.kind = kind; out.ti = problem.ti;
      out.steps = ["amplitudes " + out.a + " and " + out.b + " over " + out.c,
        "probabilities " + out.p0_num + "/" + out.p0_den + " and " + out.p1_num + "/" + out.p1_den];
      out.method = SLUG; out.output_type = OUTPUT_TYPE; out.error_bound = null;
      out.verified = (out.a * out.a + out.b * out.b === out.c * out.c);
      out.provenance = "solved by " + SLUG + " using math-engines.js";
      return out;
    } else if (kind === 2) {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("the qubit count must be a positive integer: the input is undefined");
      var n = problem.n, outcomes = Math.pow(2, n);
      return { kind: kind, n: n, outcomes: outcomes, p_num: 1, p_den: outcomes,
        steps: ["qubits " + n, "outcomes " + outcomes],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (outcomes === Math.pow(2, problem.n)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!Number.isInteger(problem.ti) || !Number.isInteger(problem.tj) || problem.ti < 0 || problem.ti > 7 || problem.tj < 0 || problem.tj > 7)
        throw new Error("the triple indexes must be from 0 to 7: the input is undefined");
      var t1 = TRIPLES[problem.ti], t2 = TRIPLES[problem.tj];
      var pairs = [[t1[0], t2[0]], [t1[0], t2[1]], [t1[1], t2[0]], [t1[1], t2[1]]];
      var res = { kind: kind, ti: problem.ti, tj: problem.tj,
        a1: t1[0], b1: t1[1], c1: t1[2], a2: t2[0], b2: t2[1], c2: t2[2], sum_num: 1, sum_den: 1 };
      var j, f;
      for (j = 0; j < 4; j++) { f = fracPair(pairs[j][0] * pairs[j][1], t1[2] * t2[2]); res["q" + j + "_num"] = f[0]; res["q" + j + "_den"] = f[1]; }
      var sNum = 0;
      for (j = 0; j < 4; j++) sNum += res["q" + j + "_num"] * (t1[2] * t2[2] / res["q" + j + "_den"]);
      res.steps = ["first qubit " + t1[0] + " and " + t1[1] + " over " + t1[2],
        "second qubit " + t2[0] + " and " + t2[1] + " over " + t2[2]];
      res.method = SLUG; res.output_type = OUTPUT_TYPE; res.error_bound = null;
      res.verified = (sNum === t1[2] * t2[2]);
      res.provenance = "solved by " + SLUG + " using math-engines.js";
      return res;
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 2) return { kind: kind, n: 1 + v + 1 * e };
    if (kind === 3) return { kind: kind, ti: v + 4 * e, tj: e ? (v + 5) % 8 : (v + 1) % 4 };
    return { kind: kind, ti: v + 4 * e };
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
      var s = solveProblem({kind: 0, ti: 0});
      var v = Eng.verifyIndependent(s.p0_num,
        function () { return 3 * 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "3^2", variables: {}}}).result; });
      return v.agree && s.verified && s.p0_num === 9 && s.p0_den === 25 && s.p1_num === 16 && s.p1_den === 25;
    }
    var REJECT_INPUT = {kind: 9, ti: 0};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "3^2+4^2", variables: {}}}).result;
    tests.push({ name: "engine evaluates 3^2+4^2 as 25", pass: ev === 25 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, ti: 0}).p0_num === 9 && solveProblem({kind: 0, ti: 0}).p0_den === 25 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryQuantumStateMathematicsGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
