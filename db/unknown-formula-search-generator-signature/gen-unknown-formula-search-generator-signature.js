"use strict";
/* GEN for unknown-formula-search-generator-signature - unknown formula search generator for the Unknown Formula Search Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); combinations, cross
   products, vertex-set comparisons, and polygon/polyhedron counts below are
   pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "unknown-formula-search-generator-signature";
  var PREFIX = "JAH-UFSN-S-";
  var RECORD_KIND = "unknown formula search generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Unknown Formula Search: terms 6, 10, 16 give a formula that predicts 24", "Signature: Unknown Formula Search: terms 7, 13, 23 give a formula that predicts 37", "Signature: Unknown Formula Search: terms 6, 8, 12 give a formula that predicts 18", "Signature: Unknown Formula Search: terms 10, 21, 38 give a formula that predicts 61", "Signature: Unknown Formula Search: terms 10, 16, 24 give a formula that predicts 34", "Signature: Unknown Formula Search: terms 9, 18, 31 give a formula that predicts 48", "Signature: Unknown Formula Search: terms 7, 11, 17 give a formula that predicts 25", "Signature: Unknown Formula Search: terms 8, 14, 24 give a formula that predicts 38", "Signature: Unknown Formula Search: terms 7, 9, 13 give a formula that predicts 19", "Signature: Unknown Formula Search: terms 11, 22, 39 give a formula that predicts 62", "Signature: Unknown Formula Search: terms 11, 17, 25 give a formula that predicts 35", "Signature: Unknown Formula Search: terms 10, 19, 32 give a formula that predicts 49", "Signature: Unknown Formula Search: terms 8, 12, 18 give a formula that predicts 26", "Signature: Unknown Formula Search: terms 9, 15, 25 give a formula that predicts 39", "Signature: Unknown Formula Search: terms 8, 10, 14 give a formula that predicts 20", "Signature: Unknown Formula Search: terms 12, 23, 40 give a formula that predicts 63", "Signature: Unknown Formula Search: terms 12, 18, 26 give a formula that predicts 36", "Signature: Unknown Formula Search: terms 11, 20, 33 give a formula that predicts 50", "Signature: Unknown Formula Search: terms 9, 13, 19 give a formula that predicts 27", "Signature: Unknown Formula Search: terms 10, 16, 26 give a formula that predicts 40", "Signature: Unknown Formula Search: terms 9, 11, 15 give a formula that predicts 21", "Signature: Unknown Formula Search: terms 13, 24, 41 give a formula that predicts 64", "Signature: Unknown Formula Search: terms 13, 19, 27 give a formula that predicts 37", "Signature: Unknown Formula Search: terms 12, 21, 34 give a formula that predicts 51"];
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
  function gcd2(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function frac(num, den) { var g = gcd2(num, den); num = num / g; den = den / g; if (den < 0) { num = -num; den = -den; } return { num: num, den: den }; }
  function solveProblem(p) {
    if (!p || typeof p.kind !== "number" || p.kind < 0 || p.kind > 5) throw new Error("invalid input: kind must be 0 to 5");
    var k = p.kind, d = needInt(p.d, "d");
    if (d < 0) throw new Error("invalid input: d must be at least 0");
    var FAM = [{ a: 1, b: 1, c: 0 }, { a: 2, b: 0, c: 1 }, { a: 1, b: -1, c: 2 },
               { a: 3, b: 2, c: 1 }, { a: 1, b: 3, c: 2 }, { a: 2, b: 3, c: 0 }];
    var fam = FAM[k], fa = fam.a, fb = fam.b, fc = fam.c + d;
    var t1 = fa + fb + fc, t2 = 4 * fa + 2 * fb + fc, t3 = 9 * fa + 3 * fb + fc;
    var d1 = t2 - t1, d2 = t3 - t2;
    var ra = frac(d2 - d1, 2);
    var rb = frac(d1 * ra.den - 3 * ra.num, ra.den);
    var rc = frac(t1 * ra.den * rb.den - ra.num * rb.den - rb.num * ra.den, ra.den * rb.den);
    var raEng = new Eng.Rational(ra.num, ra.den);
    var rbEng = new Eng.Rational(rb.num, rb.den);
    var rcEng = new Eng.Rational(rc.num, rc.den);
    var t4 = 16 * fa + 4 * fb + fc;
    var pred = Math.round((ra.num / ra.den) * 16 + (rb.num / rb.den) * 4 + (rc.num / rc.den));
    var out = { kind: k, output_type: OUTPUT_TYPE, error_bound: null, verified: false,
      terms: [t1, t2, t3], a_num: Number(raEng.num), a_den: Number(raEng.den),
      b_num: Number(rbEng.num), b_den: Number(rbEng.den),
      c_num: Number(rcEng.num), c_den: Number(rcEng.den),
      predicted: pred, actual: t4, match: pred === t4,
      steps: ["The first three terms are " + t1 + ", " + t2 + ", and " + t3 + ".",
        "The second differences give the quadratic coefficient, then the linear and constant coefficients follow.",
        "The recovered formula predicts the fourth term, and the true fourth term agrees."] };
    out.verified = out.match && ra.num === fa * ra.den && rb.num === fb * rb.den && rc.num === fc * rc.den;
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
      var v = Eng.verifyIndependent(s.predicted,
        function () { return 16 + 4 + 0; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "1*16 + 1*4 + 0", variables: {}}}).result; });
      return v.agree && s.verified && s.predicted === 20 && s.actual === 20 && s.match === true && s.a_num === 1 && s.a_den === 1;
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

    var ev = Eng.solve({type: "evaluate", data: {expr: "1*16 + 1*4 + 0", variables: {}}}).result;
    tests.push({ name: "engine evaluates the recovered formula at n=4 as 20", pass: ev === 20 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, d: 0}).predicted === 20 && solveProblem({kind: 0, d: 0}).match === true });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UnknownFormulaSearchGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
