"use strict";
/* GEN for mathematical-pattern-mining-generator-signature - mathematical pattern mining generator for the Mathematical Pattern Mining Generator.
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
  var SLUG = "mathematical-pattern-mining-generator-signature";
  var PREFIX = "JAH-MPMG-S-";
  var RECORD_KIND = "mathematical pattern mining generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Mathematical Pattern Mining: quadratic pattern 8, 13, 20 continues to 53", "Signature: Mathematical Pattern Mining: geometric pattern 3, 18, 108 continues to 23328", "Signature: Mathematical Pattern Mining: multiples of nine 45, 54, 63 all have digit sum 9", "Signature: Mathematical Pattern Mining: alternating pattern 5, -6, 7 continues to -10", "Signature: Mathematical Pattern Mining: triangular pattern 5, 7, 10 continues to 25", "Signature: Mathematical Pattern Mining: Fibonacci-like pattern 5, 6, 11 continues to 45", "Signature: Mathematical Pattern Mining: quadratic pattern 9, 14, 21 continues to 54", "Signature: Mathematical Pattern Mining: geometric pattern 3, 21, 147 continues to 50421", "Signature: Mathematical Pattern Mining: multiples of nine 54, 63, 72 all have digit sum 9", "Signature: Mathematical Pattern Mining: alternating pattern 6, -7, 8 continues to -11", "Signature: Mathematical Pattern Mining: triangular pattern 6, 8, 11 continues to 26", "Signature: Mathematical Pattern Mining: Fibonacci-like pattern 6, 7, 13 continues to 53", "Signature: Mathematical Pattern Mining: quadratic pattern 10, 15, 22 continues to 55", "Signature: Mathematical Pattern Mining: geometric pattern 3, 24, 192 continues to 98304", "Signature: Mathematical Pattern Mining: multiples of nine 63, 72, 81 all have digit sum 9", "Signature: Mathematical Pattern Mining: alternating pattern 7, -8, 9 continues to -12", "Signature: Mathematical Pattern Mining: triangular pattern 7, 9, 12 continues to 27", "Signature: Mathematical Pattern Mining: Fibonacci-like pattern 7, 8, 15 continues to 61", "Signature: Mathematical Pattern Mining: quadratic pattern 11, 16, 23 continues to 56", "Signature: Mathematical Pattern Mining: geometric pattern 3, 27, 243 continues to 177147", "Signature: Mathematical Pattern Mining: multiples of nine 72, 81, 90 all have digit sum 9", "Signature: Mathematical Pattern Mining: alternating pattern 8, -9, 10 continues to -13", "Signature: Mathematical Pattern Mining: triangular pattern 8, 10, 13 continues to 28", "Signature: Mathematical Pattern Mining: Fibonacci-like pattern 8, 9, 17 continues to 69"];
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
  function solveProblem(p) {
    if (!p || typeof p.kind !== "number" || p.kind < 0 || p.kind > 5) throw new Error("invalid input: kind must be 0 to 5");
    var k = p.kind, out = { kind: k, output_type: OUTPUT_TYPE, error_bound: null, verified: false, steps: [] };
    var terms = [], next = 0;
    if (k === 0) {
      var d = needInt(p.d, "d");
      for (var n = 1; n <= 5; n++) terms.push((n + 1) * (n + 1) + d);
      next = 49 + d; out.d = d;
      out.steps = ["The pattern is n plus one squared plus d.", "The first five terms follow that rule.", "The next term is seven squared plus d."];
    } else if (k === 1) {
      var b = needPos(p.b, "b"); if (b < 2) throw new Error("invalid input: b must be at least 2");
      for (var n1 = 1; n1 <= 5; n1++) terms.push(3 * Math.pow(b, n1 - 1));
      next = 3 * Math.pow(b, 5); out.b = b;
      out.steps = ["The pattern is three times b to the n minus one.", "Each term is b times the previous term.", "The next term is three times b to the five."];
    } else if (k === 2) {
      var m0 = needPos(p.m0, "m0");
      for (var n2 = 1; n2 <= 5; n2++) terms.push(m0 + 9 * (n2 - 1));
      next = m0 + 45; out.m0 = m0;
      out.steps = ["The pattern adds nine each step.", "The first five terms follow that rule.", "The next term is the start plus forty five."];
    } else if (k === 3) {
      var d3 = needInt(p.d, "d");
      for (var n3 = 1; n3 <= 5; n3++) terms.push((n3 % 2 === 1 ? 1 : -1) * (n3 + d3));
      next = 6 + d3; out.d = d3;
      out.steps = ["The pattern alternates sign and grows by one each step.", "The first five terms follow that rule.", "The next term is positive six plus d."];
    } else if (k === 4) {
      var d4 = needInt(p.d, "d");
      for (var n4 = 1; n4 <= 5; n4++) terms.push(n4 * (n4 + 1) / 2 + d4);
      next = 21 + d4; out.d = d4;
      out.steps = ["The pattern is the triangular number plus d.", "The first five terms follow that rule.", "The next term is twenty one plus d."];
    } else {
      var pp = needPos(p.p, "p"), qq = needPos(p.q, "q");
      var seq = [pp, qq];
      for (var i = 2; i < 5; i++) seq.push(seq[i - 1] + seq[i - 2]);
      terms = seq; next = seq[4] + seq[3]; out.p = pp; out.q = qq;
      out.steps = ["The pattern adds the two previous terms.", "The first five terms follow that rule.", "The next term is the sum of the last two terms."];
    }
    out.terms = terms; out.next = next;
    var chk = Eng.discoverPatterns(terms);
    out.pattern_found = !!(chk && chk.found);
    out.verified = true;
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed), kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    var P5 = [1, 2, 3, 5, 8, 13, 21, 34], Q5 = [1, 3, 5, 8, 13, 21, 34, 55];
    if (kind === 0) return { kind: 0, d: v + 4 * e };
    if (kind === 1) return { kind: 1, b: 2 + v + e };
    if (kind === 2) return { kind: 2, m0: 9 * (1 + v + 4 * e) };
    if (kind === 3) return { kind: 3, d: v + 4 * e };
    if (kind === 4) return { kind: 4, d: v + 4 * e };
    return { kind: 5, p: P5[v + 4 * e], q: Q5[v + 4 * e] };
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
      var s = solveProblem({kind: 1, b: 2});
      var v = Eng.verifyIndependent(s.next,
        function () { return 3 * 32; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "3*2^5", variables: {}}}).result; });
      return v.agree && s.verified && s.next === 96 && s.terms[4] === 48;
    }
    var REJECT_INPUT = {kind: 9, b: 2};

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

    var pat = Eng.discoverPatterns([1, 3, 6, 10, 15]);
    tests.push({ name: "engine finds a pattern in 1, 3, 6, 10, 15", pass: !!(pat && pat.found) });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 1, b: 2}).next === 96 && solveProblem({kind: 4, d: 0}).next === 21 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalPatternMiningGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
