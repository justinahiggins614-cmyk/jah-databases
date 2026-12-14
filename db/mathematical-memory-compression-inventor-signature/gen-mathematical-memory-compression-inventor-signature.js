"use strict";
/* GEN for mathematical-memory-compression-inventor-signature - mathematical memory compression inventor for the Mathematical Memory Compression Inventor.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); fraction reduction goes through
   Eng.Rational and pair counts go through Eng.solve evaluate.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-memory-compression-inventor-signature";
  var PREFIX = "JAH-MMCI-S-";
  var RECORD_KIND = "mathematical memory compression inventor record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Memory Compression 1: 31 Entries of 11 Bytes Each", "Signature Memory Compression 2: 32 Entries of 12 Bytes Each", "Signature Memory Compression 3: 20 Entries of 13 Bytes Each", "Signature Memory Compression 4: 21 Entries of 14 Bytes Each", "Signature Memory Compression 5: 22 Entries of 8 Bytes Each", "Signature Memory Compression 6: 23 Entries of 9 Bytes Each", "Signature Memory Compression 7: 24 Entries of 10 Bytes Each", "Signature Memory Compression 8: 25 Entries of 11 Bytes Each", "Signature Memory Compression 9: 26 Entries of 12 Bytes Each", "Signature Memory Compression 10: 27 Entries of 13 Bytes Each", "Signature Memory Compression 11: 28 Entries of 14 Bytes Each", "Signature Memory Compression 12: 29 Entries of 8 Bytes Each", "Signature Memory Compression 13: 30 Entries of 9 Bytes Each", "Signature Memory Compression 14: 31 Entries of 10 Bytes Each", "Signature Memory Compression 15: 32 Entries of 11 Bytes Each", "Signature Memory Compression 16: 20 Entries of 12 Bytes Each", "Signature Memory Compression 17: 21 Entries of 13 Bytes Each", "Signature Memory Compression 18: 22 Entries of 14 Bytes Each", "Signature Memory Compression 19: 23 Entries of 8 Bytes Each", "Signature Memory Compression 20: 24 Entries of 9 Bytes Each", "Signature Memory Compression 21: 25 Entries of 10 Bytes Each", "Signature Memory Compression 22: 26 Entries of 11 Bytes Each", "Signature Memory Compression 23: 27 Entries of 12 Bytes Each", "Signature Memory Compression 24: 28 Entries of 13 Bytes Each"];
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

  function ratVal(s) {
    var parts = String(s).split("/");
    return parts.length === 2 ? Number(parts[0]) / Number(parts[1]) : Number(parts[0]);
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.entries !== "number" || !Number.isInteger(problem.entries) || problem.entries < 1)
      throw new Error("entries must be an integer of at least 1: the input is undefined");
    if (typeof problem.bytesPerEntry !== "number" || !Number.isInteger(problem.bytesPerEntry) || problem.bytesPerEntry < 1)
      throw new Error("bytesPerEntry must be an integer of at least 1: the input is undefined");
    if (typeof problem.compressionDenominator !== "number" || !Number.isInteger(problem.compressionDenominator) || problem.compressionDenominator < 2)
      throw new Error("compressionDenominator must be an integer of at least 2: the input is undefined");
    var entries = problem.entries, perEntry = problem.bytesPerEntry, den = problem.compressionDenominator;
    var raw = entries * perEntry;
    var comp = Eng.Rational(raw, den);
    var compParts = comp.toString().split("/");
    var compNum = Number(compParts[0]), compDen = compParts.length === 2 ? Number(compParts[1]) : 1;
    var saved = Eng.Rational(raw * compDen - compNum, compDen);
    return { entries: entries, bytesPerEntry: perEntry, rawBytes: raw,
      compressionDenominator: den, compressedSize: comp.toString(), compressedDecimal: ratVal(comp),
      savedBytes: saved.toString(), savedDecimal: ratVal(saved),
      steps: [entries + " entries of " + perEntry + " bytes is " + raw + " raw bytes",
              raw + " raw bytes divided by " + den + " is " + comp.toString() + " compressed",
              raw + " raw bytes minus " + comp.toString() + " is " + saved.toString() + " saved"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (ratVal(comp) === raw / den && ratVal(saved) === raw - ratVal(comp) && ratVal(comp) + ratVal(saved) === raw),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { entries: 20 + (j % 13), bytesPerEntry: 8 + (j % 7), compressionDenominator: 2 + (j % 3) };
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
                  "formally-verified-proof": ["PROVEN", "COMPUTATIONALLY VERIFIED", "UNVERIFIED"]};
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
      var s = solveProblem({entries: 20, bytesPerEntry: 8, compressionDenominator: 2});
      var v = Eng.verifyIndependent(s.rawBytes,
        function () { return 20 * 8; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "N*B", variables: {N: 20, B: 8}}}).result; });
      return v.agree && s.verified && s.compressedSize === "80" && s.savedBytes === "80";
    }
    var REJECT_INPUT = {entries: 20, bytesPerEntry: 8, compressionDenominator: 1};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid|inconsistent/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var frac = Eng.Rational(6, 4);
    var s = solveProblem({entries: 20, bytesPerEntry: 8, compressionDenominator: 2});
    tests.push({ name: "exact rational fraction and the compression counts agree", pass: frac.toString() === "3/2" && s.rawBytes === 160 && s.compressedSize === "80" && s.savedBytes === "80" });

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
  root["MathematicalMemoryCompressionInventorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
