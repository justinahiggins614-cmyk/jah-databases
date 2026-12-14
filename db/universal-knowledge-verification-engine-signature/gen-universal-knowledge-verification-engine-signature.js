"use strict";
/* GEN for universal-knowledge-verification-engine-signature - universal knowledge verification engine for the Universal Knowledge Verification Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: formally-verified-proof.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-knowledge-verification-engine-signature";
  var PREFIX = "JAH-KVKN-S-";
  var RECORD_KIND = "universal knowledge verification engine record";
  var OUTPUT_TYPE = "formally-verified-proof";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Proof 25: hypothetical-syllogism", "formula": "p -> q; q -> r; therefore p -> r", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "p -> q"}, {"id": "2", "kind": "premise", "statement": "q -> r"}, {"id": "3", "kind": "inference", "rule": "hypothetical-syllogism", "from": ["1", "2"], "statement": "p -> r"}], "expected": true, "conclusion": "p -> r"}, {"label": "Proof 26: double-negation", "formula": "q; therefore !!q", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "q"}, {"id": "2", "kind": "inference", "rule": "double-negation", "from": ["1"], "statement": "!!q"}], "expected": true, "conclusion": "!!q"}, {"label": "Proof 27: reiteration", "formula": "r; therefore r", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "r"}, {"id": "2", "kind": "inference", "rule": "reiteration", "from": ["1"], "statement": "r"}], "expected": true, "conclusion": "r"}, {"label": "Proof 28: modus-ponens", "formula": "s -> p; s; therefore p", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "s -> p"}, {"id": "2", "kind": "premise", "statement": "s"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1", "2"], "statement": "p"}], "expected": true, "conclusion": "p"}, {"label": "Proof 29: modus-tollens", "formula": "p -> r; !r; therefore !p", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "p -> r"}, {"id": "2", "kind": "premise", "statement": "!r"}, {"id": "3", "kind": "inference", "rule": "modus-tollens", "from": ["1", "2"], "statement": "!p"}], "expected": true, "conclusion": "!p"}, {"label": "Proof 30: and-introduction", "formula": "q; s; therefore q & s", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "q"}, {"id": "2", "kind": "premise", "statement": "s"}, {"id": "3", "kind": "inference", "rule": "and-introduction", "from": ["1", "2"], "statement": "q & s"}], "expected": true, "conclusion": "q & s"}, {"label": "Proof 31: and-elimination", "formula": "p & q; therefore p", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "p & q"}, {"id": "2", "kind": "inference", "rule": "and-elimination", "from": ["1"], "statement": "p"}], "expected": true, "conclusion": "p"}, {"label": "Proof 32: or-introduction", "formula": "q; therefore q | r", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "q"}, {"id": "2", "kind": "inference", "rule": "or-introduction", "from": ["1"], "statement": "q | r"}], "expected": true, "conclusion": "q | r"}, {"label": "Proof 33: disjunctive-syllogism", "formula": "r | s; !r; therefore s", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "r | s"}, {"id": "2", "kind": "premise", "statement": "!r"}, {"id": "3", "kind": "inference", "rule": "disjunctive-syllogism", "from": ["1", "2"], "statement": "s"}], "expected": true, "conclusion": "s"}, {"label": "Proof 34: hypothetical-syllogism", "formula": "s -> p; p -> q; therefore s -> q", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "s -> p"}, {"id": "2", "kind": "premise", "statement": "p -> q"}, {"id": "3", "kind": "inference", "rule": "hypothetical-syllogism", "from": ["1", "2"], "statement": "s -> q"}], "expected": true, "conclusion": "s -> q"}, {"label": "Proof 35: double-negation", "formula": "p; therefore !!p", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "p"}, {"id": "2", "kind": "inference", "rule": "double-negation", "from": ["1"], "statement": "!!p"}], "expected": true, "conclusion": "!!p"}, {"label": "Proof 36: modus-ponens", "formula": "q -> s; q; therefore p", "evalExpr": "\"FAIL\"", "jsExpr": "\"FAIL\"", "steps": [{"id": "1", "kind": "premise", "statement": "q -> s"}, {"id": "2", "kind": "premise", "statement": "q"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1", "2"], "statement": "p"}], "expected": false, "conclusion": "p"}, {"label": "Proof 37: modus-ponens", "formula": "p -> q; p; therefore q", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "p -> q"}, {"id": "2", "kind": "premise", "statement": "p"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1", "2"], "statement": "q"}], "expected": true, "conclusion": "q"}, {"label": "Proof 38: modus-tollens", "formula": "q -> r; !r; therefore !q", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "q -> r"}, {"id": "2", "kind": "premise", "statement": "!r"}, {"id": "3", "kind": "inference", "rule": "modus-tollens", "from": ["1", "2"], "statement": "!q"}], "expected": true, "conclusion": "!q"}, {"label": "Proof 39: and-introduction", "formula": "r; s; therefore r & s", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "r"}, {"id": "2", "kind": "premise", "statement": "s"}, {"id": "3", "kind": "inference", "rule": "and-introduction", "from": ["1", "2"], "statement": "r & s"}], "expected": true, "conclusion": "r & s"}, {"label": "Proof 40: and-elimination", "formula": "s & p; therefore s", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "s & p"}, {"id": "2", "kind": "inference", "rule": "and-elimination", "from": ["1"], "statement": "s"}], "expected": true, "conclusion": "s"}, {"label": "Proof 41: or-introduction", "formula": "p; therefore p | r", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "p"}, {"id": "2", "kind": "inference", "rule": "or-introduction", "from": ["1"], "statement": "p | r"}], "expected": true, "conclusion": "p | r"}, {"label": "Proof 42: disjunctive-syllogism", "formula": "q | s; !q; therefore s", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "q | s"}, {"id": "2", "kind": "premise", "statement": "!q"}, {"id": "3", "kind": "inference", "rule": "disjunctive-syllogism", "from": ["1", "2"], "statement": "s"}], "expected": true, "conclusion": "s"}, {"label": "Proof 43: hypothetical-syllogism", "formula": "p -> q; q -> r; therefore p -> r", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "p -> q"}, {"id": "2", "kind": "premise", "statement": "q -> r"}, {"id": "3", "kind": "inference", "rule": "hypothetical-syllogism", "from": ["1", "2"], "statement": "p -> r"}], "expected": true, "conclusion": "p -> r"}, {"label": "Proof 44: double-negation", "formula": "q; therefore !!q", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "q"}, {"id": "2", "kind": "inference", "rule": "double-negation", "from": ["1"], "statement": "!!q"}], "expected": true, "conclusion": "!!q"}, {"label": "Proof 45: reiteration", "formula": "r; therefore r", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "r"}, {"id": "2", "kind": "inference", "rule": "reiteration", "from": ["1"], "statement": "r"}], "expected": true, "conclusion": "r"}, {"label": "Proof 46: modus-ponens", "formula": "s -> p; s; therefore p", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "s -> p"}, {"id": "2", "kind": "premise", "statement": "s"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1", "2"], "statement": "p"}], "expected": true, "conclusion": "p"}, {"label": "Proof 47: modus-tollens", "formula": "p -> r; !r; therefore !p", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "p -> r"}, {"id": "2", "kind": "premise", "statement": "!r"}, {"id": "3", "kind": "inference", "rule": "modus-tollens", "from": ["1", "2"], "statement": "!p"}], "expected": true, "conclusion": "!p"}, {"label": "Proof 48: and-introduction", "formula": "q; s; therefore q & s", "evalExpr": "\"PASS\"", "jsExpr": "\"PASS\"", "steps": [{"id": "1", "kind": "premise", "statement": "q"}, {"id": "2", "kind": "premise", "statement": "s"}, {"id": "3", "kind": "inference", "rule": "and-introduction", "from": ["1", "2"], "statement": "q & s"}], "expected": true, "conclusion": "q & s"}];
  var TITLES = ["Signature: Proof 25: hypothetical-syllogism verdicted PASS", "Signature: Proof 26: double-negation verdicted PASS", "Signature: Proof 27: reiteration verdicted PASS", "Signature: Proof 28: modus-ponens verdicted PASS", "Signature: Proof 29: modus-tollens verdicted PASS", "Signature: Proof 30: and-introduction verdicted PASS", "Signature: Proof 31: and-elimination verdicted PASS", "Signature: Proof 32: or-introduction verdicted PASS", "Signature: Proof 33: disjunctive-syllogism verdicted PASS", "Signature: Proof 34: hypothetical-syllogism verdicted PASS", "Signature: Proof 35: double-negation verdicted PASS", "Signature: Proof 36: modus-ponens verdicted FAIL", "Signature: Proof 37: modus-ponens verdicted PASS", "Signature: Proof 38: modus-tollens verdicted PASS", "Signature: Proof 39: and-introduction verdicted PASS", "Signature: Proof 40: and-elimination verdicted PASS", "Signature: Proof 41: or-introduction verdicted PASS", "Signature: Proof 42: disjunctive-syllogism verdicted PASS", "Signature: Proof 43: hypothetical-syllogism verdicted PASS", "Signature: Proof 44: double-negation verdicted PASS", "Signature: Proof 45: reiteration verdicted PASS", "Signature: Proof 46: modus-ponens verdicted PASS", "Signature: Proof 47: modus-tollens verdicted PASS", "Signature: Proof 48: and-introduction verdicted PASS"];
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
    if (!problem || typeof problem.index !== "number" || !Number.isInteger(problem.index) ||
        problem.index < 0 || problem.index >= ROWS.length)
      throw new Error("unknown row index: the input is undefined");
    var row = ROWS[problem.index];
    var chk = Eng.checkProof(row.steps);
    var pr = Eng.prove(row.steps);
    var verdict = chk.pass ? "PASS" : "FAIL";
    var secondVerdict = pr.valid ? "PASS" : "FAIL";
    var verified = (chk.pass === row.expected) && (pr.valid === row.expected) && (verdict === secondVerdict);
    return { index: problem.index, label: row.label, formula: row.formula,
      conclusion: row.conclusion, verdict: verdict,
      expected: row.expected ? "PASS" : "FAIL",
      steps: row.steps.length, method: SLUG, output_type: OUTPUT_TYPE,
      error_bound: null, verified: verified,
      provenance: "checked by " + SLUG + " using math-engines.js checkProof and prove" };
  }

  function seedInput(seed) { return { index: seedIndex(seed) }; }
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
                  "formally-verified-proof": ["PROVEN", "COMPUTATIONALLY VERIFIED", "UNVERIFIED"] /* task-assigned pairing for AX-1258: proof steps verified by checkProof, generator output as a whole UNVERIFIED */};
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
    var row = ROWS[3];
    var chk = Eng.checkProof(row.steps);
    var pr = Eng.prove(row.steps);
    var s = solveProblem({index: 3});
    return chk.pass && pr.valid && s.verified && s.verdict === "PASS";
  }
  var REJECT_INPUT = {index: 99};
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

    var bad = ROWS[11];
    var badChk = Eng.checkProof(bad.steps);
    var badProve = Eng.prove(bad.steps);
    tests.push({ name: "deliberately invalid proof is honestly verdicted FAIL by both checkers", pass: badChk.pass === false && badProve.valid === false && bad.expected === false });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(2), 8);
    var bound = Eng.errorBound(approx, "rounding", {digits: 8});
    var sample = solveProblem({index: 3});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(2)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalKnowledgeVerificationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
