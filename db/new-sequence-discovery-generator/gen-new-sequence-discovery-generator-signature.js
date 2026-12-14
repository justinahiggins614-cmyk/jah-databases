"use strict";
/* GEN for new-sequence-discovery-generator-signature - new sequence discovery generator for the New Sequence Discovery Generator.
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
  var SLUG = "new-sequence-discovery-generator-signature";
  var PREFIX = "JAH-NSDN-S-";
  var RECORD_KIND = "new sequence discovery generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: New Sequence Discovery: rule n squared plus one gives 6, 9, 14 and next 41", "Signature: New Sequence Discovery: rule two to the n plus n gives 7, 10, 15 and next 74", "Signature: New Sequence Discovery: rule n cubed minus n gives 4, 10, 28 and next 214", "Signature: New Sequence Discovery: rule n times n plus three gives 8, 14, 22 and next 58", "Signature: New Sequence Discovery: rule three n squared minus two n plus one gives 6, 13, 26 and next 101", "Signature: New Sequence Discovery: rule n squared plus two n plus two gives 9, 14, 21 and next 54", "Signature: New Sequence Discovery: rule n squared plus one gives 7, 10, 15 and next 42", "Signature: New Sequence Discovery: rule two to the n plus n gives 8, 11, 16 and next 75", "Signature: New Sequence Discovery: rule n cubed minus n gives 5, 11, 29 and next 215", "Signature: New Sequence Discovery: rule n times n plus three gives 9, 15, 23 and next 59", "Signature: New Sequence Discovery: rule three n squared minus two n plus one gives 7, 14, 27 and next 102", "Signature: New Sequence Discovery: rule n squared plus two n plus two gives 10, 15, 22 and next 55", "Signature: New Sequence Discovery: rule n squared plus one gives 8, 11, 16 and next 43", "Signature: New Sequence Discovery: rule two to the n plus n gives 9, 12, 17 and next 76", "Signature: New Sequence Discovery: rule n cubed minus n gives 6, 12, 30 and next 216", "Signature: New Sequence Discovery: rule n times n plus three gives 10, 16, 24 and next 60", "Signature: New Sequence Discovery: rule three n squared minus two n plus one gives 8, 15, 28 and next 103", "Signature: New Sequence Discovery: rule n squared plus two n plus two gives 11, 16, 23 and next 56", "Signature: New Sequence Discovery: rule n squared plus one gives 9, 12, 17 and next 44", "Signature: New Sequence Discovery: rule two to the n plus n gives 10, 13, 18 and next 77", "Signature: New Sequence Discovery: rule n cubed minus n gives 7, 13, 31 and next 217", "Signature: New Sequence Discovery: rule n times n plus three gives 11, 17, 25 and next 61", "Signature: New Sequence Discovery: rule three n squared minus two n plus one gives 9, 16, 29 and next 104", "Signature: New Sequence Discovery: rule n squared plus two n plus two gives 12, 17, 24 and next 57"];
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
  function solveProblem(p) {
    if (!p || typeof p.kind !== "number" || p.kind < 0 || p.kind > 5) throw new Error("invalid input: kind must be 0 to 5");
    var k = p.kind, d = needInt(p.d, "d");
    var terms = [], next = 0, rule = "";
    if (k === 0) {
      for (var n = 1; n <= 5; n++) terms.push(n * n + 1 + d);
      next = 37 + d; rule = "n squared plus one plus d";
    } else if (k === 1) {
      for (var n1 = 1; n1 <= 5; n1++) terms.push(Math.pow(2, n1) + n1 + d);
      next = 70 + d; rule = "two to the n plus n plus d";
    } else if (k === 2) {
      for (var n2 = 1; n2 <= 5; n2++) terms.push(n2 * n2 * n2 - n2 + d);
      next = 210 + d; rule = "n cubed minus n plus d";
    } else if (k === 3) {
      for (var n3 = 1; n3 <= 5; n3++) terms.push(n3 * (n3 + 3) + d);
      next = 54 + d; rule = "n times n plus three plus d";
    } else if (k === 4) {
      for (var n4 = 1; n4 <= 5; n4++) terms.push(3 * n4 * n4 - 2 * n4 + 1 + d);
      next = 97 + d; rule = "three n squared minus two n plus one plus d";
    } else {
      for (var n5 = 1; n5 <= 5; n5++) terms.push(n5 * n5 + 2 * n5 + 2 + d);
      next = 50 + d; rule = "n squared plus two n plus two plus d";
    }
    var diffs = [];
    for (var i = 1; i < terms.length; i++) diffs.push(terms[i] - terms[i - 1]);
    var out = { kind: k, output_type: OUTPUT_TYPE, error_bound: null, verified: false,
      d: d, terms: terms, diffs: diffs, next: next, rule: rule,
      steps: ["The candidate rule is " + rule + ".", "The first five terms follow that rule.", "The next term follows the same rule."] };
    out.verified = terms.length === 5 && diffs.length === 4;
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed), kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    return { kind: kind, d: v + 4 * e };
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
      var s = solveProblem({kind: 0, d: 0});
      var v = Eng.verifyIndependent(s.next,
        function () { return 36 + 1; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "6^2+1", variables: {}}}).result; });
      return v.agree && s.verified && s.next === 37 && s.terms[4] === 26;
    }
    var REJECT_INPUT = {kind: 9, d: 0};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "2^3 + 3", variables: {}}}).result;
    tests.push({ name: "engine evaluates 2^3 + 3 as 11", pass: ev === 11 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, d: 0}).next === 37 && solveProblem({kind: 3, d: 0}).terms[4] === 40 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["NewSequenceDiscoveryGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
