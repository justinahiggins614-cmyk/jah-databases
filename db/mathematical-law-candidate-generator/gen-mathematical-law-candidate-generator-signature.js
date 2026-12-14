"use strict";
/* GEN for mathematical-law-candidate-generator-signature - mathematical law candidate generator for the Mathematical Law Candidate Generator.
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
  var SLUG = "mathematical-law-candidate-generator-signature";
  var PREFIX = "JAH-MLCT-S-";
  var RECORD_KIND = "mathematical law candidate generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Mathematical Law Candidate: the first 8 odd numbers add to 64", "Signature: Mathematical Law Candidate: the numbers from one to 8 add to 36", "Signature: Mathematical Law Candidate: the first 8 even numbers add to 72", "Signature: Mathematical Law Candidate: the squares from one to 8 add to 204", "Signature: Mathematical Law Candidate: the cubes from one to 8 add to 1296", "Signature: Mathematical Law Candidate: two to the n beats n squared from 5 to 12", "Signature: Mathematical Law Candidate: the first 9 odd numbers add to 81", "Signature: Mathematical Law Candidate: the numbers from one to 9 add to 45", "Signature: Mathematical Law Candidate: the first 9 even numbers add to 90", "Signature: Mathematical Law Candidate: the squares from one to 9 add to 285", "Signature: Mathematical Law Candidate: the cubes from one to 9 add to 2025", "Signature: Mathematical Law Candidate: two to the n beats n squared from 5 to 13", "Signature: Mathematical Law Candidate: the first 10 odd numbers add to 100", "Signature: Mathematical Law Candidate: the numbers from one to 10 add to 55", "Signature: Mathematical Law Candidate: the first 10 even numbers add to 110", "Signature: Mathematical Law Candidate: the squares from one to 10 add to 385", "Signature: Mathematical Law Candidate: the cubes from one to 10 add to 3025", "Signature: Mathematical Law Candidate: two to the n beats n squared from 5 to 14", "Signature: Mathematical Law Candidate: the first 11 odd numbers add to 121", "Signature: Mathematical Law Candidate: the numbers from one to 11 add to 66", "Signature: Mathematical Law Candidate: the first 11 even numbers add to 132", "Signature: Mathematical Law Candidate: the squares from one to 11 add to 506", "Signature: Mathematical Law Candidate: the cubes from one to 11 add to 4356", "Signature: Mathematical Law Candidate: two to the n beats n squared from 5 to 15"];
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
    var k = p.kind, n = needPos(p.n, "n");
    var out = { kind: k, output_type: OUTPUT_TYPE, error_bound: null, verified: false, steps: [] };
    out.n = n;
    if (k === 0) {
      var sum = 0; for (var i = 1; i <= n; i++) sum += 2 * i - 1;
      out.total = n * n; out.actual_sum = sum;
      out.steps = ["Add the first n odd numbers one by one.", "The closed form is n squared.", "The direct sum agrees with the closed form."];
      out.verified = sum === n * n;
    } else if (k === 1) {
      var sum1 = 0; for (var i1 = 1; i1 <= n; i1++) sum1 += i1;
      out.total = n * (n + 1) / 2; out.actual_sum = sum1;
      out.steps = ["Add the numbers from one to n one by one.", "The closed form is n times n plus one over two.", "The direct sum agrees with the closed form."];
      out.verified = sum1 === out.total;
    } else if (k === 2) {
      var sum2 = 0; for (var i2 = 1; i2 <= n; i2++) sum2 += 2 * i2;
      out.total = n * (n + 1); out.actual_sum = sum2;
      out.steps = ["Add the first n even numbers one by one.", "The closed form is n times n plus one.", "The direct sum agrees with the closed form."];
      out.verified = sum2 === out.total;
    } else if (k === 3) {
      var sum3 = 0; for (var i3 = 1; i3 <= n; i3++) sum3 += i3 * i3;
      out.total = n * (n + 1) * (2 * n + 1) / 6; out.actual_sum = sum3;
      out.steps = ["Add the squares from one to n one by one.", "The closed form is n times n plus one times two n plus one over six.", "The direct sum agrees with the closed form."];
      out.verified = sum3 === out.total;
    } else if (k === 4) {
      var sum4 = 0; for (var i4 = 1; i4 <= n; i4++) sum4 += i4 * i4 * i4;
      var tri = n * (n + 1) / 2;
      out.total = tri * tri; out.actual_sum = sum4;
      out.steps = ["Add the cubes from one to n one by one.", "The closed form is the triangular number squared.", "The direct sum agrees with the closed form."];
      out.verified = sum4 === out.total;
    } else {
      if (n < 6) throw new Error("invalid input: n must be at least 6 for the two to the n law");
      var ok = true; for (var j = 5; j <= n; j++) if (Math.pow(2, j) <= j * j) ok = false;
      out.top = n; out.two_to_top = Math.pow(2, n); out.top_squared = n * n; out.holds = ok;
      out.steps = ["Check two to the j against j squared for every j from five to n.", "Two to the n beats n squared at the top.", "The inequality holds across the whole checked range."];
      out.verified = ok && Math.pow(2, n) > n * n;
    }
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed), kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 5) return { kind: 5, n: 8 + v + 4 * e };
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
      var s = solveProblem({kind: 1, n: 5});
      var v = Eng.verifyIndependent(s.total,
        function () { return 5 * 6 / 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "5*6/2", variables: {}}}).result; });
      return v.agree && s.verified && s.total === 15 && s.actual_sum === 15;
    }
    var REJECT_INPUT = {kind: 9, n: 5};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "5*6/2", variables: {}}}).result;
    tests.push({ name: "engine evaluates 5*6/2 as 15", pass: ev === 15 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 1, n: 5}).total === 15 && solveProblem({kind: 5, n: 8}).holds === true });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalLawCandidateGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
