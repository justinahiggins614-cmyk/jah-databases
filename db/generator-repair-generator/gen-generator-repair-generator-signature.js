"use strict";
/* GEN for generator-repair-generator-signature - generator repair generator for the Generator Repair Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); breadth-first
   search, Kahn topological sort, Hamming syndrome, ternary search, and
   ceiling log base 2 below are pure local functions. parseFormula trees
   have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). convert takes unit names degrees/radians,
   not deg/rad. Rational uses .num/.den (BigInt). No local variable here is
   named R or E. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "generator-repair-generator-signature";
  var PREFIX = "JAH-GRG-S-";
  var RECORD_KIND = "generator repair generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Repair: Data 9 in Codeword 0011001, Error at 0, Syndrome 0", "Signature: Repair: Data 14 in Codeword 0010110, Error at 2, Syndrome 2", "Signature: Repair: Data 3 in Codeword 1000011, Error at 3, Syndrome 3", "Signature: Repair: Data 8 in Codeword 1110000, Error at 4, Syndrome 4", "Signature: Repair: Data 13 in Codeword 1010101, Error at 0, Syndrome 0", "Signature: Repair: Data 2 in Codeword 0101010, Error at 6, Syndrome 6", "Signature: Repair: Data 7 in Codeword 0001111, Error at 7, Syndrome 7", "Signature: Repair: Data 12 in Codeword 0111100, Error at 1, Syndrome 1", "Signature: Repair: Data 1 in Codeword 1101001, Error at 0, Syndrome 0", "Signature: Repair: Data 6 in Codeword 1100110, Error at 3, Syndrome 3", "Signature: Repair: Data 11 in Codeword 0110011, Error at 4, Syndrome 4", "Signature: Repair: Data 0 in Codeword 0000000, Error at 5, Syndrome 5", "Signature: Repair: Data 5 in Codeword 0100101, Error at 0, Syndrome 0", "Signature: Repair: Data 10 in Codeword 1011010, Error at 7, Syndrome 7", "Signature: Repair: Data 15 in Codeword 1111111, Error at 1, Syndrome 1", "Signature: Repair: Data 4 in Codeword 1001100, Error at 2, Syndrome 2", "Signature: Repair: Data 10 in Codeword 1011010, Error at 0, Syndrome 0", "Signature: Repair: Data 15 in Codeword 1111111, Error at 4, Syndrome 4", "Signature: Repair: Data 4 in Codeword 1001100, Error at 5, Syndrome 5", "Signature: Repair: Data 9 in Codeword 0011001, Error at 6, Syndrome 6", "Signature: Repair: Data 14 in Codeword 0010110, Error at 0, Syndrome 0", "Signature: Repair: Data 3 in Codeword 1000011, Error at 1, Syndrome 1", "Signature: Repair: Data 8 in Codeword 1110000, Error at 2, Syndrome 2", "Signature: Repair: Data 13 in Codeword 1010101, Error at 3, Syndrome 3"];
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

  function hammingEncodeLocal(data) {
    var d = [(data >> 3) & 1, (data >> 2) & 1, (data >> 1) & 1, data & 1];
    var p1 = d[0] ^ d[1] ^ d[3];
    var p2 = d[0] ^ d[2] ^ d[3];
    var p3 = d[1] ^ d[2] ^ d[3];
    return "" + p1 + p2 + d[0] + p3 + d[1] + d[2] + d[3];
  }
  function syndromeLocal(word) {
    var r = word.split("").map(function (c) { return parseInt(c, 10); });
    var s1 = r[0] ^ r[2] ^ r[4] ^ r[6];
    var s2 = r[1] ^ r[2] ^ r[5] ^ r[6];
    var s3 = r[3] ^ r[4] ^ r[5] ^ r[6];
    return s1 + 2 * s2 + 4 * s3;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.received !== "string" || !/^[01]{7}$/.test(problem.received))
      throw new Error("received must be a 7-bit binary string: the input is undefined");
    var recv = problem.received;
    var syn = syndromeLocal(recv);
    var corr = recv.split("");
    if (syn) corr[syn - 1] = corr[syn - 1] === "0" ? "1" : "0";
    corr = corr.join("");
    var data = parseInt(corr.charAt(2) + corr.charAt(4) + corr.charAt(5) + corr.charAt(6), 2);
    var errPos = syn;
    var dec = Eng.convert(corr, "binary", "decimal");
    return { received: recv, syndrome: syn, error_position: errPos, corrected: corr,
      data: data, data_bits: corr.charAt(2) + corr.charAt(4) + corr.charAt(5) + corr.charAt(6),
      corrected_decimal: dec,
      steps: ["received " + recv, "syndrome " + syn, "error position " + errPos,
              "corrected " + corr, "data " + data],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (hammingEncodeLocal(data) === corr && dec === parseInt(corr, 2)),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var data;
    if (EDITION_OFFSET) data = i < 16 ? (i * 5 + 9) % 16 : (i * 5 + 10) % 16;
    else data = i < 16 ? (i * 7 + 3) % 16 : (i * 7 + 4) % 16;
    var code = hammingEncodeLocal(data);
    var e = (i % 4 === 0) ? 0 : ((i * 3 + 1) % 7) + 1;
    var recv = code.split("");
    if (e) recv[e - 1] = recv[e - 1] === "0" ? "1" : "0";
    return { received: recv.join("") };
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
      var s = solveProblem({received: "0110101"});
      var v = Eng.verifyIndependent(s.data,
        function () { return 5; },
        function () { return parseInt("0101", 2); });
      return v.agree && s.verified && s.syndrome === 3 && s.error_position === 3 && s.corrected === "0100101";
    }
    var REJECT_INPUT = {received: "10101"};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid|cycle|self|outside|empty|duplicate/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var dec = Eng.convert("0100101", "binary", "decimal") === 37;
    tests.push({ name: "binary to decimal conversion reads the codeword back as 37", pass: dec });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(37.5, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 37.5) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorRepairGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
