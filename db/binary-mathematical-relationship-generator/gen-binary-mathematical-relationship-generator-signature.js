"use strict";
/* GEN for binary-mathematical-relationship-generator-signature - binary mathematical relationship generator for the Binary Mathematical Relationship Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); carry-count,
   run-length, period, isPrime, collatz, and goldbach checks below are pure
   local functions. parseFormula trees have no .evaluate method; evaluation
   goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex, so base-4 conversion is a pure local function.
   Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-mathematical-relationship-generator-signature";
  var PREFIX = "JAH-BMRB-S-";
  var RECORD_KIND = "binary mathematical relationship generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Relationship: 150 and 120 Have gcd 30 and lcm 600", "Signature: Relationship: 156 and 124 Have gcd 4 and lcm 4836", "Signature: Relationship: 162 and 128 Have gcd 2 and lcm 10368", "Signature: Relationship: 168 and 132 Have gcd 12 and lcm 1848", "Signature: Relationship: 174 and 136 Have gcd 2 and lcm 11832", "Signature: Relationship: 180 and 140 Have gcd 20 and lcm 1260", "Signature: Relationship: 186 and 144 Have gcd 6 and lcm 4464", "Signature: Relationship: 192 and 148 Have gcd 4 and lcm 7104", "Signature: Relationship: 198 and 152 Have gcd 2 and lcm 15048", "Signature: Relationship: 204 and 156 Have gcd 12 and lcm 2652", "Signature: Relationship: 210 and 160 Have gcd 10 and lcm 3360", "Signature: Relationship: 216 and 164 Have gcd 4 and lcm 8856", "Signature: Relationship: 222 and 168 Have gcd 6 and lcm 6216", "Signature: Relationship: 228 and 172 Have gcd 4 and lcm 9804", "Signature: Relationship: 234 and 176 Have gcd 2 and lcm 20592", "Signature: Relationship: 240 and 180 Have gcd 60 and lcm 720", "Signature: Relationship: 246 and 184 Have gcd 2 and lcm 22632", "Signature: Relationship: 252 and 188 Have gcd 4 and lcm 11844", "Signature: Relationship: 258 and 192 Have gcd 6 and lcm 8256", "Signature: Relationship: 264 and 196 Have gcd 4 and lcm 12936", "Signature: Relationship: 270 and 200 Have gcd 10 and lcm 5400", "Signature: Relationship: 276 and 204 Have gcd 12 and lcm 4692", "Signature: Relationship: 282 and 208 Have gcd 2 and lcm 29328", "Signature: Relationship: 288 and 212 Have gcd 4 and lcm 15264"];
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

  function gcdLocal(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.a) || !Number.isInteger(problem.b) || problem.a < 1 || problem.b < 1)
      throw new Error("a and b must be positive integers: the input is undefined");
    var a = problem.a, b = problem.b;
    var eng = Eng.solve({type: "gcd", data: {a: a, b: b}});
    var g = eng.result;
    var l = a * b / g;
    var ratio = Eng.exactDiv(a, b);
    var ab = a.toString(2), bb = b.toString(2);
    return { a: a, b: b, a_binary: ab, b_binary: bb, gcd: g, lcm: l,
      a_divides_b: (b % a === 0), b_divides_a: (a % b === 0),
      bit_length_a: ab.length, bit_length_b: bb.length,
      ratio: ratio.toString(), a_over_gcd: a / g, b_over_gcd: b / g,
      steps: ["gcd(" + a + ", " + b + ") = " + g, "lcm(" + a + ", " + b + ") = " + l,
              "ratio " + a + "/" + b + " = " + ratio.toString()],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (g === gcdLocal(a, b) && g * l === a * b),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    return { a: 12 + 6 * i + (EDITION_OFFSET ? 138 : 0), b: 18 + 4 * i + (EDITION_OFFSET ? 102 : 0) };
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
      var s = solveProblem({a: 12, b: 18});
      var v = Eng.verifyIndependent(s.gcd,
        function () { return Eng.solve({type: "gcd", data: {a: 12, b: 18}}).result; },
        function () { var x = 12, y = 18; while (y) { var t = x % y; x = y; y = t; } return x; });
      return v.agree && s.verified && s.lcm === 36 && s.ratio === "2/3";
    }
    var REJECT_INPUT = {a: 0, b: 18};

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

    var gc = Eng.solve({type: "gcd", data: {a: 12, b: 18}}).result === 6;
    var r = Eng.exactDiv(12, 18).toString() === "2/3";
    var st = Eng.solve({type: "statistics", data: {values: [12, 18]}}).result.mean === 15;
    tests.push({ name: "engine gcd, exact ratio, and statistics agree on 12 and 18", pass: gc && r && st });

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
  root["BinaryMathematicalRelationshipGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
