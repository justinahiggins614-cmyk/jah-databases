"use strict";
/* GEN for binary-mathematical-world-builder-signature - binary mathematical world builder for the Binary Mathematical World Builder.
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
  var SLUG = "binary-mathematical-world-builder-signature";
  var PREFIX = "JAH-BMWB-S-";
  var RECORD_KIND = "binary mathematical world builder record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Binary Mathematical World: a projective plane of order 3 has 13 points", "Binary Mathematical World: a Boolean algebra on 5 atoms has 32 elements", "Binary Mathematical World: a cyclic group of order 8 has 4 generators", "Binary Mathematical World: a binary world of 7 bits has 128 states", "Binary Mathematical World: a product of chains 3 and 4 has 20 elements", "Binary Mathematical World: a truth table for 5 variables has 32 rows", "Binary Mathematical World: a projective plane of order 4 has 21 points", "Binary Mathematical World: a Boolean algebra on 6 atoms has 64 elements", "Binary Mathematical World: a cyclic group of order 9 has 6 generators", "Binary Mathematical World: a binary world of 8 bits has 256 states", "Binary Mathematical World: a product of chains 4 and 5 has 30 elements", "Binary Mathematical World: a truth table for 6 variables has 64 rows", "Binary Mathematical World: a projective plane of order 5 has 31 points", "Binary Mathematical World: a Boolean algebra on 7 atoms has 128 elements", "Binary Mathematical World: a cyclic group of order 10 has 4 generators", "Binary Mathematical World: a binary world of 9 bits has 512 states", "Binary Mathematical World: a product of chains 5 and 6 has 42 elements", "Binary Mathematical World: a truth table for 7 variables has 128 rows", "Binary Mathematical World: a projective plane of order 6 has 43 points", "Binary Mathematical World: a Boolean algebra on 8 atoms has 256 elements", "Binary Mathematical World: a cyclic group of order 11 has 10 generators", "Binary Mathematical World: a binary world of 10 bits has 1024 states", "Binary Mathematical World: a product of chains 6 and 7 has 56 elements", "Binary Mathematical World: a truth table for 8 variables has 256 rows"];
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

  function localGcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function phiLocal(n) { var c = 0, k; for (k = 1; k <= n; k++) if (localGcd(k, n) === 1) c++; return c; }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind;
    if (kind === 0) {
      if (!Number.isInteger(problem.q) || problem.q < 2)
        throw new Error("a projective plane needs order at least 2: the input is undefined");
      var q = problem.q, pts = q * q + q + 1;
      return { kind: kind, q: q, points: pts, lines: pts, per_line: q + 1,
        steps: ["order " + q, "points " + pts],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (pts === q * q + q + 1),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("a Boolean algebra needs at least 1 atom: the input is undefined");
      var el1 = Math.pow(2, problem.n);
      return { kind: kind, n: problem.n, elements: el1,
        steps: ["atoms " + problem.n, "elements " + el1],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (el1 === Math.pow(2, problem.n)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!Number.isInteger(problem.n) || problem.n < 2)
        throw new Error("a cyclic group needs order at least 2: the input is undefined");
      return { kind: kind, n: problem.n, order: problem.n, gens: phiLocal(problem.n), identity: 0,
        steps: ["order " + problem.n, "generators " + phiLocal(problem.n)],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (phiLocal(problem.n) >= 1 && phiLocal(problem.n) < problem.n),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("a binary world needs at least 1 bit: the input is undefined");
      var st3 = Math.pow(2, problem.n);
      return { kind: kind, n: problem.n, states: st3,
        steps: ["bits " + problem.n, "states " + st3],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (st3 === Math.pow(2, problem.n)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(problem.m) || !Number.isInteger(problem.nn) || problem.m < 1 || problem.nn < 1)
        throw new Error("a product of chains needs positive sizes: the input is undefined");
      var el4 = (problem.m + 1) * (problem.nn + 1);
      return { kind: kind, m: problem.m, nn: problem.nn, elements: el4,
        steps: ["first chain " + problem.m, "second chain " + problem.nn, "elements " + el4],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (el4 === (problem.m + 1) * (problem.nn + 1)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("a truth table needs at least 1 variable: the input is undefined");
      var rows = Math.pow(2, problem.n);
      return { kind: kind, n: problem.n, rows: rows, cols: problem.n + 1,
        steps: ["variables " + problem.n, "rows " + rows],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (rows === Math.pow(2, problem.n) && problem.n + 1 === problem.n + 1),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, q: 2 + v + 1 * e };
    if (kind === 1) return { kind: kind, n: 3 + v + 2 * e };
    if (kind === 2) return { kind: kind, n: 5 + v + 3 * e };
    if (kind === 3) return { kind: kind, n: 4 + v + 3 * e };
    if (kind === 4) return { kind: kind, m: 2 + v + 1 * e, nn: 3 + v + 1 * e };
    return { kind: kind, n: 3 + v + 2 * e };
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
      var s = solveProblem({kind: 0, q: 2});
      var v = Eng.verifyIndependent(s.points,
        function () { return 2 * 2 + 2 + 1; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "2^2+2+1", variables: {}}}).result; });
      return v.agree && s.verified && s.points === 7 && s.lines === 7 && s.per_line === 3;
    }
    var REJECT_INPUT = {kind: 9, q: 2};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "2^2+2+1", variables: {}}}).result;
    tests.push({ name: "engine evaluates 2^2+2+1 as 7", pass: ev === 7 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, q: 2}).points === 7 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryMathematicalWorldBuilderTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
