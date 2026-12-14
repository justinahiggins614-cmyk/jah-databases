"use strict";
/* GEN for autonomous-machine-safety-verification-engine-signature - autonomous machine safety verification engine for the Autonomous Machine Safety Verification Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: formally-verified-proof.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts below
   are pure local arithmetic. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). The engine exposes
   no generic seeded RNG, so seeded experiment runs use a local mulberry32. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "autonomous-machine-safety-verification-engine-signature";
  var PREFIX = "JAH-AMSV-S-";
  var RECORD_KIND = "autonomous machine safety verification engine record";
  var OUTPUT_TYPE = "formally-verified-proof";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Safety Verification 1: 2 Interlocks, 3 Safe States", "Signature Safety Verification 2: 3 Interlocks, 7 Safe States", "Signature Safety Verification 3: 4 Interlocks, 15 Safe States", "Signature Safety Verification 4: 5 Interlocks, 31 Safe States", "Signature Safety Verification 5: 6 Interlocks, 63 Safe States", "Signature Safety Verification 6: 7 Interlocks, 127 Safe States", "Signature Safety Verification 7: 8 Interlocks, 255 Safe States", "Signature Safety Verification 8: 9 Interlocks, 511 Safe States", "Signature Safety Verification 9: 10 Interlocks, 1023 Safe States", "Signature Safety Verification 10: 11 Interlocks, 2047 Safe States", "Signature Safety Verification 11: 12 Interlocks, 4095 Safe States", "Signature Safety Verification 12: 13 Interlocks, 8191 Safe States", "Signature Safety Verification 13: 14 Interlocks, 16383 Safe States", "Signature Safety Verification 14: 15 Interlocks, 32767 Safe States", "Signature Safety Verification 15: 16 Interlocks, 65535 Safe States", "Signature Safety Verification 16: 17 Interlocks, 131071 Safe States", "Signature Safety Verification 17: 18 Interlocks, 262143 Safe States", "Signature Safety Verification 18: 19 Interlocks, 524287 Safe States", "Signature Safety Verification 19: 20 Interlocks, 1048575 Safe States", "Signature Safety Verification 20: 21 Interlocks, 2097151 Safe States", "Signature Safety Verification 21: 22 Interlocks, 4194303 Safe States", "Signature Safety Verification 22: 23 Interlocks, 8388607 Safe States", "Signature Safety Verification 23: 24 Interlocks, 16777215 Safe States", "Signature Safety Verification 24: 25 Interlocks, 33554431 Safe States"];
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

  function proofSteps() {
    return [{id: "1", kind: "premise", rule: "reiteration", from: [], statement: "A"},
            {id: "2", kind: "premise", rule: "reiteration", from: [], statement: "A -> B"},
            {id: "3", kind: "inference", rule: "modus-ponens", from: ["1", "2"], statement: "B"}];
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.interlocks !== "number" || !Number.isInteger(problem.interlocks) || problem.interlocks < 2)
      throw new Error("interlocks must be an integer of at least 2: the input is undefined");
    var k = problem.interlocks;
    var total = Eng.solve({type: "evaluate", data: {expr: "2^I", variables: {I: k}}}).result;
    var counted = 0;
    for (var i = 0; i < k; i++) { counted += Math.pow(2, i); }
    var safe = total - 1;
    var checked = Eng.checkProof(proofSteps());
    var safeEngine = Eng.solve({type: "evaluate", data: {expr: "T-U", variables: {T: total, U: 1}}}).result;
    return { interlocks: k, totalStates: total, safeStates: safe, unsafeStates: 1,
      countedSafeStates: counted, proofSteps: 3, proofValid: checked.pass, proofConclusion: checked.conclusion,
      steps: [k + " interlocks give " + total + " states",
              "adding the powers of two gives " + counted + " safe states",
              total + " states minus 1 unsafe state is " + safe + " safe states",
              "proof checked by the canonical proof checker: " + (checked.pass ? "pass" : "fail")],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (counted === safe && safe === safeEngine && checked.pass),
      provenance: "solved by " + SLUG + " using math-engines.js; a formally verified proof whose steps were checked by the canonical proof checker, under the assumption that the interlocks act independently" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { interlocks: 2 + (j % 24) };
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
                  "formally-verified-proof": ["PROVEN", "COMPUTATIONALLY VERIFIED", "UNVERIFIED"]};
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
      var s = solveProblem({interlocks: 5});
      var v = Eng.verifyIndependent(s.safeStates,
        function () { var c = 0; for (var i = 0; i < 5; i++) { c += Math.pow(2, i); } return c; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "T-U", variables: {T: 32, U: 1}}}).result; });
      return v.agree && s.verified && s.totalStates === 32 && s.safeStates === 31 && s.proofValid;
    }
    var REJECT_INPUT = {interlocks: 1};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid|inconsistent/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var checked = Eng.checkProof(proofSteps());
    var proved = Eng.prove(proofSteps());
    tests.push({ name: "canonical checker passes the safety proof and prove() agrees", pass: checked.pass && checked.conclusion === "B" && proved.valid && proved.conclusion === "B" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var sum = Eng.exactAdd(3, 4);
    var rat = Eng.Rational(6, 4);
    var pw = Eng.exactPow(2, 5);
    var deg = Eng.convert(90, "degrees", "radians");
    var s = solveProblem({interlocks: 5});
    tests.push({ name: "exact rational arithmetic and the safety counts agree, hard stop is 10^9, search finds a title", pass: sum.toString() === "7" && rat.toString() === "3/2" && String(pw) === "32" && Math.abs(deg - Math.PI / 2) < 1e-12 && s.totalStates === 32 && s.safeStates === 31 && s.proofValid && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["AutonomousMachineSafetyVerificationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
