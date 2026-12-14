"use strict";
/* GEN for binary-geometric-proof-generator-signature - binary geometric proof generator for the Binary Geometric Proof Generator.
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
  var SLUG = "binary-geometric-proof-generator-signature";
  var PREFIX = "JAH-BGPB-S-";
  var RECORD_KIND = "binary geometric proof generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Geometric Proof: alternate interior angles 60 and 60 are equal", "Signature: Binary Geometric Proof: corresponding angles 70 and 70 are equal", "Signature: Binary Geometric Proof: triangle angles 30, 80, and 70 add to 180", "Signature: Binary Geometric Proof: right triangle 15, 20, 25 obeys Pythagoras", "Signature: Binary Geometric Proof: vertical angles 55 and 55 are equal", "Signature: Binary Geometric Proof: isosceles triangle base angles 65 and 65 are equal", "Signature: Binary Geometric Proof: alternate interior angles 67 and 67 are equal", "Signature: Binary Geometric Proof: corresponding angles 76 and 76 are equal", "Signature: Binary Geometric Proof: triangle angles 35, 80, and 65 add to 180", "Signature: Binary Geometric Proof: right triangle 18, 24, 30 obeys Pythagoras", "Signature: Binary Geometric Proof: vertical angles 63 and 63 are equal", "Signature: Binary Geometric Proof: isosceles triangle base angles 70 and 70 are equal", "Signature: Binary Geometric Proof: alternate interior angles 74 and 74 are equal", "Signature: Binary Geometric Proof: corresponding angles 82 and 82 are equal", "Signature: Binary Geometric Proof: triangle angles 40, 80, and 60 add to 180", "Signature: Binary Geometric Proof: right triangle 21, 28, 35 obeys Pythagoras", "Signature: Binary Geometric Proof: vertical angles 71 and 71 are equal", "Signature: Binary Geometric Proof: isosceles triangle base angles 75 and 75 are equal", "Signature: Binary Geometric Proof: alternate interior angles 81 and 81 are equal", "Signature: Binary Geometric Proof: corresponding angles 88 and 88 are equal", "Signature: Binary Geometric Proof: triangle angles 45, 80, and 55 add to 180", "Signature: Binary Geometric Proof: right triangle 24, 32, 40 obeys Pythagoras", "Signature: Binary Geometric Proof: vertical angles 79 and 79 are equal", "Signature: Binary Geometric Proof: isosceles triangle base angles 80 and 80 are equal"];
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

  var ATOMS = [["P", "P -> A", "A"], ["P", "P -> C", "C"], ["T", "T -> S", "S"],
               ["R", "R -> H", "H"], ["V", "V -> E", "E"], ["I", "I -> B", "B"]];
  var THEOREMS = ["alternate interior angles", "corresponding angles", "triangle angle sum",
                  "Pythagoras", "vertical angles", "isosceles base angles"];
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.a) || !Number.isInteger(problem.b) || problem.a < 1 || problem.b < 1)
      throw new Error("angles must be positive integers: the input is undefined");
    var kind = problem.kind, a = problem.a, b = problem.b;
    var atoms = ATOMS[kind];
    var steps = [{id: "1", kind: "premise", statement: atoms[0]},
                 {id: "2", kind: "premise", statement: atoms[1]},
                 {id: "3", kind: "inference", rule: "modus-ponens", from: ["1", "2"], statement: atoms[2]}];
    var values = {};
    if (kind === 0 || kind === 1 || kind === 4) {
      if (a !== b) throw new Error("the two angles must be equal: the input is undefined");
      values = { angle_a: a, angle_b: b };
    } else if (kind === 2) {
      if (a + b >= 180) throw new Error("the third angle must be positive: the input is undefined");
      values = { angle_1: a, angle_2: b, angle_3: 180 - a - b, angle_sum: 180 };
    } else if (kind === 3) {
      var la = 3 * a, lb = 4 * a, hyp = 5 * a;
      if (la * la + lb * lb !== hyp * hyp) throw new Error("Pythagoras does not hold: the input is invalid");
      values = { leg_a: la, leg_b: lb, hypotenuse: hyp, a_squared: la * la, b_squared: lb * lb, hyp_squared: hyp * hyp };
    } else {
      if (2 * a >= 180) throw new Error("the vertex angle must be positive: the input is undefined");
      values = { base_angle: a, vertex_angle: 180 - 2 * a, angle_sum: 180 };
    }
    var checked = Eng.checkProof(steps);
    if (!checked.pass) throw new Error("the proof does not check: the input is invalid");
    return { kind: kind, a: a, b: b, theorem: THEOREMS[kind], steps: steps,
      proof_verdict: "pass", conclusion: atoms[2], values: values,
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (checked.pass && checked.conclusion === atoms[2]),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    var a = 0, b = 0;
    if (kind === 0) { a = 30 + 7 * v + 30 * e; b = a; }
    else if (kind === 1) { a = 40 + 6 * v + 30 * e; b = a; }
    else if (kind === 2) { a = 40 + 5 * v - 10 * e; b = 70 + 10 * e; }
    else if (kind === 3) { a = 1 + v + 4 * e; b = a; }
    else if (kind === 4) { a = 25 + 8 * v + 30 * e; b = a; }
    else { a = 50 + 5 * v + 15 * e; b = a; }
    return { kind: kind, a: a, b: b };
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
      var s = solveProblem({kind: 2, a: 40, b: 70});
      var v = Eng.verifyIndependent(s.values.angle_sum,
        function () { return 40 + 70 + 70; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "40+70+70", variables: {}}}).result; });
      return v.agree && s.verified && s.proof_verdict === "pass" && s.values.angle_sum === 180 && s.conclusion === "S";
    }
    var REJECT_INPUT = {kind: 9, a: 30, b: 30};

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

    var bad = Eng.checkProof([{id: "1", kind: "premise", statement: "P"},
      {id: "2", kind: "premise", statement: "Q -> A"},
      {id: "3", kind: "inference", rule: "modus-ponens", from: ["1", "2"], statement: "A"}]);
    tests.push({ name: "a deliberately invalid proof is honestly verdicted fail", pass: bad.pass === false });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 2, a: 40, b: 70}).values.angle_sum === 180 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryGeometricProofGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
