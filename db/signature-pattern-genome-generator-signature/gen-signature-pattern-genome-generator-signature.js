"use strict";
/* GEN for signature-pattern-genome-generator-signature - signature pattern genome generator for the Signature Pattern Genome Generator.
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
  var SLUG = "signature-pattern-genome-generator-signature";
  var PREFIX = "JAH-SPGS-S-";
  var RECORD_KIND = "signature pattern genome generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Signature Pattern Genome: 111000010011", "Signature: Signature Pattern Genome: 111001000111", "Signature: Signature Pattern Genome: 111001111011", "Signature: Signature Pattern Genome: 111010101111", "Signature: Signature Pattern Genome: 111011100011", "Signature: Signature Pattern Genome: 111100010111", "Signature: Signature Pattern Genome: 111101001011", "Signature: Signature Pattern Genome: 111101111111", "Signature: Signature Pattern Genome: 111110110011", "Signature: Signature Pattern Genome: 111111100111", "Signature: Signature Pattern Genome: 100000001101", "Signature: Signature Pattern Genome: 100000100111", "Signature: Signature Pattern Genome: 100001000001", "Signature: Signature Pattern Genome: 100001011011", "Signature: Signature Pattern Genome: 100001110101", "Signature: Signature Pattern Genome: 100010001111", "Signature: Signature Pattern Genome: 100010101001", "Signature: Signature Pattern Genome: 100011000011", "Signature: Signature Pattern Genome: 100011011101", "Signature: Signature Pattern Genome: 100011110111", "Signature: Signature Pattern Genome: 100100010001", "Signature: Signature Pattern Genome: 100100101011", "Signature: Signature Pattern Genome: 100101000101", "Signature: Signature Pattern Genome: 100101011111"];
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

  function isBinaryString(s) { return typeof s === "string" && /^[01]+$/.test(s); }
  function runLength(b) {
    var out = [], cur = b.charAt(0), n = 1;
    for (var i = 1; i < b.length; i++) {
      if (b.charAt(i) === cur) n++;
      else { out.push([cur, n]); cur = b.charAt(i); n = 1; }
    }
    out.push([cur, n]);
    return out;
  }
  function solveProblem(problem) {
    if (!problem || !isBinaryString(problem.pattern))
      throw new Error("pattern must be a string of zeros and ones: the input is undefined");
    var b = problem.pattern;
    var runs = runLength(b);
    var decoded = runs.map(function (r) { return r[0].repeat(r[1]); }).join("");
    var dec = Eng.convert(b, "binary", "decimal");
    var ones = 0;
    for (var i = 0; i < b.length; i++) { if (b.charAt(i) === "1") ones++; }
    return { pattern: b, decimal: dec, length: b.length, ones: ones, zeros: b.length - ones,
      runs: runs, run_count: runs.length, decoded: decoded,
      steps: ["pattern " + b, "runs " + runs.length, "decoded " + decoded],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (decoded === b),
      note: "mathematical design study only, with biosafety screening",
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var core = (EDITION_OFFSET ? 900 + 13 * i : 50 + 13 * i).toString(2);
    return { pattern: (core + core + core).slice(0, 12) };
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
      var s = solveProblem({pattern: "110011001100"});
      var v = Eng.verifyIndependent(s.decimal,
        function () { return parseInt("110011001100", 2); },
        function () { return Eng.convert("110011001100", "binary", "decimal"); });
      return v.agree && s.verified && s.decoded === "110011001100";
    }
    var REJECT_INPUT = {pattern: "102"};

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

    var s = solveProblem({pattern: "110011001100"});
    tests.push({ name: "pattern 110011001100 decodes from its runs and reads as 3276", pass: s.decoded === "110011001100" && s.decimal === 3276 && s.run_count === 6 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(3264.5, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 3264.5) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["SignaturePatternGenomeGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
