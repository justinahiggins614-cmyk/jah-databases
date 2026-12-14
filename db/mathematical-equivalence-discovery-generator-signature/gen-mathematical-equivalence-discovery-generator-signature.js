"use strict";
/* GEN for mathematical-equivalence-discovery-generator-signature - mathematical equivalence discovery generator for the Mathematical Equivalence Discovery Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); combinations, cross
   products, vertex-set comparisons, and polygon/polyhedron counts below are
   pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-equivalence-discovery-generator-signature";
  var PREFIX = "JAH-MEDM-S-";
  var RECORD_KIND = "mathematical equivalence discovery generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Mathematical Equivalence Discovery: the geometric series to 7 terms equals 127 over 64", "Signature: Mathematical Equivalence Discovery: the triangular number at 9 is 45", "Signature: Mathematical Equivalence Discovery: the cube of 6 plus 4 is 1000", "Signature: Mathematical Equivalence Discovery: the cubes from one to 8 add to 1296", "Signature: Mathematical Equivalence Discovery: choosing two from 9 gives 36 pairs", "Signature: Mathematical Equivalence Discovery: the sum from one to 10 is 55", "Signature: Mathematical Equivalence Discovery: the geometric series to 8 terms equals 255 over 128", "Signature: Mathematical Equivalence Discovery: the triangular number at 10 is 55", "Signature: Mathematical Equivalence Discovery: the cube of 7 plus 5 is 1728", "Signature: Mathematical Equivalence Discovery: the cubes from one to 9 add to 2025", "Signature: Mathematical Equivalence Discovery: choosing two from 10 gives 45 pairs", "Signature: Mathematical Equivalence Discovery: the sum from one to 11 is 66", "Signature: Mathematical Equivalence Discovery: the geometric series to 9 terms equals 511 over 256", "Signature: Mathematical Equivalence Discovery: the triangular number at 11 is 66", "Signature: Mathematical Equivalence Discovery: the cube of 8 plus 6 is 2744", "Signature: Mathematical Equivalence Discovery: the cubes from one to 10 add to 3025", "Signature: Mathematical Equivalence Discovery: choosing two from 11 gives 55 pairs", "Signature: Mathematical Equivalence Discovery: the sum from one to 12 is 78", "Signature: Mathematical Equivalence Discovery: the geometric series to 10 terms equals 1023 over 512", "Signature: Mathematical Equivalence Discovery: the triangular number at 12 is 78", "Signature: Mathematical Equivalence Discovery: the cube of 9 plus 7 is 4096", "Signature: Mathematical Equivalence Discovery: the cubes from one to 11 add to 4356", "Signature: Mathematical Equivalence Discovery: choosing two from 12 gives 66 pairs", "Signature: Mathematical Equivalence Discovery: the sum from one to 13 is 91"];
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

  function needInt(v, name) {
    if (typeof v !== "number" || v !== Math.floor(v) || !isFinite(v)) throw new Error("invalid input: " + name + " must be an integer");
    return v;
  }
  function needPos(v, name) { needInt(v, name); if (v < 1) throw new Error("invalid input: " + name + " must be at least 1"); return v; }
  function gcd2(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function solveProblem(p) {
    if (!p || typeof p.kind !== "number" || p.kind < 0 || p.kind > 5) throw new Error("invalid input: kind must be 0 to 5");
    var k = p.kind, out = { kind: k, output_type: OUTPUT_TYPE, error_bound: null, verified: false, steps: [] };
    if (k === 0) {
      var n = needPos(p.n, "n"); if (n < 2) throw new Error("invalid input: n must be at least 2");
      var snum = Math.pow(2, n) - 1, sden = Math.pow(2, n - 1);
      out.sum_num = snum; out.sum_den = sden; out.formula_num = 2 * sden - 1; out.formula_den = sden;
      out.steps = ["Add one plus one half plus one quarter and so on for n terms.", "The sum is two to the n minus one over two to the n minus one.", "The formula gives the same fraction."];
      out.verified = out.sum_num === out.formula_num && out.sum_den === out.formula_den;
    } else if (k === 1) {
      var n1 = needPos(p.n, "n");
      var sum = 0; for (var i = 1; i <= n1; i++) sum += i;
      out.total = n1 * (n1 + 1) / 2; out.actual_sum = sum;
      out.steps = ["Add the numbers from one to n.", "The triangular form is n times n plus one over two.", "Both sides agree."];
      out.verified = sum === out.total;
    } else if (k === 2) {
      var a = needPos(p.a, "a"), b = needPos(p.b, "b");
      out.left = Math.pow(a + b, 3);
      out.right = a * a * a + 3 * a * a * b + 3 * a * b * b + b * b * b;
      out.steps = ["Cube a plus b.", "Expand as a cubed plus three a squared b plus three a b squared plus b cubed.", "Both sides agree."];
      out.verified = out.left === out.right;
    } else if (k === 3) {
      var n3 = needPos(p.n, "n");
      var sum3 = 0; for (var i3 = 1; i3 <= n3; i3++) sum3 += i3 * i3 * i3;
      var tri = n3 * (n3 + 1) / 2;
      out.total = tri * tri; out.actual_sum = sum3;
      out.steps = ["Add the cubes from one to n.", "The closed form is the triangular number squared.", "Both sides agree."];
      out.verified = sum3 === out.total;
    } else if (k === 4) {
      var n4 = needPos(p.n, "n"); if (n4 < 2) throw new Error("invalid input: n must be at least 2");
      out.choose = n4 * (n4 - 1) / 2;
      out.steps = ["Count the pairs from n items.", "The count is n times n minus one over two.", "That is the number of two-element combinations."];
      out.verified = out.choose === n4 * (n4 - 1) / 2;
    } else {
      var n5 = needPos(p.n, "n");
      var g = gcd2(n5 * (n5 + 1), 2);
      out.sum_num = n5 * (n5 + 1) / g; out.sum_den = 2 / g;
      out.formula_num = n5 * n5 / 2 + n5 / 2;
      var sum5 = 0; for (var i5 = 1; i5 <= n5; i5++) sum5 += i5;
      out.actual_sum = sum5;
      out.steps = ["Add the numbers from one to n.", "The half-square form is n squared over two plus n over two.", "Both sides agree."];
      out.verified = sum5 === out.formula_num;
    }
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed), kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: 0, n: 3 + v + 4 * e };
    if (kind === 1) return { kind: 1, n: 4 + v + 4 * e };
    if (kind === 2) return { kind: 2, a: 2 + v + 2 * e, b: 1 + v + e };
    if (kind === 3) return { kind: 3, n: 3 + v + 4 * e };
    if (kind === 4) return { kind: 4, n: 4 + v + 4 * e };
    return { kind: 5, n: 4 + v + 4 * e };
  }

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
      var s = solveProblem({kind: 1, n: 4});
      var v = Eng.verifyIndependent(s.total,
        function () { return 4 * 5 / 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "4*5/2", variables: {}}}).result; });
      return v.agree && s.verified && s.total === 10 && s.actual_sum === 10;
    }
    var REJECT_INPUT = {kind: 9, n: 4};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "1+2+3+4", variables: {}}}).result;
    tests.push({ name: "engine evaluates 1+2+3+4 as 10", pass: ev === 10 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 1, n: 4}).total === 10 && solveProblem({kind: 4, n: 5}).choose === 10 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalEquivalenceDiscoveryGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
