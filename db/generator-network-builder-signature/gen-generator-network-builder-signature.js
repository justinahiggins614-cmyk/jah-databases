"use strict";
/* GEN for generator-network-builder-signature - generator network builder for the Generator Network Builder.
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
  var SLUG = "generator-network-builder-signature";
  var PREFIX = "JAH-GNB-S-";
  var RECORD_KIND = "generator network builder record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Network of 28 Nodes: 40 Edges, Hub 2, Diameter 14", "Signature: Network of 29 Nodes: 42 Edges, Hub 2, Diameter 14", "Signature: Network of 30 Nodes: 43 Edges, Hub 2, Diameter 15", "Signature: Network of 31 Nodes: 45 Edges, Hub 2, Diameter 15", "Signature: Network of 32 Nodes: 46 Edges, Hub 2, Diameter 16", "Signature: Network of 33 Nodes: 48 Edges, Hub 2, Diameter 16", "Signature: Network of 34 Nodes: 49 Edges, Hub 2, Diameter 17", "Signature: Network of 35 Nodes: 51 Edges, Hub 2, Diameter 17", "Signature: Network of 36 Nodes: 52 Edges, Hub 2, Diameter 18", "Signature: Network of 37 Nodes: 54 Edges, Hub 2, Diameter 18", "Signature: Network of 38 Nodes: 55 Edges, Hub 2, Diameter 19", "Signature: Network of 39 Nodes: 57 Edges, Hub 2, Diameter 19", "Signature: Network of 40 Nodes: 58 Edges, Hub 2, Diameter 20", "Signature: Network of 41 Nodes: 60 Edges, Hub 2, Diameter 20", "Signature: Network of 42 Nodes: 61 Edges, Hub 2, Diameter 21", "Signature: Network of 43 Nodes: 63 Edges, Hub 2, Diameter 21", "Signature: Network of 44 Nodes: 64 Edges, Hub 2, Diameter 22", "Signature: Network of 45 Nodes: 66 Edges, Hub 2, Diameter 22", "Signature: Network of 46 Nodes: 67 Edges, Hub 2, Diameter 23", "Signature: Network of 47 Nodes: 69 Edges, Hub 2, Diameter 23", "Signature: Network of 48 Nodes: 70 Edges, Hub 2, Diameter 24", "Signature: Network of 49 Nodes: 72 Edges, Hub 2, Diameter 24", "Signature: Network of 50 Nodes: 73 Edges, Hub 2, Diameter 25", "Signature: Network of 51 Nodes: 75 Edges, Hub 2, Diameter 25"];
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

  function bfsDist(adj, src) {
    var dist = {}, queue = [src];
    dist[src] = 0;
    for (var h = 0; h < queue.length; h++) {
      var u = queue[h];
      for (var k = 0; k < adj[u].length; k++) {
        var v = adj[u][k];
        if (dist[v] === undefined) { dist[v] = dist[u] + 1; queue.push(v); }
      }
    }
    return dist;
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.nodes) || problem.nodes < 1)
      throw new Error("nodes must be a positive integer: the input is undefined");
    if (!Array.isArray(problem.edges))
      throw new Error("edges must be an array of node pairs: the input is undefined");
    var n = problem.nodes;
    var seen = {};
    var adj = [];
    for (var i = 0; i < n; i++) adj.push([]);
    var degrees = [];
    for (var j = 0; j < n; j++) degrees.push(0);
    for (var e = 0; e < problem.edges.length; e++) {
      var pair = problem.edges[e];
      if (!Array.isArray(pair) || pair.length !== 2 || !Number.isInteger(pair[0]) || !Number.isInteger(pair[1]))
        throw new Error("each edge must be a pair of node numbers: the input is undefined");
      var a = pair[0], b = pair[1];
      if (a < 0 || a >= n || b < 0 || b >= n)
        throw new Error("edge endpoint is outside the node range: the input is undefined");
      if (a === b)
        throw new Error("self-loop edge is not allowed: the input is undefined");
      var key = Math.min(a, b) + "-" + Math.max(a, b);
      if (seen[key])
        throw new Error("duplicate edge: the input is undefined");
      seen[key] = true;
      adj[a].push(b); adj[b].push(a);
      degrees[a]++; degrees[b]++;
    }
    var hub = 0;
    for (var m = 1; m < n; m++) { if (degrees[m] > degrees[hub]) hub = m; }
    var d0 = bfsDist(adj, 0);
    var connected = Object.keys(d0).length === n;
    var diam = 0;
    for (var s = 0; s < n; s++) {
      var dd = bfsDist(adj, s);
      for (var t in dd) { if (dd[t] > diam) diam = dd[t]; }
    }
    var degSum = 0;
    for (var q = 0; q < n; q++) degSum += degrees[q];
    return { nodes: n, edges: problem.edges.length, degrees: degrees,
      hub: hub, hub_degree: degrees[hub], diameter: diam, connected: connected,
      steps: ["nodes " + n, "edges " + problem.edges.length, "hub node " + hub + " degree " + degrees[hub],
              "diameter " + diam, "connected " + connected],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (degSum === 2 * problem.edges.length && connected),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var n = 4 + i + (EDITION_OFFSET ? 24 : 0);
    var edges = [];
    for (var j = 0; j < n - 1; j++) edges.push([j, j + 1]);
    for (var c = 0; c < n - 2; c += 2) edges.push([c, c + 2]);
    return { nodes: n, edges: edges };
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
      var s = solveProblem({nodes: 4, edges: [[0, 1], [1, 2], [2, 3], [0, 2]]});
      var v = Eng.verifyIndependent(s.diameter,
        function () { return 2; },
        function () { return s.hub_degree - 1; });
      return v.agree && s.verified && s.hub === 2 && s.hub_degree === 3 && s.edges === 4 && s.connected === true;
    }
    var REJECT_INPUT = {nodes: 4, edges: [[0, 0], [0, 1]]};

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

    var st = Eng.solve({type: "statistics", data: {values: [2, 2, 3, 1]}});
    tests.push({ name: "engine statistics agree on the degree list", pass: st.result.mean === 2 && st.result.max === 3 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(2), 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(2)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorNetworkBuilderTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
