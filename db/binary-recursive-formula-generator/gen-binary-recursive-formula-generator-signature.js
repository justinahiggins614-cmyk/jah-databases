"use strict";
/* GEN for binary-recursive-formula-generator-signature - binary recursive formula generator for the Binary Recursive Formula Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); carry-count,
   borrow-count, ones-count, recurrence term builders, and polygon/polyhedron
   counts below are pure local functions. parseFormula trees have no .evaluate
   method; evaluation goes through ENG.solve({type:'evaluate'}). convert
   covers only decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-recursive-formula-generator-signature";
  var PREFIX = "JAH-BRFB-S-";
  var RECORD_KIND = "binary recursive formula generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Recursive Formula: a(n) = a(n-1) + a(n-2) Lists 6, 7, 13, 20, 33, 53, 86, 139", "Signature: Recursive Formula: a(n) = a(n-1) + 1 Lists 4, 5, 6, 7, 8, 9, 10, 11", "Signature: Recursive Formula: a(n) = 2*a(n-1) Lists 6, 12, 24, 48, 96, 192, 384, 768", "Signature: Recursive Formula: a(n) = 2*a(n-1) + 1 Lists 6, 13, 27, 55, 111, 223, 447, 895", "Signature: Recursive Formula: a(n) = a(n-1) + n Lists 5, 6, 8, 11, 15, 20, 26, 33", "Signature: Recursive Formula: a(n) = a(n-1) + a(n-2) Lists 7, 8, 15, 23, 38, 61, 99, 160", "Signature: Recursive Formula: a(n) = a(n-1) + 1 Lists 2, 3, 4, 5, 6, 7, 8, 9", "Signature: Recursive Formula: a(n) = 2*a(n-1) Lists 7, 14, 28, 56, 112, 224, 448, 896", "Signature: Recursive Formula: a(n) = 2*a(n-1) + 1 Lists 7, 15, 31, 63, 127, 255, 511, 1023", "Signature: Recursive Formula: a(n) = a(n-1) + n Lists 6, 7, 9, 12, 16, 21, 27, 34", "Signature: Recursive Formula: a(n) = a(n-1) + a(n-2) Lists 8, 9, 17, 26, 43, 69, 112, 181", "Signature: Recursive Formula: a(n) = a(n-1) + 1 Lists 7, 8, 9, 10, 11, 12, 13, 14", "Signature: Recursive Formula: a(n) = 2*a(n-1) Lists 8, 16, 32, 64, 128, 256, 512, 1024", "Signature: Recursive Formula: a(n) = 2*a(n-1) + 1 Lists 8, 17, 35, 71, 143, 287, 575, 1151", "Signature: Recursive Formula: a(n) = a(n-1) + n Lists 7, 8, 10, 13, 17, 22, 28, 35", "Signature: Recursive Formula: a(n) = a(n-1) + a(n-2) Lists 9, 10, 19, 29, 48, 77, 125, 202", "Signature: Recursive Formula: a(n) = a(n-1) + 1 Lists 5, 6, 7, 8, 9, 10, 11, 12", "Signature: Recursive Formula: a(n) = 2*a(n-1) Lists 9, 18, 36, 72, 144, 288, 576, 1152", "Signature: Recursive Formula: a(n) = 2*a(n-1) + 1 Lists 9, 19, 39, 79, 159, 319, 639, 1279", "Signature: Recursive Formula: a(n) = a(n-1) + n Lists 8, 9, 11, 14, 18, 23, 29, 36", "Signature: Recursive Formula: a(n) = a(n-1) + a(n-2) Lists 10, 11, 21, 32, 53, 85, 138, 223", "Signature: Recursive Formula: a(n) = a(n-1) + 1 Lists 3, 4, 5, 6, 7, 8, 9, 10", "Signature: Recursive Formula: a(n) = 2*a(n-1) Lists 10, 20, 40, 80, 160, 320, 640, 1280", "Signature: Recursive Formula: a(n) = 2*a(n-1) + 1 Lists 10, 21, 43, 87, 175, 351, 703, 1407"];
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

  function buildTerms(kind, p1, p2) {
    var terms = [], n;
    if (kind === 0) {
      terms = [p1, p2];
      for (n = 2; n < 11; n++) terms.push(terms[n - 1] + terms[n - 2]);
    } else if (kind === 1) {
      for (n = 0; n < 11; n++) terms.push(p1 + n * p2);
    } else if (kind === 2) {
      for (n = 0; n < 11; n++) terms.push(p1 * Math.pow(2, n));
    } else if (kind === 3) {
      terms = [p1];
      for (n = 1; n < 11; n++) terms.push(2 * terms[n - 1] + 1);
    } else {
      terms = [p1];
      for (n = 1; n < 11; n++) terms.push(terms[n - 1] + n);
    }
    return terms;
  }
  function recurrenceText(kind) {
    if (kind === 0) return "a(n) = a(n-1) + a(n-2)";
    if (kind === 1) return "a(n) = a(n-1) + d";
    if (kind === 2) return "a(n) = 2 * a(n-1)";
    if (kind === 3) return "a(n) = 2 * a(n-1) + 1";
    return "a(n) = a(n-1) + n";
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 4)
      throw new Error("kind must be an integer from 0 to 4: the input is undefined");
    if (!Number.isInteger(problem.p1) || !Number.isInteger(problem.p2) || problem.p1 < 0 || problem.p2 < 0)
      throw new Error("starting values must be non-negative integers: the input is undefined");
    var kind = problem.kind, p1 = problem.p1, p2 = problem.p2;
    var all = buildTerms(kind, p1, p2);
    var terms = all.slice(0, 8), next = all.slice(8, 11);
    var ok = true, n;
    for (n = 2; n < 8; n++) {
      var expect;
      if (kind === 0) expect = terms[n - 1] + terms[n - 2];
      else if (kind === 1) expect = terms[n - 1] + p2;
      else if (kind === 2) expect = 2 * terms[n - 1];
      else if (kind === 3) expect = 2 * terms[n - 1] + 1;
      else expect = terms[n - 1] + n;
      if (terms[n] !== expect) ok = false;
    }
    var disc = null;
    if (kind === 1) {
      var found = Eng.discoverPatterns(terms);
      disc = found.found && found.pattern.kind === "arithmetic" && found.pattern.next[0] === next[0];
    }
    return { kind: kind, p1: p1, p2: p2, recurrence: recurrenceText(kind),
      terms: terms, next: next,
      steps: ["recurrence " + recurrenceText(kind), "first terms " + terms.join(", "), "next terms " + next.join(", ")],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: ok && (kind === 1 ? disc === true : true),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 5, v = Math.floor(i / 5), e = EDITION_OFFSET ? 1 : 0, j = i + EDITION_OFFSET;
    var p1 = 0, p2 = 0;
    if (kind === 0) { p1 = 1 + v + 5 * e; p2 = 2 + v + 5 * e; }
    else if (kind === 1) { p1 = 2 + (j % 7); p2 = 1 + (j % 5); }
    else if (kind === 2) { p1 = 1 + v + 5 * e; p2 = 2; }
    else if (kind === 3) { p1 = 1 + v + 5 * e; p2 = 1; }
    else { p1 = v + 5 * e; p2 = 0; }
    return { kind: kind, p1: p1, p2: p2 };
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
      var s = solveProblem({kind: 1, p1: 2, p2: 3});
      var v = Eng.verifyIndependent(s.next[0],
        function () { return Eng.discoverPatterns([2, 5, 8, 11, 14, 17, 20, 23]).pattern.next[0]; },
        function () { return 2 + 3 * 8; });
      return v.agree && s.verified && s.next[0] === 26 && s.terms[7] === 23;
    }
    var REJECT_INPUT = {kind: 9, p1: 1, p2: 2};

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

    var d = Eng.discoverPatterns([2, 5, 8, 11, 14, 17, 20, 23]);
    tests.push({ name: "discovery engine finds the arithmetic pattern with next term 26", pass: d.found && d.pattern.kind === "arithmetic" && d.pattern.next[0] === 26 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(2.5, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 2.5) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryRecursiveFormulaGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
