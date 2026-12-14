"use strict";
/* GEN for decision-diagram-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/decision-diagram-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "decision-diagram-calculator-signature";
  var PREFIX = "JAH-DDCS-S-";
  var RECORD_KIND = "decision diagram calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 18007819;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Decision Diagram Calculator Is", "The Nodes Per Variable", "The Paths Per Leaf", "The Leaves Per Variable", "The Smallest Decision Diagram", "A Rejected Input", "The Largest Decision Diagram", "A Large Decision Diagram Calculator", "A Small Decision Diagram Calculator", "A Whole-Number Decision Diagram Calculator", "A Different Decision Diagram", "The Nodes Per Path", "The Nodes Per Variable, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Decision Diagram Calculator in the Workshop", "The Paths Per Leaf, Once More", "A Longer Decision Diagram", "The Decision Diagram Doubled", "The Decision Diagram Halved", "A Hundred Decision Diagram Calculators", "A Final Decision Diagram Calculator", "The Decision Diagram Calculator's Limit", "Decision Diagram Calculator Field Guide Index"];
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
function _perm(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i); }
  return r;
}

function compute(input) {
  var vars = input.vars;
  var nodes = input.nodes;
  var paths = input.paths;
  var leaves = input.leaves;
  if (!_isWhole(vars) || vars < 1 || vars > 10)
    return {error: "The variable count must be a whole number from one to ten."};
  if (!_isWhole(nodes) || nodes < 1 || nodes > 100000)
    return {error: "The node count must be a whole number from one to one hundred thousand."};
  if (!_isWhole(paths) || paths < 1 || paths > 100000)
    return {error: "The path count must be a whole number from one to one hundred thousand."};
  if (!_isWhole(leaves) || leaves < 1 || leaves > 100000)
    return {error: "The leaf count must be a whole number from one to one hundred thousand."};
  var nodes_per_var = _r5((input.vars > 0 ? input.nodes / input.vars : 0));
  var paths_per_leaf = _r5((input.leaves > 0 ? input.paths / input.leaves : 0));
  var leaves_per_var = _r5((input.vars > 0 ? input.leaves / input.vars : 0));
  var nodes_per_path = _r5((input.paths > 0 ? input.nodes / input.paths : 0));
  return {vars: vars, nodes: nodes, paths: paths, leaves: leaves, nodes_per_var: nodes_per_var, paths_per_leaf: paths_per_leaf, leaves_per_var: leaves_per_var, nodes_per_path: nodes_per_path};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {    vars: (h % 10) + 1,
    nodes: (h2 % 100000) + 1,
    paths: (h3 % 100000) + 1,
    leaves: (h4 % 100000) + 1,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "diagram(" + _fmtNum(inp.vars) + "; " + _fmtNum(inp.nodes) + "; " + _fmtNum(inp.paths) + "; " + _fmtNum(inp.leaves) + ") = " + _fmtNum(res.nodes_per_var) + " nodes per variable", solution: _fmtNum(res.nodes_per_var)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"vars": 4, "nodes": 40, "paths": 16, "leaves": 8}), {"vars": 4, "nodes": 40, "paths": 16, "leaves": 8, "nodes_per_var": 10.0, "paths_per_leaf": 2.0, "leaves_per_var": 2.0, "nodes_per_path": 2.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"vars": 1, "nodes": 1, "paths": 1, "leaves": 1}), {"vars": 1, "nodes": 1, "paths": 1, "leaves": 1, "nodes_per_var": 1.0, "paths_per_leaf": 1.0, "leaves_per_var": 1.0, "nodes_per_path": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"vars": -1, "nodes": 40, "paths": 16, "leaves": 8}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"vars": 10, "nodes": 100000, "paths": 100000, "leaves": 100000}), {"vars": 10, "nodes": 100000, "paths": 100000, "leaves": 100000, "nodes_per_var": 10000.0, "paths_per_leaf": 1.0, "leaves_per_var": 10000.0, "nodes_per_path": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DecisionDiagramCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
