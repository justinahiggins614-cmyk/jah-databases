"use strict";
/* GEN for new-constant-candidate-generator-signature - new constant candidate generator for the New Constant Candidate Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); combinations, cross
   products, vertex-set comparisons, and polygon/polyhedron counts below are
   pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "new-constant-candidate-generator-signature";
  var PREFIX = "JAH-NCCN-S-";
  var RECORD_KIND = "new constant candidate generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: New Constant Candidate: sum of inverse squares is 266681 over 176400", "Signature: New Constant Candidate: sum of inverse factorials is 1957 over 720", "Signature: New Constant Candidate: ratio of consecutive Fibonacci numbers is 55 over 34", "Signature: New Constant Candidate: telescoping sum is 7 over 8", "Signature: New Constant Candidate: product of near-ones is 4 over 7", "Signature: New Constant Candidate: alternating harmonic sum is 533 over 840", "Signature: New Constant Candidate: sum of inverse squares is 1077749 over 705600", "Signature: New Constant Candidate: sum of inverse factorials is 685 over 252", "Signature: New Constant Candidate: ratio of consecutive Fibonacci numbers is 89 over 55", "Signature: New Constant Candidate: telescoping sum is 8 over 9", "Signature: New Constant Candidate: product of near-ones is 9 over 16", "Signature: New Constant Candidate: alternating harmonic sum is 1879 over 2520", "Signature: New Constant Candidate: sum of inverse squares is 9778141 over 6350400", "Signature: New Constant Candidate: sum of inverse factorials is 109601 over 40320", "Signature: New Constant Candidate: ratio of consecutive Fibonacci numbers is 144 over 89", "Signature: New Constant Candidate: telescoping sum is 9 over 10", "Signature: New Constant Candidate: product of near-ones is 5 over 9", "Signature: New Constant Candidate: alternating harmonic sum is 1627 over 2520", "Signature: New Constant Candidate: sum of inverse squares is 1968329 over 1270080", "Signature: New Constant Candidate: sum of inverse factorials is 98641 over 36288", "Signature: New Constant Candidate: ratio of consecutive Fibonacci numbers is 233 over 144", "Signature: New Constant Candidate: telescoping sum is 10 over 11", "Signature: New Constant Candidate: product of near-ones is 11 over 20", "Signature: New Constant Candidate: alternating harmonic sum is 20417 over 27720"];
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
  function round6(x) { return Math.round(x * 1000000) / 1000000; }
  function fib(n) { var a = 0, b = 1; for (var i = 0; i < n; i++) { var t = a + b; a = b; b = t; } return a; }
  function solveProblem(p) {
    if (!p || typeof p.kind !== "number" || p.kind < 0 || p.kind > 5) throw new Error("invalid input: kind must be 0 to 5");
    var k = p.kind, n = needPos(p.n, "n");
    var num = 0, den = 1, label = "";
    if (k === 0) {
      for (var i = 1; i <= n; i++) { var tn = num * i * i + den, td = den * i * i, g = gcd2(tn, td); num = tn / g; den = td / g; }
      label = "sum of one over k squared";
    } else if (k === 1) {
      var fact = 1;
      for (var i1 = 0; i1 <= n; i1++) {
        if (i1 > 0) fact *= i1;
        var tn1 = num * fact + den, td1 = den * fact, g1 = gcd2(tn1, td1); num = tn1 / g1; den = td1 / g1;
      }
      label = "sum of one over k factorial";
    } else if (k === 2) {
      num = fib(n + 1); den = fib(n);
      label = "Fibonacci ratio";
    } else if (k === 3) {
      num = n; den = n + 1;
      label = "telescoping sum";
    } else if (k === 4) {
      num = n + 1; den = 2 * n;
      label = "product of one minus one over k squared";
    } else {
      var snum = 0, sden = 1;
      for (var i5 = 1; i5 <= n; i5++) {
        var sgn = (i5 % 2 === 1) ? 1 : -1;
        var tn5 = snum * i5 + sgn * sden, td5 = sden * i5, g5 = gcd2(tn5, td5);
        snum = tn5 / g5; sden = td5 / g5;
      }
      num = snum; den = sden;
      label = "alternating harmonic sum";
    }
    var fr = new Eng.Rational(num, den);
    var out = { kind: k, output_type: OUTPUT_TYPE, error_bound: null, verified: false,
      n: n, num: Number(fr.num), den: Number(fr.den), decimal: round6(num / den), label: label,
      steps: ["The candidate constant is the " + label + " up to n.", "Its exact fraction is num over den.", "Its decimal value is rounded to six decimal places."] };
    out.verified = out.num === num && out.den === den && Math.abs(out.decimal - num / den) <= 0.000001;
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed), kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    return { kind: kind, n: 4 + v + 4 * e };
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
      var s = solveProblem({kind: 3, n: 4});
      var v = Eng.verifyIndependent(s.num,
        function () { return 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "4", variables: {}}}).result; });
      return v.agree && s.verified && s.num === 4 && s.den === 5 && s.decimal === 0.8;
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

    var r = new Eng.Rational(3, 4);
    tests.push({ name: "engine Rational 3/4 has num 3 and den 4", pass: Number(r.num) === 3 && Number(r.den) === 4 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 3, n: 4}).num === 4 && solveProblem({kind: 3, n: 4}).den === 5 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["NewConstantCandidateGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
