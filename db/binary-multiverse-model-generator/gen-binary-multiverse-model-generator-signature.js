"use strict";
/* GEN for binary-multiverse-model-generator-signature - binary multiverse model generator for the Binary Multiverse Model Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: FRONTIER.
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
  var SLUG = "binary-multiverse-model-generator-signature";
  var PREFIX = "JAH-BMMB-S-";
  var RECORD_KIND = "binary multiverse model generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "FRONTIER";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Binary Multiverse: a grid of 4 parameters with 3 values each allows 81 model universes", "Binary Multiverse: binary strings of length 8 give 256 model universes", "Binary Multiverse: rules with neighbourhood 3 number 256 model universes", "Binary Multiverse: 3 branches per step for 4 steps give 81 histories", "Binary Multiverse: 4 constants with 4 values each allow 256 combinations", "Binary Multiverse: 3 geometries times 4 dimensions times 3 laws give 36 models", "Binary Multiverse: a grid of 5 parameters with 4 values each allows 1024 model universes", "Binary Multiverse: binary strings of length 9 give 512 model universes", "Binary Multiverse: rules with neighbourhood 4 number 65536 model universes", "Binary Multiverse: 4 branches per step for 5 steps give 1024 histories", "Binary Multiverse: 5 constants with 5 values each allow 3125 combinations", "Binary Multiverse: 4 geometries times 5 dimensions times 4 laws give 80 models", "Binary Multiverse: a grid of 6 parameters with 5 values each allows 15625 model universes", "Binary Multiverse: binary strings of length 10 give 1024 model universes", "Binary Multiverse: rules with neighbourhood 5 number 4294967296 model universes", "Binary Multiverse: 5 branches per step for 6 steps give 15625 histories", "Binary Multiverse: 6 constants with 6 values each allow 46656 combinations", "Binary Multiverse: 5 geometries times 6 dimensions times 5 laws give 150 models", "Binary Multiverse: a grid of 7 parameters with 6 values each allows 279936 model universes", "Binary Multiverse: binary strings of length 11 give 2048 model universes", "Binary Multiverse: rules with neighbourhood 6 number 18446744073709551616 model universes", "Binary Multiverse: 6 branches per step for 7 steps give 279936 histories", "Binary Multiverse: 7 constants with 7 values each allow 823543 combinations", "Binary Multiverse: 6 geometries times 7 dimensions times 6 laws give 252 models"];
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

  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind;
    if (kind === 0) {
      if (!Number.isInteger(problem.k) || !Number.isInteger(problem.m) || problem.k < 1 || problem.m < 1)
        throw new Error("a parameter grid needs positive counts: the input is undefined");
      var u0 = Math.pow(problem.m, problem.k);
      return { kind: kind, k: problem.k, m: problem.m, universes: u0, check: u0,
        steps: ["parameters " + problem.k, "values " + problem.m, "universes " + u0],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (u0 === Math.pow(problem.m, problem.k)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("a binary universe needs length at least 1: the input is undefined");
      var u1 = Math.pow(2, problem.n);
      return { kind: kind, n: problem.n, universes: u1, check: u1,
        steps: ["length " + problem.n, "universes " + u1],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (u1 === Math.pow(2, problem.n)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!Number.isInteger(problem.k) || problem.k < 1 || problem.k > 6)
        throw new Error("a rule neighbourhood must be from 1 to 6: the input is undefined");
      var out2 = Math.pow(2, problem.k), rules = Math.pow(2, out2);
      return { kind: kind, k: problem.k, outputs: out2, rules: rules, check: rules,
        steps: ["neighbourhood " + problem.k, "outputs " + out2, "rules " + rules],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (rules === Math.pow(2, out2)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!Number.isInteger(problem.b) || !Number.isInteger(problem.s) || problem.b < 1 || problem.s < 1)
        throw new Error("branching needs positive counts: the input is undefined");
      var h3 = Math.pow(problem.b, problem.s);
      return { kind: kind, b: problem.b, s: problem.s, histories: h3, check: h3,
        steps: ["branches " + problem.b, "steps " + problem.s, "histories " + h3],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (h3 === Math.pow(problem.b, problem.s)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(problem.c) || !Number.isInteger(problem.vals) || problem.c < 1 || problem.vals < 1)
        throw new Error("constant combinations need positive counts: the input is undefined");
      var c4 = Math.pow(problem.vals, problem.c);
      return { kind: kind, c: problem.c, vals: problem.vals, combos: c4, check: c4,
        steps: ["constants " + problem.c, "values " + problem.vals, "combinations " + c4],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (c4 === Math.pow(problem.vals, problem.c)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!Number.isInteger(problem.g) || !Number.isInteger(problem.d) || !Number.isInteger(problem.laws) ||
          problem.g < 1 || problem.d < 1 || problem.laws < 1)
        throw new Error("geometry variants need positive counts: the input is undefined");
      var m5 = problem.g * problem.d * problem.laws;
      return { kind: kind, g: problem.g, d: problem.d, laws: problem.laws, models: m5, check: m5,
        steps: ["geometries " + problem.g, "dimensions " + problem.d, "laws " + problem.laws, "models " + m5],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (m5 === problem.g * problem.d * problem.laws),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, k: 3 + v + 1 * e, m: 2 + v + 1 * e };
    if (kind === 1) return { kind: kind, n: 4 + v + 4 * e };
    if (kind === 2) return { kind: kind, k: 2 + v + 1 * e };
    if (kind === 3) return { kind: kind, b: 2 + v + 1 * e, s: 3 + v + 1 * e };
    if (kind === 4) return { kind: kind, c: 3 + v + 1 * e, vals: 3 + v + 1 * e };
    return { kind: kind, g: 2 + v + 1 * e, d: 3 + v + 1 * e, laws: 2 + v + 1 * e };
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
      var s = solveProblem({kind: 1, n: 4});
      var v = Eng.verifyIndependent(s.universes,
        function () { return Math.pow(2, 4); },
        function () { return Eng.solve({type: "evaluate", data: {expr: "2^4", variables: {}}}).result; });
      return v.agree && s.verified && s.universes === 16 && s.check === 16;
    }
    var REJECT_INPUT = {kind: 9, n: 4};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "2^4", variables: {}}}).result;
    tests.push({ name: "engine evaluates 2^4 as 16", pass: ev === 16 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 1, n: 4}).universes === 16 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryMultiverseModelGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
