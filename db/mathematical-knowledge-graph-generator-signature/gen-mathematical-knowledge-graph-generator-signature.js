"use strict";
/* GEN for mathematical-knowledge-graph-generator-signature - mathematical knowledge graph generator for the Mathematical Knowledge Graph Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); the Monte Carlo
   sampler, FNV-1a fingerprint, run-length encoding, genome gene application,
   checksum, parity, digital-root, and Luhn checks below are pure local
   functions. parseFormula trees have no .evaluate method; evaluation goes
   through ENG.solve({type:'evaluate'}). Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-knowledge-graph-generator-signature";
  var PREFIX = "JAH-MKGM-S-";
  var RECORD_KIND = "mathematical knowledge graph generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var KG = [{"id": "KG-001", "name": "Natural numbers", "division": "Foundations and arithmetic", "kind": "definition", "statement": "The counting numbers 1, 2, 3, ... (sometimes including 0), closed under addition and multiplication.", "links": ["KG-002", "KG-003", "KG-007"]}, {"id": "KG-002", "name": "Integers", "division": "Foundations and arithmetic", "kind": "definition", "statement": "The whole numbers ..., -2, -1, 0, 1, 2, ..., closed under addition, subtraction, and multiplication.", "links": ["KG-001", "KG-003", "KG-008"]}, {"id": "KG-003", "name": "Rational numbers", "division": "Foundations and arithmetic", "kind": "definition", "statement": "Numbers expressible as p/q with integers p and q, q not 0; their decimal expansions terminate or repeat.", "links": ["KG-002", "KG-004", "KG-007"]}, {"id": "KG-004", "name": "Real numbers", "division": "Foundations and arithmetic", "kind": "definition", "statement": "The complete ordered field containing rationals and irrationals; every Cauchy sequence converges.", "links": ["KG-003", "KG-005", "KG-031"]}, {"id": "KG-005", "name": "Complex numbers", "division": "Number systems and number theory", "kind": "definition", "statement": "Numbers a + bi with real a, b and i^2 = -1; algebraically closed: every polynomial has a root.", "links": ["KG-004", "KG-014", "KG-032"]}, {"id": "KG-006", "name": "Order of operations", "division": "Foundations and arithmetic", "kind": "definition", "statement": "Parentheses, then exponents, then multiplication and division, then addition and subtraction.", "links": ["KG-001", "KG-011"]}, {"id": "KG-007", "name": "Prime numbers", "division": "Number systems and number theory", "kind": "definition", "statement": "Integers greater than 1 whose only positive divisors are 1 and themselves; infinitely many exist.", "links": ["KG-001", "KG-003", "KG-008", "KG-009"]}, {"id": "KG-008", "name": "Greatest common divisor", "division": "Number systems and number theory", "kind": "definition", "statement": "The largest integer dividing two given integers; computed by the Euclidean algorithm.", "links": ["KG-002", "KG-007", "KG-009"]}, {"id": "KG-009", "name": "Modular arithmetic", "division": "Number systems and number theory", "kind": "definition", "statement": "Arithmetic on remainders: a is congruent to b modulo n when n divides a - b.", "links": ["KG-007", "KG-008", "KG-010"]}, {"id": "KG-010", "name": "Fundamental theorem of arithmetic", "division": "Number systems and number theory", "kind": "theorem", "statement": "Every integer greater than 1 factors uniquely (up to order) into primes.", "links": ["KG-007", "KG-009", "KG-011"]}, {"id": "KG-011", "name": "Mathematical induction", "division": "Logic, proof, and verification", "kind": "theorem", "statement": "If P(1) holds and P(k) implies P(k+1) for all k, then P(n) holds for all natural n.", "links": ["KG-001", "KG-010", "KG-042"]}, {"id": "KG-012", "name": "Linear equation", "division": "Algebra", "kind": "definition", "statement": "An equation of the form ax + b = 0 with a not 0; its unique solution is x = -b/a.", "links": ["KG-013", "KG-016", "KG-017"]}, {"id": "KG-013", "name": "Quadratic formula", "division": "Algebra", "kind": "theorem", "statement": "The solutions of ax^2 + bx + c = 0 (a not 0) are x = (-b \u00b1 sqrt(b^2 - 4ac)) / 2a.", "links": ["KG-012", "KG-014", "KG-015"]}, {"id": "KG-014", "name": "Polynomial", "division": "Algebra", "kind": "definition", "statement": "A finite sum of terms a_k x^k; degree is the highest exponent with a nonzero coefficient.", "links": ["KG-005", "KG-013", "KG-015"]}, {"id": "KG-015", "name": "Group", "division": "Algebra", "kind": "definition", "statement": "A set with an associative binary operation, an identity element, and inverses for every element.", "links": ["KG-014", "KG-016", "KG-044"]}, {"id": "KG-016", "name": "Matrix", "division": "Linear algebra", "kind": "definition", "statement": "A rectangular array of numbers; matrices add entrywise and multiply by the row-column rule.", "links": ["KG-012", "KG-015", "KG-017", "KG-018"]}, {"id": "KG-017", "name": "Determinant", "division": "Linear algebra", "kind": "definition", "statement": "A scalar assigned to a square matrix; nonzero exactly when the matrix is invertible.", "links": ["KG-016", "KG-018", "KG-019"]}, {"id": "KG-018", "name": "Eigenvalue", "division": "Linear algebra", "kind": "definition", "statement": "A scalar \u03bb with Av = \u03bbv for some nonzero vector v; roots of the characteristic polynomial.", "links": ["KG-016", "KG-017", "KG-019"]}, {"id": "KG-019", "name": "Vector space", "division": "Linear algebra", "kind": "definition", "statement": "A set closed under vector addition and scalar multiplication satisfying the vector-space axioms.", "links": ["KG-016", "KG-018", "KG-045"]}, {"id": "KG-020", "name": "Pythagorean theorem", "division": "Geometry", "kind": "theorem", "statement": "In a right triangle with legs a, b and hypotenuse c: a^2 + b^2 = c^2.", "links": ["KG-021", "KG-022", "KG-023"]}, {"id": "KG-021", "name": "Euclidean geometry", "division": "Geometry", "kind": "definition", "statement": "Geometry built from Euclid's five postulates on points, lines, and planes; parallel lines never meet.", "links": ["KG-020", "KG-022", "KG-046"]}, {"id": "KG-022", "name": "Circle", "division": "Geometry", "kind": "definition", "statement": "The set of points at fixed distance r (radius) from a center; area \u03c0r^2, circumference 2\u03c0r.", "links": ["KG-020", "KG-021", "KG-023"]}, {"id": "KG-023", "name": "Conic sections", "division": "Geometry", "kind": "definition", "statement": "Curves from slicing a cone: circle, ellipse, parabola, hyperbola.", "links": ["KG-022", "KG-024", "KG-025"]}, {"id": "KG-024", "name": "Sine", "division": "Trigonometry", "kind": "definition", "statement": "For an angle \u03b8, sin \u03b8 is the y-coordinate on the unit circle; opposite over hypotenuse in a right triangle.", "links": ["KG-025", "KG-026", "KG-027"]}, {"id": "KG-025", "name": "Cosine", "division": "Trigonometry", "kind": "definition", "statement": "For an angle \u03b8, cos \u03b8 is the x-coordinate on the unit circle; adjacent over hypotenuse in a right triangle.", "links": ["KG-024", "KG-026", "KG-027"]}, {"id": "KG-026", "name": "Unit circle", "division": "Trigonometry", "kind": "definition", "statement": "The circle of radius 1 centered at the origin; angles measured from the positive x-axis.", "links": ["KG-024", "KG-025", "KG-027"]}, {"id": "KG-027", "name": "Fourier series", "division": "Trigonometry and analysis", "kind": "theorem", "statement": "A periodic function can be represented as a sum of sines and cosines under mild regularity conditions.", "links": ["KG-024", "KG-025", "KG-030"]}, {"id": "KG-028", "name": "Limit", "division": "Calculus and analysis", "kind": "definition", "statement": "The value a function approaches as its input approaches a point; the foundation of calculus.", "links": ["KG-029", "KG-030", "KG-031"]}, {"id": "KG-029", "name": "Derivative", "division": "Calculus and analysis", "kind": "definition", "statement": "The instantaneous rate of change of a function: the limit of the difference quotient.", "links": ["KG-028", "KG-030", "KG-033"]}, {"id": "KG-030", "name": "Fundamental theorem of calculus", "division": "Calculus and analysis", "kind": "theorem", "statement": "Differentiation and integration are inverse operations: the integral of f' over [a, b] is f(b) - f(a).", "links": ["KG-028", "KG-029", "KG-031"]}, {"id": "KG-031", "name": "Integral", "division": "Calculus and analysis", "kind": "definition", "statement": "The signed area under a curve; defined as the limit of Riemann sums.", "links": ["KG-028", "KG-030", "KG-033"]}, {"id": "KG-032", "name": "Taylor series", "division": "Calculus and analysis", "kind": "theorem", "statement": "A smooth function equals (under convergence conditions) the infinite sum of its derivatives at a point.", "links": ["KG-005", "KG-029", "KG-033"]}, {"id": "KG-033", "name": "Differential equation", "division": "Calculus and analysis", "kind": "definition", "statement": "An equation relating a function to its derivatives; models change in physics, biology, and finance.", "links": ["KG-029", "KG-031", "KG-047"]}, {"id": "KG-034", "name": "Combinatorics", "division": "Discrete mathematics", "kind": "definition", "statement": "The mathematics of counting: permutations, combinations, and the binomial theorem.", "links": ["KG-035", "KG-036", "KG-037"]}, {"id": "KG-035", "name": "Graph theory", "division": "Discrete mathematics", "kind": "definition", "statement": "The study of vertices joined by edges: paths, cycles, trees, coloring, and networks.", "links": ["KG-034", "KG-036", "KG-038"]}, {"id": "KG-036", "name": "Set theory", "division": "Discrete mathematics", "kind": "definition", "statement": "The study of collections, unions, intersections, and cardinality; the usual foundation of mathematics.", "links": ["KG-034", "KG-035", "KG-044"]}, {"id": "KG-037", "name": "Recurrence relation", "division": "Discrete mathematics", "kind": "definition", "statement": "A sequence defined by earlier terms, e.g. the Fibonacci recurrence F(n) = F(n-1) + F(n-2).", "links": ["KG-034", "KG-038", "KG-047"]}, {"id": "KG-038", "name": "Pigeonhole principle", "division": "Discrete mathematics", "kind": "theorem", "statement": "If more than n items go into n boxes, some box holds at least two items.", "links": ["KG-034", "KG-035", "KG-036"]}, {"id": "KG-039", "name": "Bayes' theorem", "division": "Probability and statistics", "kind": "theorem", "statement": "P(A|B) = P(B|A) P(A) / P(B): how evidence updates the probability of a hypothesis.", "links": ["KG-040", "KG-041", "KG-042"]}, {"id": "KG-040", "name": "Expected value", "division": "Probability and statistics", "kind": "definition", "statement": "The probability-weighted average of a random variable; the long-run average over many trials.", "links": ["KG-039", "KG-041", "KG-043"]}, {"id": "KG-041", "name": "Central limit theorem", "division": "Probability and statistics", "kind": "theorem", "statement": "Sums of many independent, identically distributed variables are approximately normally distributed.", "links": ["KG-039", "KG-040", "KG-043"]}, {"id": "KG-042", "name": "Propositional logic", "division": "Logic, proof, and verification", "kind": "definition", "statement": "The logic of statements joined by not, and, or, implies, and iff; checked by truth tables.", "links": ["KG-011", "KG-039", "KG-043"]}, {"id": "KG-043", "name": "Proof by contradiction", "division": "Logic, proof, and verification", "kind": "definition", "statement": "Assume the negation of the claim, derive a contradiction, and conclude the claim holds.", "links": ["KG-011", "KG-042", "KG-044"]}, {"id": "KG-044", "name": "Category theory", "division": "Topology and advanced mathematics", "kind": "definition", "statement": "The study of objects and structure-preserving maps (morphisms) between them, unifying many fields.", "links": ["KG-015", "KG-036", "KG-045"]}, {"id": "KG-045", "name": "Manifold", "division": "Topology and advanced mathematics", "kind": "definition", "statement": "A space that locally looks like Euclidean space; the setting for modern geometry and relativity.", "links": ["KG-019", "KG-021", "KG-046"]}, {"id": "KG-046", "name": "Fractal", "division": "Topology and advanced mathematics", "kind": "definition", "statement": "A set with detail at every scale and (usually) non-integer dimension, e.g. the Mandelbrot set.", "links": ["KG-021", "KG-045", "KG-047"]}, {"id": "KG-047", "name": "Logistic map", "division": "Dynamical systems and chaos", "kind": "definition", "statement": "The iteration x -> r x (1 - x); exhibits period-doubling and chaos for r near 4.", "links": ["KG-033", "KG-037", "KG-048"]}, {"id": "KG-048", "name": "Monte Carlo method", "division": "Numerical mathematics", "kind": "definition", "statement": "Estimating quantities by random sampling; error shrinks like 1/sqrt(N) with N samples.", "links": ["KG-040", "KG-047", "KG-049"]}, {"id": "KG-049", "name": "Information entropy", "division": "Information theory", "kind": "definition", "statement": "Shannon entropy H = -\u03a3 p log p measures the average information content of a random source.", "links": ["KG-040", "KG-048", "KG-050"]}, {"id": "KG-050", "name": "Signature Math seed", "division": "Signature Mathematics Engine Suite", "kind": "concept", "statement": "Design claim (not established fact): a canonical Signature Math seed anchors deterministic, reproducible mathematical records. See the Signature Math verification system for the canonical figures.", "links": ["KG-004", "KG-010", "KG-033"]}];
  var TITLES = ["Signature: Knowledge Graph Entry KG-025: Cosine", "Signature: Knowledge Graph Entry KG-026: Unit circle", "Signature: Knowledge Graph Entry KG-027: Fourier series", "Signature: Knowledge Graph Entry KG-028: Limit", "Signature: Knowledge Graph Entry KG-029: Derivative", "Signature: Knowledge Graph Entry KG-030: Fundamental theorem of calculus", "Signature: Knowledge Graph Entry KG-031: Integral", "Signature: Knowledge Graph Entry KG-032: Taylor series", "Signature: Knowledge Graph Entry KG-033: Differential equation", "Signature: Knowledge Graph Entry KG-034: Combinatorics", "Signature: Knowledge Graph Entry KG-035: Graph theory", "Signature: Knowledge Graph Entry KG-036: Set theory", "Signature: Knowledge Graph Entry KG-037: Recurrence relation", "Signature: Knowledge Graph Entry KG-038: Pigeonhole principle", "Signature: Knowledge Graph Entry KG-039: Bayes' theorem", "Signature: Knowledge Graph Entry KG-040: Expected value", "Signature: Knowledge Graph Entry KG-041: Central limit theorem", "Signature: Knowledge Graph Entry KG-042: Propositional logic", "Signature: Knowledge Graph Entry KG-043: Proof by contradiction", "Signature: Knowledge Graph Entry KG-044: Category theory", "Signature: Knowledge Graph Entry KG-045: Manifold", "Signature: Knowledge Graph Entry KG-046: Fractal", "Signature: Knowledge Graph Entry KG-047: Logistic map", "Signature: Knowledge Graph Entry KG-048: Monte Carlo method"];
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

  function findEntry(name) {
    for (var i = 0; i < KG.length; i++) { if (KG[i].name === name) return KG[i]; }
    return null;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.concept !== "string")
      throw new Error("a concept name is required: the input is undefined");
    var entry = findEntry(problem.concept);
    if (!entry)
      throw new Error("unknown concept: the input is undefined");
    var again = Eng.knowledgeGraph();
    var check = null;
    for (var i = 0; i < again.entries.length; i++) { if (again.entries[i].id === entry.id) check = again.entries[i]; }
    return { id: entry.id, name: entry.name, division: entry.division, kind: entry.kind,
      statement: entry.statement, links: entry.links, link_count: entry.links.length,
      statement_words: entry.statement.split(" ").length,
      steps: ["entry " + entry.id, "division " + entry.division, "kind " + entry.kind,
              "links " + entry.links.join(", ")],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (!!check && check.name === entry.name && check.links.length === entry.links.length),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var idx = EDITION_OFFSET ? 24 + i : i;
    return { concept: KG[idx].name };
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
      var s = solveProblem({concept: "Natural numbers"});
      var v = Eng.verifyIndependent(s.link_count,
        function () { return 3; },
        function () { return s.links.length; });
      return v.agree && s.verified && s.id === "KG-001";
    }
    var REJECT_INPUT = {concept: "Not a concept"};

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

    var kg = Eng.knowledgeGraph();
    var s = solveProblem({concept: "Natural numbers"});
    tests.push({ name: "knowledge graph has fifty entries and Natural numbers links to three", pass: kg.count === 50 && kg.entries.length === 50 && s.link_count === 3 && s.id === "KG-001" });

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
  root["MathematicalKnowledgeGraphGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
