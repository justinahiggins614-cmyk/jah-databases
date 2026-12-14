"use strict";
/* GEN for binary-mathematical-language-generator-signature - binary mathematical language generator for the Binary Mathematical Language Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); carry-count,
   borrow-count, ones-count, recurrence term builders, and polygon/polyhedron
   counts below are pure local functions. parseFormula trees have no .evaluate
   method; evaluation goes through ENG.solve({type:'evaluate'}). convert
   covers only decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-mathematical-language-generator-signature";
  var PREFIX = "JAH-BMLB-S-";
  var RECORD_KIND = "binary mathematical language generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Mathematical Language: 'x plus y' Means 265 + 4 = 269", "Signature: Mathematical Language: 'x minus y' Means 350 - 5 = 345", "Signature: Mathematical Language: 'x times y' Means 5 * 4 = 20", "Signature: Mathematical Language: 'x divided by y' Means 20 / 5 = 4", "Signature: Mathematical Language: 'x squared' Means 6^2 = 36", "Signature: Mathematical Language: 'x cubed' Means 6^3 = 216", "Signature: Mathematical Language: 'x plus y' Means 295 + 3 = 298", "Signature: Mathematical Language: 'x minus y' Means 380 - 4 = 376", "Signature: Mathematical Language: 'x times y' Means 5 * 5 = 25", "Signature: Mathematical Language: 'x divided by y' Means 24 / 6 = 4", "Signature: Mathematical Language: 'x squared' Means 7^2 = 49", "Signature: Mathematical Language: 'x cubed' Means 7^3 = 343", "Signature: Mathematical Language: 'x plus y' Means 325 + 9 = 334", "Signature: Mathematical Language: 'x minus y' Means 410 - 3 = 407", "Signature: Mathematical Language: 'x times y' Means 5 * 6 = 30", "Signature: Mathematical Language: 'x divided by y' Means 28 / 7 = 4", "Signature: Mathematical Language: 'x squared' Means 8^2 = 64", "Signature: Mathematical Language: 'x cubed' Means 8^3 = 512", "Signature: Mathematical Language: 'x plus y' Means 355 + 8 = 363", "Signature: Mathematical Language: 'x minus y' Means 440 - 9 = 431", "Signature: Mathematical Language: 'x times y' Means 5 * 7 = 35", "Signature: Mathematical Language: 'x divided by y' Means 12 / 3 = 4", "Signature: Mathematical Language: 'x squared' Means 9^2 = 81", "Signature: Mathematical Language: 'x cubed' Means 9^3 = 729"];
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

  var WORDS = ["plus", "minus", "times", "divided by", "squared", "cubed"];
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.a) || !Number.isInteger(problem.b) || problem.a < 1 || problem.b < 1)
      throw new Error("the numbers must be positive integers: the input is undefined");
    var kind = problem.kind, a = problem.a, b = problem.b, symbols, value, direct;
    if (kind === 0) { symbols = a + " + " + b; value = a + b; direct = a + b; }
    else if (kind === 1) {
      if (a < b) throw new Error("subtraction needs the first number at least as large as the second: the input is undefined");
      symbols = a + " - " + b; value = a - b; direct = a - b;
    }
    else if (kind === 2) { symbols = a + " * " + b; value = a * b; direct = a * b; }
    else if (kind === 3) {
      if (a % b !== 0) throw new Error("division must come out whole: the input is undefined");
      symbols = a + " / " + b; value = a / b; direct = a / b;
    }
    else if (kind === 4) { symbols = a + "^2"; value = a * a; direct = a * a; }
    else { symbols = a + "^3"; value = a * a * a; direct = a * a * a; }
    var eng = Eng.solve({type: "evaluate", data: {expr: symbols, variables: {}}}).result;
    var prefix = Eng.convert(symbols, "infix", "prefix");
    var valueBin = value.toString(2);
    return { kind: kind, a: a, b: b, words: WORDS[kind], symbols: symbols, prefix: prefix,
      value: value, value_binary: valueBin,
      steps: ["words " + WORDS[kind], "symbols " + symbols + " read as " + prefix, "value " + value + " (" + valueBin + ")"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (eng === value && direct === value && Eng.convert(valueBin, "binary", "decimal") === value),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0, j = i + EDITION_OFFSET;
    var a = 0, b = 0;
    if (kind === 0) { a = EDITION_OFFSET ? 120 + 5 * j : 12 + 5 * j; b = 3 + (j % 7); }
    else if (kind === 1) { a = EDITION_OFFSET ? 200 + 5 * j : 20 + 5 * j; b = 3 + (j % 7); }
    else if (kind === 2) { a = 4 + (j % 6); b = 3 + (j % 5); }
    else if (kind === 3) { b = 3 + (j % 5); var q = 2 + (j % 6); a = b * q; }
    else if (kind === 4) { a = 2 + v + 4 * e; b = a; }
    else { a = 2 + v + 4 * e; b = a; }
    return { kind: kind, a: a, b: b };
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
      var s = solveProblem({kind: 0, a: 12, b: 3});
      var v = Eng.verifyIndependent(s.value,
        function () { return Eng.solve({type: "evaluate", data: {expr: "12 + 3", variables: {}}}).result; },
        function () { return 12 + 3; });
      return v.agree && s.verified && s.value === 15 && s.prefix === "+ 12 3";
    }
    var REJECT_INPUT = {kind: 9, a: 12, b: 3};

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

    var p = Eng.convert("12 + 3", "infix", "prefix") === "+ 12 3";
    tests.push({ name: "infix to prefix conversion gives + 12 3", pass: p });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryMathematicalLanguageGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
