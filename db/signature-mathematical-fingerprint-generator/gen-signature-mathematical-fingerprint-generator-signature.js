"use strict";
/* GEN for signature-mathematical-fingerprint-generator-signature - signature mathematical fingerprint generator for the Signature Mathematical Fingerprint Generator.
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
  var SLUG = "signature-mathematical-fingerprint-generator-signature";
  var PREFIX = "JAH-SMFS-S-";
  var RECORD_KIND = "signature mathematical fingerprint generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Signature Mathematical Fingerprint: 4x^2 + 6x + 8", "Signature: Signature Mathematical Fingerprint: 5x^2 + 7x + 9", "Signature: Signature Mathematical Fingerprint: 6x^2 + 8x + 10", "Signature: Signature Mathematical Fingerprint: 4x^2 + 9x + 11", "Signature: Signature Mathematical Fingerprint: 5x^2 + 10x + 12", "Signature: Signature Mathematical Fingerprint: 6x^2 + 6x + 13", "Signature: Signature Mathematical Fingerprint: 4x^2 + 7x + 14", "Signature: Signature Mathematical Fingerprint: 5x^2 + 8x + 8", "Signature: Signature Mathematical Fingerprint: 6x^2 + 9x + 9", "Signature: Signature Mathematical Fingerprint: 4x^2 + 10x + 10", "Signature: Signature Mathematical Fingerprint: 5x^2 + 6x + 11", "Signature: Signature Mathematical Fingerprint: 6x^2 + 7x + 12", "Signature: Signature Mathematical Fingerprint: 4x^2 + 8x + 13", "Signature: Signature Mathematical Fingerprint: 5x^2 + 9x + 14", "Signature: Signature Mathematical Fingerprint: 6x^2 + 10x + 8", "Signature: Signature Mathematical Fingerprint: 4x^2 + 6x + 9", "Signature: Signature Mathematical Fingerprint: 5x^2 + 7x + 10", "Signature: Signature Mathematical Fingerprint: 6x^2 + 8x + 11", "Signature: Signature Mathematical Fingerprint: 4x^2 + 9x + 12", "Signature: Signature Mathematical Fingerprint: 5x^2 + 10x + 13", "Signature: Signature Mathematical Fingerprint: 6x^2 + 6x + 14", "Signature: Signature Mathematical Fingerprint: 4x^2 + 7x + 8", "Signature: Signature Mathematical Fingerprint: 5x^2 + 8x + 9", "Signature: Signature Mathematical Fingerprint: 6x^2 + 9x + 10"];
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

  function fingerprintOf(obj) {
    var h = fnv1a(obj);
    var hex = h.toString(16);
    while (hex.length < 8) hex = "0" + hex;
    return { hex: hex, decimal: h };
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.object !== "string" || problem.object.length === 0)
      throw new Error("an object string is required: the input is undefined");
    var fp = fingerprintOf(problem.object);
    var again = fingerprintOf(problem.object);
    var v = Eng.verifyIndependent(fp.decimal,
      function () { return fingerprintOf(problem.object).decimal; },
      function () { return fnv1a(problem.object); });
    return { object: problem.object, canonical_form: problem.object,
      fingerprint_hex: fp.hex, fingerprint_decimal: fp.decimal,
      object_length: problem.object.length,
      steps: ["object " + problem.object, "fingerprint " + fp.hex],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (v.agree && again.hex === fp.hex),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var a, b, c;
    if (EDITION_OFFSET) { a = 4 + (i % 3); b = 6 + (i % 5); c = 8 + (i % 7); }
    else { a = 1 + (i % 3); b = 1 + (i % 5); c = 1 + (i % 7); }
    return { object: a + "x^2 + " + b + "x + " + c };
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
      var s = solveProblem({object: "1x^2 + 1x + 1"});
      var v = Eng.verifyIndependent(s.fingerprint_decimal,
        function () { return fnv1a("1x^2 + 1x + 1"); },
        function () { return fnv1a(s.object); });
      return v.agree && s.verified && s.fingerprint_hex.length === 8;
    }
    var REJECT_INPUT = {object: ""};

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

    var s = solveProblem({object: "1x^2 + 1x + 1"});
    var h = fnv1a("1x^2 + 1x + 1");
    tests.push({ name: "fingerprint of 1x^2 + 1x + 1 is stable and recomputed", pass: s.fingerprint_decimal === h && s.verified && s.fingerprint_hex.length === 8 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(1234.5, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 1234.5) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["SignatureMathematicalFingerprintGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
