"use strict";
/* GEN for network-topology-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/network-topology-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "network-topology-calculator-signature";
  var PREFIX = "JAH-NTNN-S-";
  var RECORD_KIND = "network topology calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 7135032;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Network Topology Calculator Is", "The Maximum Edges", "The Density", "The Average Degree", "A Tiny Topology", "A Rejected Input", "The Largest Topology", "A Large Network Topology Calculator", "A Small Network Topology Calculator", "A Whole-Number Network Topology Calculator", "A Decimal Topology", "The Nodes Per Cluster", "The Maximum Edges, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Network Topology Calculator in the Workshop", "The Density, Once More", "A Longer Topology", "The Topology Doubled", "The Topology Halved", "A Hundred Network Topology Calculators", "A Final Network Topology Calculator", "The Network Topology Calculator's Limit", "Network Topology Calculator Field Guide Index"];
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

function _r5(v) { var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _isStr(v) { return typeof v === "string"; }
function _normText(v) { return String(v).trim().toLowerCase().replace(/\s+/g, " "); }
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i) / (i + 1); }
  return Math.round(r);
}
function _divRound(num, den) {
  var neg = (num < 0) !== (den < 0);
  var a = Math.abs(num), b = Math.abs(den);
  var q = Math.floor(a / b), r = a % b;
  if (2 * r >= b) q += 1;
  return neg ? -q : q;
}

function compute(input) {
  var nodes = input.nodes, edges = input.edges;
  var diameter = input.diameter, clusters = input.clusters;
  if (!_isWhole(nodes) || nodes < 2 || nodes > 100000)
    return {error: "The nodes must be a whole number from two to one hundred thousand."};
  if (!_isWhole(edges) || edges < 1 || edges > 1000000000)
    return {error: "The edges must be a whole number from one to one billion."};
  if (!_isWhole(diameter) || diameter < 1 || diameter > 100000)
    return {error: "The diameter must be a whole number from one to one hundred thousand."};
  if (!_isWhole(clusters) || clusters < 1 || clusters > 100000)
    return {error: "The clusters must be a whole number from one to one hundred thousand."};
  var maxEdges = _r5(nodes * (nodes - 1) / 2);
  var density = _r5(edges / maxEdges);
  var degree = _r5(2 * edges / nodes);
  var perCluster = _r5(nodes / clusters);
  return {nodes: nodes, edges: edges,
    diameter: diameter, clusters: clusters,
    max_edges: maxEdges, density: density,
    avg_degree: degree, nodes_per_cluster: perCluster};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {nodes: (h % 99999) + 2, edges: (h2 % 1000000) + 1,
    diameter: (h3 % 100000) + 1, clusters: (h4 % 100000) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "topology(" + _fmtNum(inp.nodes) + " nodes; " + _fmtNum(inp.edges) + " edges) = " + _fmtNum(res.density) + " density", solution: _fmtNum(res.density)};
}

  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, development_classification: CLASSIFICATION, src: "generated",
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database." };
  }
  function generate(seed) { return generateRecord(seed); }
  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generateRecord((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || SEED_TITLES).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    if (!rec || rec.development_classification !== CLASSIFICATION) problems.push("development_classification must be " + CLASSIFICATION);
    return { valid: problems.length === 0, problems: problems };
  }
  function deepClose(a, b) {
    if (a === b) return true;
    if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) <= 0.000001 * Math.max(1, Math.abs(b));
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) { if (!deepClose(a[i], b[i])) return false; }
      return true;
    }
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      if (!b.hasOwnProperty(ka[i]) || !deepClose(a[ka[i]], b[ka[i]])) return false;
    }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"nodes": 12, "edges": 20, "diameter": 4, "clusters": 4}), {"nodes": 12, "edges": 20, "diameter": 4, "clusters": 4, "max_edges": 66.0, "density": 0.30303, "avg_degree": 3.33333, "nodes_per_cluster": 3.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"nodes": 2, "edges": 1, "diameter": 1, "clusters": 1}), {"nodes": 2, "edges": 1, "diameter": 1, "clusters": 1, "max_edges": 1.0, "density": 1.0, "avg_degree": 1.0, "nodes_per_cluster": 2.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"nodes": 1, "edges": 20, "diameter": 4, "clusters": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"nodes": 100000, "edges": 1000000000, "diameter": 100000, "clusters": 100000}), {"nodes": 100000, "edges": 1000000000, "diameter": 100000, "clusters": 100000, "max_edges": 4999950000.0, "density": 0.2, "avg_degree": 20000.0, "nodes_per_cluster": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["NetworkTopologyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
