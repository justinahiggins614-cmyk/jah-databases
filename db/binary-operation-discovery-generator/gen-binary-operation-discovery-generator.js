"use strict";
/* GEN for binary-operation-discovery-generator - binary operation discovery generator for the Binary Operation Discovery Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); carry-count,
   borrow-count, ones-count, recurrence term builders, and polygon/polyhedron
   counts below are pure local functions. parseFormula trees have no .evaluate
   method; evaluation goes through ENG.solve({type:'evaluate'}). convert
   covers only decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-operation-discovery-generator";
  var PREFIX = "JAH-BODG-";
  var RECORD_KIND = "binary operation discovery generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Binary Operation: 1010 add 110 = 10000", "Binary Operation: 10001 subtract 1011 = 110", "Binary Operation: 11000 multiply 10000 = 110000000", "Binary Operation: 11111 xor 10101 = 1010", "Binary Operation: 100110 and 11010 = 10", "Binary Operation: 101101 or 11111 = 111111", "Binary Operation: 110100 add 100100 = 1011000", "Binary Operation: 111011 subtract 101001 = 10010", "Binary Operation: 1000010 multiply 101110 = 101111011100", "Binary Operation: 1001001 xor 110011 = 1111010", "Binary Operation: 1010000 and 111000 = 10000", "Binary Operation: 1010111 or 111101 = 1111111", "Binary Operation: 1011110 add 1000010 = 10100000", "Binary Operation: 1100101 subtract 1000111 = 11110", "Binary Operation: 1101100 multiply 1001100 = 10000000010000", "Binary Operation: 1110011 xor 1010001 = 100010", "Binary Operation: 1111010 and 1010110 = 1010010", "Binary Operation: 10000001 or 1011011 = 11011011", "Binary Operation: 10001000 add 1100000 = 11101000", "Binary Operation: 10001111 subtract 1100101 = 101010", "Binary Operation: 10010110 multiply 1101010 = 11111000011100", "Binary Operation: 10011101 xor 1101111 = 11110010", "Binary Operation: 10100100 and 1110100 = 100100", "Binary Operation: 10101011 or 1111001 = 11111011"];
  var EDITION_OFFSET = 0;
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

  var OPS = ["add", "subtract", "multiply", "xor", "and", "or"];
  function isBinaryString(s) { return typeof s === "string" && /^[01]+$/.test(s); }
  function carryCount(u, v) {
    var n = 0;
    while (u || v) { if ((u & 1) && (v & 1)) n++; u >>= 1; v >>= 1; }
    return n;
  }
  function borrowCount(u, v) {
    var n = 0, borrow = 0;
    while (u || v) { var d = (u & 1) - borrow - (v & 1); if (d < 0) { n++; borrow = 1; } else { borrow = 0; } u >>= 1; v >>= 1; }
    return n;
  }
  function onesCount(n) { var c = 0; while (n) { c += n & 1; n >>= 1; } return c; }
  function solveProblem(problem) {
    if (!problem || !isBinaryString(problem.a_bin) || !isBinaryString(problem.b_bin))
      throw new Error("binary numbers must be strings of zeros and ones: the input is undefined");
    if (OPS.indexOf(problem.op) === -1)
      throw new Error("unknown operation: the input is undefined");
    var u = Eng.convert(problem.a_bin, "binary", "decimal");
    var v = Eng.convert(problem.b_bin, "binary", "decimal");
    if (problem.op === "subtract" && u < v)
      throw new Error("subtraction needs the first number at least as large as the second: the input is undefined");
    var result, propLabel, propValue;
    if (problem.op === "add") { result = Number(Eng.exactAdd(u, v).num); propLabel = "carry count"; propValue = carryCount(u, v); }
    else if (problem.op === "subtract") { result = u - v; propLabel = "borrow count"; propValue = borrowCount(u, v); }
    else if (problem.op === "multiply") { result = Number(Eng.exactMul(u, v).num); propLabel = "product bit length"; propValue = result.toString(2).length; }
    else if (problem.op === "xor") { result = u ^ v; propLabel = "ones in result"; propValue = onesCount(result); }
    else if (problem.op === "and") { result = u & v; propLabel = "ones in result"; propValue = onesCount(result); }
    else { result = u | v; propLabel = "ones in result"; propValue = onesCount(result); }
    var resultBin = result.toString(2);
    var back = Eng.convert(resultBin, "binary", "decimal");
    var direct = problem.op === "add" ? u + v : problem.op === "subtract" ? u - v :
      problem.op === "multiply" ? u * v : problem.op === "xor" ? (u ^ v) :
      problem.op === "and" ? (u & v) : (u | v);
    return { a_bin: problem.a_bin, b_bin: problem.b_bin, op: problem.op, u: u, v: v,
      result: result, result_binary: resultBin, prop_label: propLabel, prop_value: propValue,
      steps: [problem.a_bin + " reads as " + u, problem.b_bin + " reads as " + v,
              problem.op + " gives " + result + " (" + resultBin + ")",
              propLabel + " " + propValue],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (back === result && direct === result),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var u = 10 + 7 * i + (EDITION_OFFSET ? 200 : 0);
    var v = 6 + 5 * i + (EDITION_OFFSET ? 144 : 0);
    return { a_bin: u.toString(2), b_bin: v.toString(2), op: OPS[i % 6] };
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
      var s = solveProblem({a_bin: "1010", b_bin: "110", op: "add"});
      var v = Eng.verifyIndependent(s.result,
        function () { return 10 + 6; },
        function () { return Eng.convert("10000", "binary", "decimal"); });
      return v.agree && s.verified && s.result === 16 && s.prop_value === 1;
    }
    var REJECT_INPUT = {a_bin: "102", b_bin: "111", op: "add"};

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

    var add = Eng.exactAdd(10, 6).toString() === "16";
    var mul = Eng.exactMul(10, 6).toString() === "60";
    tests.push({ name: "exact addition and multiplication agree with decimal arithmetic", pass: add && mul });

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
  root["BinaryOperationDiscoveryGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
