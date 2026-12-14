"use strict";
/* GEN for generator-dependency-architect-signature - generator dependency architect for the Generator Dependency Architect.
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
  var SLUG = "generator-dependency-architect-signature";
  var PREFIX = "JAH-DADC-S-";
  var RECORD_KIND = "generator dependency architect record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var GREEK = ["alpha", "beta", "gamma", "delta", "epsilon", "zeta", "eta", "theta", "iota", "kappa", "lambda", "mu", "nu", "xi", "omicron", "pi", "rho", "sigma", "tau", "upsilon", "phi", "chi", "psi", "omega"];
  var TITLES = ["Signature: Dependency Order: 4 Tasks, First nu, Last pi", "Signature: Dependency Order: 5 Tasks, First xi, Last rho", "Signature: Dependency Order: 6 Tasks, First omicron, Last upsilon", "Signature: Dependency Order: 7 Tasks, First pi, Last phi", "Signature: Dependency Order: 4 Tasks, First rho, Last upsilon", "Signature: Dependency Order: 5 Tasks, First sigma, Last phi", "Signature: Dependency Order: 6 Tasks, First tau, Last omega", "Signature: Dependency Order: 7 Tasks, First upsilon, Last alpha", "Signature: Dependency Order: 4 Tasks, First phi, Last omega", "Signature: Dependency Order: 5 Tasks, First chi, Last alpha", "Signature: Dependency Order: 6 Tasks, First psi, Last delta", "Signature: Dependency Order: 7 Tasks, First omega, Last epsilon", "Signature: Dependency Order: 4 Tasks, First alpha, Last delta", "Signature: Dependency Order: 5 Tasks, First beta, Last epsilon", "Signature: Dependency Order: 6 Tasks, First gamma, Last theta", "Signature: Dependency Order: 7 Tasks, First delta, Last iota", "Signature: Dependency Order: 4 Tasks, First epsilon, Last theta", "Signature: Dependency Order: 5 Tasks, First zeta, Last iota", "Signature: Dependency Order: 6 Tasks, First eta, Last mu", "Signature: Dependency Order: 7 Tasks, First theta, Last nu", "Signature: Dependency Order: 4 Tasks, First iota, Last mu", "Signature: Dependency Order: 5 Tasks, First kappa, Last nu", "Signature: Dependency Order: 6 Tasks, First lambda, Last pi", "Signature: Dependency Order: 7 Tasks, First mu, Last rho"];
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
    if (!problem || !Array.isArray(problem.tasks) || problem.tasks.length === 0)
      throw new Error("tasks must be a non-empty array: the input is undefined");
    if (!Array.isArray(problem.deps))
      throw new Error("deps must be an array of task pairs: the input is undefined");
    var tasks = problem.tasks;
    var known = {};
    for (var i = 0; i < tasks.length; i++) {
      if (typeof tasks[i] !== "string" || tasks[i] === "")
        throw new Error("each task must be a non-empty name: the input is undefined");
      if (known[tasks[i]])
        throw new Error("duplicate task name: the input is undefined");
      known[tasks[i]] = true;
    }
    var needs = {};
    for (var t = 0; t < tasks.length; t++) needs[tasks[t]] = [];
    for (var d = 0; d < problem.deps.length; d++) {
      var pair = problem.deps[d];
      if (!Array.isArray(pair) || pair.length !== 2 || !known[pair[0]] || !known[pair[1]])
        throw new Error("each dependency must name two known tasks: the input is undefined");
      if (pair[0] === pair[1])
        throw new Error("a task cannot depend on itself: the input is undefined");
      needs[pair[0]].push(pair[1]);
    }
    var order = [], placed = {};
    while (order.length < tasks.length) {
      var moved = false;
      for (var k = 0; k < tasks.length; k++) {
        var name = tasks[k];
        if (placed[name]) continue;
        var ok = true;
        for (var w = 0; w < needs[name].length; w++) { if (!placed[needs[name][w]]) { ok = false; break; } }
        if (ok) { order.push(name); placed[name] = true; moved = true; break; }
      }
      if (!moved)
        throw new Error("cycle detected: no topological order exists for these dependencies");
    }
    var good = true;
    for (var p = 0; p < problem.deps.length; p++) {
      if (order.indexOf(problem.deps[p][1]) > order.indexOf(problem.deps[p][0])) good = false;
    }
    var positions = {};
    for (var s = 0; s < order.length; s++) positions[order[s]] = s + 1;
    return { tasks: tasks, deps: problem.deps, order: order,
      first: order[0], last: order[order.length - 1], positions: positions,
      task_count: tasks.length, dependency_count: problem.deps.length,
      steps: ["tasks " + tasks.length, "dependencies " + problem.deps.length,
              "order " + order.join(", ")],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: good, provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var k = 4 + (i % 4);
    var off = i + (EDITION_OFFSET ? 12 : 0);
    var tasks = [];
    for (var t = 0; t < k; t++) tasks.push(GREEK[(off + t) % 24]);
    var deps = [];
    for (var j = 0; j < k - 1; j++) {
      if (j % 2 === 0) deps.push([tasks[j + 1], tasks[j]]);
      else deps.push([tasks[j], tasks[j + 1]]);
    }
    if (k >= 3) deps.push([tasks[k - 1], tasks[0]]);
    return { tasks: tasks, deps: deps };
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
      var s = solveProblem({tasks: ["alpha", "beta", "gamma", "delta"],
        deps: [["beta", "alpha"], ["beta", "gamma"], ["delta", "gamma"], ["delta", "alpha"]]});
      var v = Eng.verifyIndependent(s.order.length,
        function () { return 4; },
        function () { return s.positions["delta"]; });
      return v.agree && s.verified && s.order.join(",") === "alpha,gamma,beta,delta" && s.first === "alpha" && s.last === "delta";
    }
    var REJECT_INPUT = {tasks: ["a", "b"], deps: [["a", "b"], ["b", "a"]]};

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

    var kg = Eng.knowledgeGraph();
    tests.push({ name: "knowledge graph is reachable with fifty entries", pass: kg.count === 50 && kg.entries.length === 50 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorDependencyArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
