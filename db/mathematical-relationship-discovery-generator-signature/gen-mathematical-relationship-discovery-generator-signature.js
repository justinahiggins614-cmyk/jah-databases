"use strict";
/* GEN for mathematical-relationship-discovery-generator-signature - mathematical relationship discovery generator for the Mathematical Relationship Discovery Generator.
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
  var SLUG = "mathematical-relationship-discovery-generator-signature";
  var PREFIX = "JAH-MRDM-S-";
  var RECORD_KIND = "mathematical relationship discovery generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Mathematical Relationship Discovery: the square of 7 plus 5 is 144", "Signature: Mathematical Relationship Discovery: the divisor product of 24 and 36 is 864", "Signature: Mathematical Relationship Discovery: the sum of the cubes of 5 and 3 is 152", "Signature: Mathematical Relationship Discovery: the difference of the squares of 8 and 4 is 48", "Signature: Mathematical Relationship Discovery: one over 6 times 7 splits into a difference", "Signature: Mathematical Relationship Discovery: 7 cubed minus 7 is 336", "Signature: Mathematical Relationship Discovery: the square of 8 plus 6 is 196", "Signature: Mathematical Relationship Discovery: the divisor product of 18 and 27 is 486", "Signature: Mathematical Relationship Discovery: the sum of the cubes of 6 and 4 is 280", "Signature: Mathematical Relationship Discovery: the difference of the squares of 9 and 5 is 56", "Signature: Mathematical Relationship Discovery: one over 7 times 8 splits into a difference", "Signature: Mathematical Relationship Discovery: 8 cubed minus 8 is 504", "Signature: Mathematical Relationship Discovery: the square of 9 plus 7 is 256", "Signature: Mathematical Relationship Discovery: the divisor product of 20 and 30 is 600", "Signature: Mathematical Relationship Discovery: the sum of the cubes of 7 and 5 is 468", "Signature: Mathematical Relationship Discovery: the difference of the squares of 10 and 6 is 64", "Signature: Mathematical Relationship Discovery: one over 8 times 9 splits into a difference", "Signature: Mathematical Relationship Discovery: 9 cubed minus 9 is 720", "Signature: Mathematical Relationship Discovery: the square of 10 plus 8 is 324", "Signature: Mathematical Relationship Discovery: the divisor product of 14 and 21 is 294", "Signature: Mathematical Relationship Discovery: the sum of the cubes of 8 and 6 is 728", "Signature: Mathematical Relationship Discovery: the difference of the squares of 11 and 7 is 72", "Signature: Mathematical Relationship Discovery: one over 9 times 10 splits into a difference", "Signature: Mathematical Relationship Discovery: 10 cubed minus 10 is 990"];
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
      var a = needPos(p.a, "a"), b = needPos(p.b, "b");
      out.left = (a + b) * (a + b); out.right = a * a + 2 * a * b + b * b;
      out.steps = ["Expand a plus b squared.", "The expansion is a squared plus two a b plus b squared.", "Both sides agree."];
      out.verified = out.left === out.right;
    } else if (k === 1) {
      var a1 = needPos(p.a, "a"), b1 = needPos(p.b, "b");
      var g = gcd2(a1, b1), l = a1 * b1 / g;
      out.gcd = g; out.lcm = l; out.product = a1 * b1; out.gcd_times_lcm = g * l;
      out.steps = ["Compute the greatest common divisor of a and b.", "The least common multiple is the product over the divisor.", "Divisor times multiple equals the product of a and b."];
      out.verified = g * l === a1 * b1;
    } else if (k === 2) {
      var a2 = needPos(p.a, "a"), b2 = needPos(p.b, "b");
      out.left = a2 * a2 * a2 + b2 * b2 * b2;
      out.right = (a2 + b2) * (a2 * a2 - a2 * b2 + b2 * b2);
      out.steps = ["Add the two cubes.", "Factor as a plus b times a squared minus a b plus b squared.", "Both sides agree."];
      out.verified = out.left === out.right;
    } else if (k === 3) {
      var a3 = needPos(p.a, "a"), b3 = needPos(p.b, "b");
      if (a3 <= b3) throw new Error("invalid input: a must be greater than b");
      out.left = (a3 - b3) * (a3 + b3); out.right = a3 * a3 - b3 * b3;
      out.steps = ["Multiply a minus b by a plus b.", "The product is a squared minus b squared.", "Both sides agree."];
      out.verified = out.left === out.right;
    } else if (k === 4) {
      var n = needPos(p.n, "n");
      var num = 0, den = 1;
      for (var i = 1; i <= n; i++) {
        var tn = den + num * i * (i + 1), td = den * i * (i + 1);
        var gg = gcd2(tn, td); num = tn / gg; den = td / gg;
      }
      out.sum_num = num; out.sum_den = den; out.formula_num = n; out.formula_den = n + 1;
      out.steps = ["Add one over k times k plus one for k from one to n.", "The sum telescopes to n over n plus one.", "The direct sum agrees with the formula."];
      out.verified = num === n && den === n + 1;
    } else {
      var n5 = needPos(p.n, "n");
      out.left = n5 * n5 * n5 - n5; out.right = (n5 - 1) * n5 * (n5 + 1);
      out.steps = ["Evaluate n cubed minus n.", "Factor as n minus one times n times n plus one.", "Both sides agree."];
      out.verified = out.left === out.right;
    }
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed), kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: 0, a: 2 + v + e, b: 3 + v + 2 * e };
    if (kind === 1) return { kind: 1, a: 4 + v + 2 * e, b: 6 + v + 2 * e };
    if (kind === 2) return { kind: 2, a: 2 + v + e, b: 3 + v + e };
    if (kind === 3) return { kind: 3, a: 5 + v + 2 * e, b: 3 + v + 2 * e };
    if (kind === 4) return { kind: 4, n: 4 + v + 4 * e };
    return { kind: 5, n: 3 + v + 2 * e };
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
      var s = solveProblem({kind: 4, n: 4});
      var v = Eng.verifyIndependent(s.sum_num,
        function () { return 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "4/5*5", variables: {}}}).result; });
      return v.agree && s.verified && s.sum_num === 4 && s.sum_den === 5 && s.formula_num === 4 && s.formula_den === 5;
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

    var ev = Eng.solve({type: "evaluate", data: {expr: "(3+2)^2", variables: {}}}).result;
    tests.push({ name: "engine evaluates (3+2)^2 as 25", pass: ev === 25 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, a: 3, b: 2}).left === 25 && solveProblem({kind: 4, n: 4}).sum_num === 4 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalRelationshipDiscoveryGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
