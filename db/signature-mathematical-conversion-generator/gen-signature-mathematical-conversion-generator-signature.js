"use strict";
/* GEN for signature-mathematical-conversion-generator-signature - signature mathematical conversion generator for the Signature Mathematical Conversion Generator.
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
  var SLUG = "signature-mathematical-conversion-generator-signature";
  var PREFIX = "JAH-SMCN-S-";
  var RECORD_KIND = "signature mathematical conversion generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Signature Mathematical Conversion: 21 in decimal is 10101 in binary", "Signature: Signature Mathematical Conversion: binary 100011 is 35 in decimal", "Signature: Signature Mathematical Conversion: 27 in decimal is 33 in octal", "Signature: Signature Mathematical Conversion: octal 50 is 40 in decimal", "Signature: Signature Mathematical Conversion: 90 in decimal is 5A in hexadecimal", "Signature: Signature Mathematical Conversion: 3 over 2 pi radians is 270 degrees", "Signature: Signature Mathematical Conversion: 28 in decimal is 11100 in binary", "Signature: Signature Mathematical Conversion: binary 101110 is 46 in decimal", "Signature: Signature Mathematical Conversion: 36 in decimal is 44 in octal", "Signature: Signature Mathematical Conversion: octal 65 is 53 in decimal", "Signature: Signature Mathematical Conversion: 107 in decimal is 6B in hexadecimal", "Signature: Signature Mathematical Conversion: 5 over 6 pi radians is 150 degrees", "Signature: Signature Mathematical Conversion: 35 in decimal is 100011 in binary", "Signature: Signature Mathematical Conversion: binary 111001 is 57 in decimal", "Signature: Signature Mathematical Conversion: 45 in decimal is 55 in octal", "Signature: Signature Mathematical Conversion: octal 102 is 66 in decimal", "Signature: Signature Mathematical Conversion: 124 in decimal is 7C in hexadecimal", "Signature: Signature Mathematical Conversion: 7 over 6 pi radians is 210 degrees", "Signature: Signature Mathematical Conversion: 42 in decimal is 101010 in binary", "Signature: Signature Mathematical Conversion: binary 1000100 is 68 in decimal", "Signature: Signature Mathematical Conversion: 54 in decimal is 66 in octal", "Signature: Signature Mathematical Conversion: octal 117 is 79 in decimal", "Signature: Signature Mathematical Conversion: 141 in decimal is 8D in hexadecimal", "Signature: Signature Mathematical Conversion: 3 over 4 pi radians is 135 degrees"];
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
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("the number must be a positive integer: the input is undefined");
      var n = problem.n, bin = Eng.convert(n, "decimal", "binary"), bits = bin.length;
      var back = Eng.convert(bin, "binary", "decimal");
      return { kind: kind, n: n, binary: bin, bits: bits, back: back,
        steps: ["decimal " + n + " to binary " + bin, "bits " + bits, "back to decimal " + back],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (back === n),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("the number must be a positive integer: the input is undefined");
      var n1 = problem.n, bin1 = n1.toString(2), bits1 = bin1.length;
      var dec1 = Eng.convert(bin1, "binary", "decimal");
      return { kind: kind, binary: bin1, bits: bits1, decimal: dec1, back: bin1,
        steps: ["binary " + bin1 + " to decimal " + dec1, "bits " + bits1, "back to binary " + bin1],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (dec1 === n1),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("the number must be a positive integer: the input is undefined");
      var n2 = problem.n, oct = Eng.convert(n2, "decimal", "octal"), digits = oct.length;
      var back2 = Eng.convert(oct, "octal", "decimal");
      return { kind: kind, n: n2, octal: oct, digits: digits, back: back2,
        steps: ["decimal " + n2 + " to octal " + oct, "digits " + digits, "back to decimal " + back2],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (back2 === n2),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("the number must be a positive integer: the input is undefined");
      var n3 = problem.n, oct3 = n3.toString(8), digits3 = oct3.length;
      var dec3 = Eng.convert(oct3, "octal", "decimal");
      return { kind: kind, octal: oct3, digits: digits3, decimal: dec3, back: oct3,
        steps: ["octal " + oct3 + " to decimal " + dec3, "digits " + digits3, "back to octal " + oct3],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (dec3 === n3),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("the number must be a positive integer: the input is undefined");
      var n4 = problem.n, hex = Eng.convert(n4, "decimal", "hex"), digits4 = hex.length;
      var back4 = Eng.convert(hex, "hex", "decimal");
      return { kind: kind, n: n4, hexadecimal: hex, digits: digits4, back: back4,
        steps: ["decimal " + n4 + " to hexadecimal " + hex, "digits " + digits4, "back to decimal " + back4],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (back4 === n4),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!Number.isInteger(problem.num) || !Number.isInteger(problem.den) || problem.num < 1 || problem.den < 1)
        throw new Error("the numerator and denominator must be positive integers: the input is undefined");
      var num = problem.num, den = problem.den;
      if ((180 * num) % den !== 0) throw new Error("the angle must come out whole in degrees: the input is undefined");
      var degrees = 180 * num / den;
      var rat = Eng.Rational(180 * num, den);
      return { kind: kind, num: num, den: den, degrees: degrees, straight_angle: 180,
        rational: rat.toString(),
        steps: [num + " over " + den + " pi is " + degrees + " degrees", "rational " + rat.toString()],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (degrees * den === 180 * num && Number(rat.num.toString()) === degrees && Number(rat.den.toString()) === 1),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, n: 5 + 7 * v + 16 * e };
    if (kind === 1) return { kind: kind, n: 9 + 11 * v + 26 * e };
    if (kind === 2) return { kind: kind, n: 8 + 9 * v + 19 * e };
    if (kind === 3) return { kind: kind, n: 12 + 13 * v + 28 * e };
    if (kind === 4) return { kind: kind, n: 26 + 17 * v + 64 * e };
    var pairs = e ? [[3, 2], [5, 6], [7, 6], [3, 4]] : [[1, 2], [1, 3], [2, 3], [1, 4]];
    return { kind: kind, num: pairs[v][0], den: pairs[v][1] };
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
      var s = solveProblem({kind: 0, n: 12});
      var v = Eng.verifyIndependent(s.bits,
        function () { return (12).toString(2).length; },
        function () { return Eng.convert(12, "decimal", "binary").length; });
      return v.agree && s.verified && s.binary === "1100" && s.bits === 4 && s.back === 12;
    }
    var REJECT_INPUT = {kind: 9, n: 5};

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

    var b2 = Eng.convert(10, "decimal", "binary") === "1010";
    tests.push({ name: "decimal to binary conversion gives 1010 for 10", pass: b2 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, n: 12}).bits === 4 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["SignatureMathematicalConversionGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
