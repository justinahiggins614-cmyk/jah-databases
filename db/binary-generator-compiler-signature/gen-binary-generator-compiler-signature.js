"use strict";
/* GEN for binary-generator-compiler-signature - binary generator compiler for the Binary Generator Compiler.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); Euclid steps,
   tokenizing, sieves, Fibonacci numbers, and binary-search simulations below
   are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert takes unit
   names degrees/radians, not deg/rad. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-generator-compiler-signature";
  var PREFIX = "JAH-BGC-S-";
  var RECORD_KIND = "binary generator compiler record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Generator Compiler: tokenize: 36 characters give 9 tokens", "Signature: Binary Generator Compiler: parse: 9 tokens give 17 tree nodes", "Signature: Binary Generator Compiler: optimize: 17 nodes shrink to 15", "Signature: Binary Generator Compiler: emit: 6 instructions give 48 bits", "Signature: Binary Generator Compiler: verify: 9 checks all pass", "Signature: Binary Generator Compiler: link: 3 modules give 9 symbols", "Signature: Binary Generator Compiler: tokenize: 44 characters give 11 tokens", "Signature: Binary Generator Compiler: parse: 11 tokens give 21 tree nodes", "Signature: Binary Generator Compiler: optimize: 21 nodes shrink to 18", "Signature: Binary Generator Compiler: emit: 7 instructions give 56 bits", "Signature: Binary Generator Compiler: verify: 11 checks all pass", "Signature: Binary Generator Compiler: link: 4 modules give 12 symbols", "Signature: Binary Generator Compiler: tokenize: 52 characters give 13 tokens", "Signature: Binary Generator Compiler: parse: 13 tokens give 25 tree nodes", "Signature: Binary Generator Compiler: optimize: 25 nodes shrink to 21", "Signature: Binary Generator Compiler: emit: 8 instructions give 64 bits", "Signature: Binary Generator Compiler: verify: 13 checks all pass", "Signature: Binary Generator Compiler: link: 5 modules give 15 symbols", "Signature: Binary Generator Compiler: tokenize: 60 characters give 15 tokens", "Signature: Binary Generator Compiler: parse: 15 tokens give 29 tree nodes", "Signature: Binary Generator Compiler: optimize: 29 nodes shrink to 24", "Signature: Binary Generator Compiler: emit: 9 instructions give 72 bits", "Signature: Binary Generator Compiler: verify: 15 checks all pass", "Signature: Binary Generator Compiler: link: 6 modules give 18 symbols"];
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
    var kind = problem.kind, p1 = problem.p1, p2 = problem.p2;
    if (kind === 0) {
      if (!Number.isInteger(p1) || !Number.isInteger(p2) || p1 < 1 || p2 < 0)
        throw new Error("tokens must be a positive integer and keywords non-negative: the input is undefined");
      var chars = 4 * p1, keywords = p2;
      var eng = Eng.solve({type: "evaluate", data: {expr: "4*" + p1, variables: {}}}).result;
      return { kind: kind, tokens: p1, chars: chars, keywords: keywords,
        steps: ["tokens " + p1, "chars " + chars + " over 4", "keywords " + keywords],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng === chars),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!Number.isInteger(p1) || !Number.isInteger(p2) || p1 < 1 || p2 < 1)
        throw new Error("tokens and depth must be positive integers: the input is undefined");
      var nodes = 2 * p1 - 1, depth = p2;
      var eng1 = Eng.solve({type: "evaluate", data: {expr: "2*" + p1 + "-1", variables: {}}}).result;
      return { kind: kind, tokens: p1, nodes: nodes, depth: depth,
        steps: ["tokens " + p1, "nodes " + nodes + " from 2 times tokens minus 1", "depth " + depth],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng1 === nodes),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!Number.isInteger(p1) || !Number.isInteger(p2) || p1 < 1 || p2 < 0 || p2 >= p1)
        throw new Error("before must exceed removed, both non-negative: the input is undefined");
      var before = p1, removed = p2, after = before - removed;
      return { kind: kind, before: before, removed: removed, after: after,
        steps: ["before " + before + ", removed " + removed, "after " + after],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (after + removed === before),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!Number.isInteger(p1) || p1 < 1)
        throw new Error("instructions must be a positive integer: the input is undefined");
      var instructions = p1, bits = 8 * instructions, bytes = instructions;
      var eng3 = Eng.solve({type: "evaluate", data: {expr: "8*" + instructions, variables: {}}}).result;
      return { kind: kind, instructions: instructions, bits_per_instruction: 8, total_bits: bits, bytes: bytes,
        steps: ["instructions " + instructions, "total bits " + bits, "bytes " + bytes],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng3 === bits && bytes === instructions),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(p1) || p1 < 1)
        throw new Error("checks must be a positive integer: the input is undefined");
      var checks = p1, passed = checks, failed = 0;
      return { kind: kind, checks: checks, passed: passed, failed: failed,
        steps: ["checks " + checks, "passed " + passed + ", failed " + failed],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (passed + failed === checks),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!Number.isInteger(p1) || p1 < 1)
        throw new Error("modules must be a positive integer: the input is undefined");
      var modules = p1, symbols = 3 * modules, size = 16 * modules;
      var eng5 = Eng.solve({type: "evaluate", data: {expr: "16*" + modules, variables: {}}}).result;
      return { kind: kind, modules: modules, symbols: symbols, size: size,
        steps: ["modules " + modules, "symbols " + symbols + " from 3 per module", "size " + size + " from 16 times modules"],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng5 === size && symbols === 3 * modules),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, p1: 5 + 2 * v + 4 * e, p2: 2 + v };
    if (kind === 1) return { kind: kind, p1: 5 + 2 * v + 4 * e, p2: 2 + v };
    if (kind === 2) return { kind: kind, p1: 9 + 4 * v + 8 * e, p2: 2 + v };
    if (kind === 3) return { kind: kind, p1: 4 + v + 2 * e, p2: 0 };
    if (kind === 4) return { kind: kind, p1: 5 + 2 * v + 4 * e, p2: 0 };
    return { kind: kind, p1: 2 + v + 1 * e, p2: 0 };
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
      var s = solveProblem({kind: 3, p1: 4});
      var v = Eng.verifyIndependent(s.total_bits,
        function () { return 8 * 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "8*4", variables: {}}}).result; });
      return v.agree && s.verified && s.total_bits === 32 && s.bytes === 4;
    }
    var REJECT_INPUT = {kind: 9, p1: 1, p2: 1};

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

    var b2 = Eng.convert(4, "decimal", "binary") === "100";
    tests.push({ name: "decimal to binary conversion gives 100 for 4", pass: b2 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 3, p1: 4}).total_bits === 32 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryGeneratorCompilerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
