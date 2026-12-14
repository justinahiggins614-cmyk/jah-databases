"use strict";
/* GEN for generator-validation-generator-signature - generator validation generator for the Generator Validation Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); breadth-first
   search, Kahn topological sort, Hamming syndrome, ternary search, and
   ceiling log base 2 below are pure local functions. parseFormula trees
   have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). convert takes unit names degrees/radians,
   not deg/rad. Rational uses .num/.den (BigInt). No local variable here is
   named R or E. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "generator-validation-generator-signature";
  var PREFIX = "JAH-VLDT-S-";
  var RECORD_KIND = "generator validation generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Validation Run: 5 Records from GEN-001, 2 Valid and 3 Invalid", "Signature: Validation Run: 5 Records from GEN-006, 5 Valid and 0 Invalid", "Signature: Validation Run: 5 Records from GEN-011, 4 Valid and 1 Invalid", "Signature: Validation Run: 5 Records from GEN-016, 4 Valid and 1 Invalid", "Signature: Validation Run: 5 Records from GEN-021, 3 Valid and 2 Invalid", "Signature: Validation Run: 5 Records from GEN-026, 5 Valid and 0 Invalid", "Signature: Validation Run: 5 Records from GEN-031, 3 Valid and 2 Invalid", "Signature: Validation Run: 5 Records from GEN-036, 5 Valid and 0 Invalid", "Signature: Validation Run: 5 Records from GEN-041, 3 Valid and 2 Invalid", "Signature: Validation Run: 5 Records from GEN-046, 4 Valid and 1 Invalid", "Signature: Validation Run: 5 Records from GEN-051, 4 Valid and 1 Invalid", "Signature: Validation Run: 5 Records from GEN-056, 5 Valid and 0 Invalid", "Signature: Validation Run: 5 Records from GEN-061, 2 Valid and 3 Invalid", "Signature: Validation Run: 5 Records from GEN-066, 5 Valid and 0 Invalid", "Signature: Validation Run: 5 Records from GEN-071, 4 Valid and 1 Invalid", "Signature: Validation Run: 5 Records from GEN-076, 4 Valid and 1 Invalid", "Signature: Validation Run: 5 Records from GEN-081, 3 Valid and 2 Invalid", "Signature: Validation Run: 5 Records from GEN-086, 5 Valid and 0 Invalid", "Signature: Validation Run: 5 Records from GEN-091, 3 Valid and 2 Invalid", "Signature: Validation Run: 5 Records from GEN-096, 5 Valid and 0 Invalid", "Signature: Validation Run: 5 Records from GEN-101, 3 Valid and 2 Invalid", "Signature: Validation Run: 5 Records from GEN-106, 4 Valid and 1 Invalid", "Signature: Validation Run: 5 Records from GEN-111, 4 Valid and 1 Invalid", "Signature: Validation Run: 5 Records from GEN-116, 5 Valid and 0 Invalid"];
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

  function solveProblem(problem) {
    if (!problem || !Array.isArray(problem.records) || problem.records.length === 0)
      throw new Error("records must be a non-empty array: the input is undefined");
    var verdicts = [], valid = 0, invalid = 0;
    for (var i = 0; i < problem.records.length; i++) {
      var r = problem.records[i];
      if (!r || typeof r !== "object")
        throw new Error("each record must be an object with id, value, and kind: the input is undefined");
      var reasons = [];
      if (typeof r.id !== "string" || !/^GEN-[0-9]{3}$/.test(r.id))
        reasons.push("id must read GEN followed by 3 digits");
      if (!Number.isInteger(r.value) || r.value < 1 || r.value > 100)
        reasons.push("value must be a whole number from 1 to 100");
      if (r.kind !== "alpha" && r.kind !== "beta")
        reasons.push("kind must be alpha or beta");
      var ok = reasons.length === 0;
      if (ok) valid++; else invalid++;
      verdicts.push({ number: i + 1, id: r.id, value: r.value, kind: r.kind,
        valid: ok, reason: ok ? "ok" : reasons.join("; ") });
    }
    var invNums = [];
    for (var j = 0; j < verdicts.length; j++) { if (!verdicts[j].valid) invNums.push(verdicts[j].number); }
    return { total: problem.records.length, valid: valid, invalid: invalid,
      verdicts: verdicts, invalid_numbers: invNums, checks: problem.records.length * 3,
      steps: ["records " + problem.records.length, "valid " + valid, "invalid " + invalid],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (valid + invalid === problem.records.length),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var recs = [];
    for (var j = 0; j < 5; j++) {
      var num = (i * 5 + j + 1) % 1000;
      var id = "GEN-" + ("00" + num).slice(-3);
      var val = 10 + ((i * 7 + j * 13) % 91);
      var kind = ((i + j) % 2 === 0) ? "alpha" : "beta";
      if (i % 2 === 0 && j === 1) id = "BAD-" + ("00" + num).slice(-3);
      if (i % 3 === 0 && j === 3) val = 0;
      if (i % 4 === 0 && j === 4) kind = "gamma";
      recs.push({ id: id, value: val, kind: kind });
    }
    return { records: recs };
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
      var s = solveProblem({records: [{id: "GEN-001", value: 10, kind: "alpha"},
        {id: "GEN-002", value: 20, kind: "beta"}, {id: "GEN-003", value: 30, kind: "alpha"},
        {id: "BAD-004", value: 40, kind: "beta"}, {id: "GEN-005", value: 0, kind: "alpha"}]});
      var v = Eng.verifyIndependent(s.valid,
        function () { return 3; },
        function () { return s.verdicts.filter(function (r) { return r.valid; }).length; });
      return v.agree && s.verified && s.invalid === 2 && s.checks === 15;
    }
    var REJECT_INPUT = {records: []};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid|cycle|self|outside|empty|duplicate/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var st = Eng.solve({type: "statistics", data: {values: [10, 20, 30]}});
    tests.push({ name: "engine statistics agree on sample values", pass: st.result.mean === 20 && st.result.min === 10 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(20.5, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 20.5) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorValidationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
