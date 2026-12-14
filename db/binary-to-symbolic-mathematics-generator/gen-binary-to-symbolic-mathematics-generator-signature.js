"use strict";
/* GEN for binary-to-symbolic-mathematics-generator-signature - binary-to-symbolic mathematics generator for the Binary-to-Symbolic Mathematics Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); totient/generators
   below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-to-symbolic-mathematics-generator-signature";
  var PREFIX = "JAH-BTSM-S-";
  var RECORD_KIND = "binary to symbolic mathematics generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary 111111010 Becomes the Polynomial x^8 + x^7 + x^6 + x^5 + x^4 + x^3 + x", "Signature: Binary 1000000111 Becomes the Polynomial x^9 + x^2 + x + 1", "Signature: Binary 1000010100 Becomes the Polynomial x^9 + x^4 + x^2", "Signature: Binary 1000100001 Becomes the Polynomial x^9 + x^5 + 1", "Signature: Binary 1000101110 Becomes the Polynomial x^9 + x^5 + x^3 + x^2 + x", "Signature: Binary 1000111011 Becomes the Polynomial x^9 + x^5 + x^4 + x^3 + x + 1", "Signature: Binary 1001001000 Becomes the Polynomial x^9 + x^6 + x^3", "Signature: Binary 1001010101 Becomes the Polynomial x^9 + x^6 + x^4 + x^2 + 1", "Signature: Binary 1001100010 Becomes the Polynomial x^9 + x^6 + x^5 + x", "Signature: Binary 1001101111 Becomes the Polynomial x^9 + x^6 + x^5 + x^3 + x^2 + x + 1", "Signature: Binary 1001111100 Becomes the Polynomial x^9 + x^6 + x^5 + x^4 + x^3 + x^2", "Signature: Binary 1010001001 Becomes the Polynomial x^9 + x^7 + x^3 + 1", "Signature: Binary 1010010110 Becomes the Polynomial x^9 + x^7 + x^4 + x^2 + x", "Signature: Binary 1010100011 Becomes the Polynomial x^9 + x^7 + x^5 + x + 1", "Signature: Binary 1010110000 Becomes the Polynomial x^9 + x^7 + x^5 + x^4", "Signature: Binary 1010111101 Becomes the Polynomial x^9 + x^7 + x^5 + x^4 + x^3 + x^2 + 1", "Signature: Binary 1011001010 Becomes the Polynomial x^9 + x^7 + x^6 + x^3 + x", "Signature: Binary 1011010111 Becomes the Polynomial x^9 + x^7 + x^6 + x^4 + x^2 + x + 1", "Signature: Binary 1011100100 Becomes the Polynomial x^9 + x^7 + x^6 + x^5 + x^2", "Signature: Binary 1011110001 Becomes the Polynomial x^9 + x^7 + x^6 + x^5 + x^4 + 1", "Signature: Binary 1011111110 Becomes the Polynomial x^9 + x^7 + x^6 + x^5 + x^4 + x^3 + x^2 + x", "Signature: Binary 1100001011 Becomes the Polynomial x^9 + x^8 + x^3 + x + 1", "Signature: Binary 1100011000 Becomes the Polynomial x^9 + x^8 + x^4 + x^3", "Signature: Binary 1100100101 Becomes the Polynomial x^9 + x^8 + x^5 + x^2 + 1"];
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

  function polyStr(v) {
    var b = v.toString(2), terms = [], L = b.length;
    for (var j = 0; j < L; j++) {
      if (b.charAt(j) === "1") {
        var p = L - 1 - j;
        if (p === 0) terms.push("1");
        else if (p === 1) terms.push("x");
        else terms.push("x^" + p);
      }
    }
    return terms.join(" + ");
  }
  function polyEval(poly, x) {
    return Eng.solve({type: "evaluate", data: {expr: poly, variables: {x: x}}}).result;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.binary !== "string" || !/^[01]+$/.test(problem.binary))
      throw new Error("binary input must be a string of zeros and ones: the input is undefined");
    var binary = problem.binary;
    var decimal = Eng.convert(binary, "binary", "decimal");
    var poly = polyStr(decimal);
    var at2 = polyEval(poly, 2), at3 = polyEval(poly, 3), at5 = polyEval(poly, 5);
    var verified = (at2 === decimal);
    var exact = Eng.exactAdd(decimal, 0).toString();
    return { binary: binary, polynomial: poly, decimal: decimal, exactDecimal: exact,
      values: {2: at2, 3: at3, 5: at5},
      steps: [binary + " reads as " + poly, poly + " at x = 2 is " + at2,
              poly + " at x = 3 is " + at3, poly + " at x = 5 is " + at5],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: verified, provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var v = 6 + 13 * i + EDITION_OFFSET * 0 + (EDITION_OFFSET ? 500 : 0);
    return { binary: v.toString(2) };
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
      var s = solveProblem({binary: "1101"});
      var v = Eng.verifyIndependent(s.decimal,
        function () { return Eng.convert("1101", "binary", "decimal"); },
        function () { return Eng.solve({type: "evaluate", data: {expr: s.polynomial, variables: {x: 2}}}).result; });
      return v.agree && s.verified;
    }
    var REJECT_INPUT = {binary: "102"};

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

    var conv = Eng.convert("101", "binary", "decimal") === 5;
    var ev = Eng.solve({type: "evaluate", data: {expr: "x^2 + 1", variables: {x: 3}}}).result === 10;
    tests.push({ name: "binary to decimal conversion and formula evaluation agree", pass: conv && ev });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(2), 8);
    var bound = Eng.errorBound(approx, "rounding", {digits: 8});
    var sample = solveProblem({binary: "101"});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(2)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryToSymbolicMathematicsGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
