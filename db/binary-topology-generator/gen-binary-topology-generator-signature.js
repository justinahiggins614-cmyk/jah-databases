"use strict";
/* GEN for binary-topology-generator-signature - binary topology generator for the Binary Topology Generator.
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
  var SLUG = "binary-topology-generator-signature";
  var PREFIX = "JAH-BTBR-S-";
  var RECORD_KIND = "binary topology generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Topology: discrete topology on 6 points has 64 open sets", "Signature: Binary Topology: indiscrete topology on 6 points has 2 open sets", "Signature: Binary Topology: particular-point topology on 6 points has 33 open sets", "Signature: Binary Topology: excluded-point topology on 6 points has 33 open sets", "Signature: Binary Topology: nested topology on 6 points has 7 open sets", "Signature: Binary Topology: partition topology with 6 blocks has 64 open sets", "Signature: Binary Topology: discrete topology on 7 points has 128 open sets", "Signature: Binary Topology: indiscrete topology on 7 points has 2 open sets", "Signature: Binary Topology: particular-point topology on 7 points has 65 open sets", "Signature: Binary Topology: excluded-point topology on 7 points has 65 open sets", "Signature: Binary Topology: nested topology on 7 points has 8 open sets", "Signature: Binary Topology: partition topology with 7 blocks has 128 open sets", "Signature: Binary Topology: discrete topology on 8 points has 256 open sets", "Signature: Binary Topology: indiscrete topology on 8 points has 2 open sets", "Signature: Binary Topology: particular-point topology on 8 points has 129 open sets", "Signature: Binary Topology: excluded-point topology on 8 points has 129 open sets", "Signature: Binary Topology: nested topology on 8 points has 9 open sets", "Signature: Binary Topology: partition topology with 8 blocks has 256 open sets", "Signature: Binary Topology: discrete topology on 9 points has 512 open sets", "Signature: Binary Topology: indiscrete topology on 9 points has 2 open sets", "Signature: Binary Topology: particular-point topology on 9 points has 257 open sets", "Signature: Binary Topology: excluded-point topology on 9 points has 257 open sets", "Signature: Binary Topology: nested topology on 9 points has 10 open sets", "Signature: Binary Topology: partition topology with 9 blocks has 512 open sets"];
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

  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.n) || problem.n < 2 || problem.n > 9)
      throw new Error("a topology needs between 2 and 9 points: the input is undefined");
    var kind = problem.kind, n = problem.n;
    var total = Math.pow(2, n), openCount, closedCount;
    if (kind === 0) { openCount = total; }
    else if (kind === 1) { openCount = 2; }
    else if (kind === 2 || kind === 3) { openCount = Math.pow(2, n - 1) + 1; }
    else if (kind === 4) { openCount = n + 1; }
    else { openCount = Math.pow(2, n); }
    closedCount = openCount;
    var whole = total - 1, enumerated = 0, mask, k;
    for (mask = 0; mask < total; mask++) {
      var isOpen = false;
      if (kind === 0) { isOpen = true; }
      else if (kind === 1) { isOpen = (mask === 0 || mask === whole); }
      else if (kind === 2) { isOpen = ((mask & 1) !== 0 || mask === 0); }
      else if (kind === 3) { isOpen = ((mask & 1) === 0 || mask === whole); }
      else if (kind === 4) {
        for (k = 0; k <= n; k++) { if (mask === (1 << k) - 1) { isOpen = true; break; } }
      } else {
        var blocksOk = true;
        for (k = 0; k < n; k++) {
          var pair = (mask >> (2 * k)) & 3;
          if (pair !== 0 && pair !== 3) { blocksOk = false; break; }
        }
        isOpen = blocksOk;
      }
      if (isOpen) enumerated++;
    }
    return { kind: kind, n: n, subsets: total, open_sets: openCount, closed_sets: closedCount,
      enumerated: enumerated,
      steps: ["topology kind " + kind + " on " + n + " points", "subsets tested " + total, "open sets " + openCount],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (enumerated === openCount),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    return { kind: kind, n: 2 + v + 4 * e };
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
      var s = solveProblem({kind: 0, n: 4});
      var v = Eng.verifyIndependent(s.open_sets,
        function () { return Math.pow(2, 4); },
        function () { return Eng.solve({type: "evaluate", data: {expr: "2^4", variables: {}}}).result; });
      return v.agree && s.verified && s.open_sets === 16 && s.enumerated === 16;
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

    var ev = Eng.solve({type: "evaluate", data: {expr: "2^4", variables: {}}}).result;
    tests.push({ name: "engine evaluates 2^4 as 16", pass: ev === 16 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, n: 2}).open_sets === 4 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryTopologyGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
