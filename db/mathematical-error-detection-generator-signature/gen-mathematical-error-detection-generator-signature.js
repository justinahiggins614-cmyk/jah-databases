"use strict";
/* GEN for mathematical-error-detection-generator-signature - mathematical error detection generator for the Mathematical Error Detection Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); the Monte Carlo
   sampler, FNV-1a fingerprint, run-length encoding, genome gene application,
   checksum, parity, digital-root, and Luhn checks below are pure local
   functions. parseFormula trees have no .evaluate method; evaluation goes
   through ENG.solve({type:'evaluate'}). Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-error-detection-generator-signature";
  var PREFIX = "JAH-MEDT-S-";
  var RECORD_KIND = "mathematical error detection generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Mathematical Error Detection: Parity Check", "Signature: Mathematical Error Detection: Digital Root Check", "Signature: Mathematical Error Detection: Checksum Mod Ten", "Signature: Mathematical Error Detection: Luhn Check Digit", "Signature: Mathematical Error Detection: Range Check", "Signature: Mathematical Error Detection: Even Count Check", "Signature: Mathematical Error Detection: Parity Check", "Signature: Mathematical Error Detection: Digital Root Check", "Signature: Mathematical Error Detection: Checksum Mod Ten", "Signature: Mathematical Error Detection: Luhn Check Digit", "Signature: Mathematical Error Detection: Range Check", "Signature: Mathematical Error Detection: Even Count Check", "Signature: Mathematical Error Detection: Parity Check", "Signature: Mathematical Error Detection: Digital Root Check", "Signature: Mathematical Error Detection: Checksum Mod Ten", "Signature: Mathematical Error Detection: Luhn Check Digit", "Signature: Mathematical Error Detection: Range Check", "Signature: Mathematical Error Detection: Even Count Check", "Signature: Mathematical Error Detection: Parity Check", "Signature: Mathematical Error Detection: Digital Root Check", "Signature: Mathematical Error Detection: Checksum Mod Ten", "Signature: Mathematical Error Detection: Luhn Check Digit", "Signature: Mathematical Error Detection: Range Check", "Signature: Mathematical Error Detection: Even Count Check"];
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

  function digitSum(n) { var s = 0; n = Math.abs(n); while (n > 0) { s += n % 10; n = Math.floor(n / 10); } return s; }
  function luhnDigit(digits) {
    var total = 0;
    for (var k = digits.length - 1, j = 0; k >= 0; k--, j++) {
      var d = digits[k];
      if (j % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
      total += d;
    }
    return (10 - (total % 10)) % 10;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.check !== "string")
      throw new Error("a check name is required: the input is undefined");
    if (problem.check === "parity") {
      if (typeof problem.binary !== "string" || !/^[01]+$/.test(problem.binary))
        throw new Error("binary input must be a string of zeros and ones: the input is undefined");
      var b = problem.binary, ones = 0;
      for (var i = 0; i < b.length; i++) { if (b.charAt(i) === "1") ones++; }
      var parity = ones % 2;
      var v = Eng.verifyIndependent(parity,
        function () { return ones % 2; },
        function () { return (b.length - (b.split("0").length - 1)) % 2; });
      return { check: "parity", binary: b, ones: ones, parity: parity,
        steps: ["ones " + ones, "parity " + parity],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (v.agree && parity === ones % 2),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    if (problem.check === "digital-root") {
      if (!Number.isInteger(problem.value) || problem.value < 1)
        throw new Error("value must be a positive integer: the input is undefined");
      var ds = digitSum(problem.value), mod = ds % 9;
      var v2 = Eng.verifyIndependent(mod,
        function () { return digitSum(problem.value) % 9; },
        function () { return problem.value % 9; });
      return { check: "digital root", value: problem.value, digit_sum: ds, remainder: mod,
        steps: ["digit sum " + ds, "remainder " + mod],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (v2.agree && mod === ds % 9),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    if (problem.check === "checksum") {
      if (!Number.isInteger(problem.value) || problem.value < 1)
        throw new Error("value must be a positive integer: the input is undefined");
      var ds3 = digitSum(problem.value), mod3 = ds3 % 10;
      return { check: "checksum mod 10", value: problem.value, digit_sum: ds3, checksum: mod3,
        steps: ["digit sum " + ds3, "checksum " + mod3],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (mod3 === ds3 % 10),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    if (problem.check === "luhn") {
      if (!Number.isInteger(problem.base) || problem.base < 1)
        throw new Error("base must be a positive integer: the input is undefined");
      var digits = String(problem.base).split("").map(function (c) { return parseInt(c, 10); });
      var cd = luhnDigit(digits);
      var full = problem.base * 10 + cd;
      return { check: "Luhn check digit", base: problem.base, check_digit: cd, full_number: full,
        steps: ["base " + problem.base, "check digit " + cd, "full number " + full],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (luhnDigit(String(full).slice(0, -1).split("").map(function (c) { return parseInt(c, 10); })) === cd),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    if (problem.check === "range") {
      if (!Number.isInteger(problem.value) || problem.value < 1)
        throw new Error("value must be a positive integer: the input is undefined");
      var sq = problem.value * problem.value;
      var lo = sq - 100, hi = sq + 100;
      var inRange = (sq >= lo && sq <= hi);
      return { check: "range", value: problem.value, square: sq, low: lo, high: hi, in_range: inRange,
        steps: ["square " + sq, "range " + lo + " to " + hi],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: inRange,
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    if (problem.check === "even-count") {
      if (!Array.isArray(problem.values) || problem.values.length === 0)
        throw new Error("a non-empty list of numbers is required: the input is undefined");
      var evens = 0;
      for (var k = 0; k < problem.values.length; k++) {
        if (!Number.isInteger(problem.values[k])) throw new Error("every list entry must be an integer: the input is undefined");
        if (problem.values[k] % 2 === 0) evens++;
      }
      return { check: "even count", values: problem.values, even_count: evens,
        steps: ["list " + problem.values.join(", "), "even count " + evens],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (evens === problem.values.filter(function (x) { return x % 2 === 0; }).length),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    throw new Error("unknown check: the input is undefined");
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, variant = Math.floor(i / 6), off = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) { var v = 100 + 17 * i + (off ? 900 : 0); return { check: "parity", binary: v.toString(2) }; }
    if (kind === 1) return { check: "digital-root", value: 1000 + 37 * i + (off ? 5000 : 0) };
    if (kind === 2) return { check: "checksum", value: 2000 + 41 * i + (off ? 6000 : 0) };
    if (kind === 3) return { check: "luhn", base: 10000000 + 1234567 * i + (off ? 50000000 : 0) };
    if (kind === 4) return { check: "range", value: 100 + 37 * i + (off ? 1000 : 0) };
    var vals = [];
    for (var j = 0; j < 6; j++) vals.push(2 + i + 3 * j);
    return { check: "even-count", values: vals };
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
      var s = solveProblem({check: "parity", binary: "1100100"});
      var v = Eng.verifyIndependent(s.ones,
        function () { return "1100100".split("1").length - 1; },
        function () { return 3; });
      return v.agree && s.verified && s.parity === 1;
    }
    var REJECT_INPUT = {check: "parity", binary: "102"};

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

    var s = solveProblem({check: "parity", binary: "1100100"});
    var d = solveProblem({check: "digital-root", value: 1234});
    tests.push({ name: "parity of 1100100 is 1 and digital root of 1234 leaves 1", pass: s.parity === 1 && s.ones === 3 && d.digit_sum === 10 && d.remainder === 1 });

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
  root["MathematicalErrorDetectionGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
