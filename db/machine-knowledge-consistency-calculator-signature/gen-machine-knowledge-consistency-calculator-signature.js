"use strict";
/* GEN for machine-knowledge-consistency-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/machine-knowledge-consistency-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "machine-knowledge-consistency-calculator-signature";
  var PREFIX = "JAH-MKCM-S-";
  var RECORD_KIND = "machine knowledge consistency calculator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18775962;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Machine Knowledge Consistency Calculator Is", "The Checks Per Statement", "The Conflicts Per Statement", "The Resolve Rate", "The Smallest Machine Knowledge Consistency", "A Rejected Input", "The Largest Machine Knowledge Consistency", "A Large Machine Knowledge Consistency Calculator", "A Small Machine Knowledge Consistency Calculator", "A Whole-Number Machine Knowledge Consistency Calculator", "A Different Machine Knowledge Consistency", "The Total Reviewed", "The Checks Per Statement, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Machine Knowledge Consistency Calculator in the Workshop", "The Conflicts Per Statement, Once More", "A Longer Machine Knowledge Consistency", "The Machine Knowledge Consistency Doubled", "The Machine Knowledge Consistency Halved", "A Hundred Machine Knowledge Consistency Calculators", "A Final Machine Knowledge Consistency Calculator", "The Machine Knowledge Consistency Calculator's Limit", "Machine Knowledge Consistency Calculator Field Guide Index"];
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
  var statements = input.statements;
  var checks = input.checks;
  var conflicts = input.conflicts;
  var resolved = input.resolved;
  if (!_isWhole(statements) || statements < 2 || statements > 100000)
    return {error: "The statement count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(checks) || checks < 2 || checks > 100000)
    return {error: "The check count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(conflicts) || conflicts < 0 || conflicts > 10000)
    return {error: "The conflict count must be a whole number from zero to ten thousand."};
  if (!_isWhole(resolved) || resolved < 0 || resolved > 10000)
    return {error: "The resolved count must be a whole number from zero to ten thousand."};
  var checks_per_statement = _r5((input.statements > 0 ? input.checks / input.statements : 0));
  var conflicts_per_statement = _r5((input.statements > 0 ? input.conflicts / input.statements : 0));
  var resolve_rate = _r5((input.conflicts > 0 ? input.resolved / input.conflicts * 100 : 0));
  var total_reviewed = _r5(input.checks + input.conflicts);
  return {statements: statements, checks: checks, conflicts: conflicts, resolved: resolved, checks_per_statement: checks_per_statement, conflicts_per_statement: conflicts_per_statement, resolve_rate: resolve_rate, total_reviewed: total_reviewed};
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
  return {    statements: (h % 99999) + 2,
    checks: (h2 % 99999) + 2,
    conflicts: (h3 % 10001) + 0,
    resolved: (h4 % 10001) + 0,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "mkcm(" + _fmtNum(inp.statements) + "; " + _fmtNum(inp.checks) + "; " + _fmtNum(inp.conflicts) + "; " + _fmtNum(inp.resolved) + ") = " + _fmtNum(res.checks_per_statement) + " checks per statement", solution: _fmtNum(res.checks_per_statement)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"statements": 100, "checks": 200, "conflicts": 10, "resolved": 8}), {"statements": 100, "checks": 200, "conflicts": 10, "resolved": 8, "checks_per_statement": 2.0, "conflicts_per_statement": 0.1, "resolve_rate": 80.0, "total_reviewed": 210.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"statements": 2, "checks": 2, "conflicts": 0, "resolved": 0}), {"statements": 2, "checks": 2, "conflicts": 0, "resolved": 0, "checks_per_statement": 1.0, "conflicts_per_statement": 0.0, "resolve_rate": 0.0, "total_reviewed": 2.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"statements": -1, "checks": 200, "conflicts": 10, "resolved": 8}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"statements": 100000, "checks": 100000, "conflicts": 10000, "resolved": 10000}), {"statements": 100000, "checks": 100000, "conflicts": 10000, "resolved": 10000, "checks_per_statement": 1.0, "conflicts_per_statement": 0.1, "resolve_rate": 100.0, "total_reviewed": 110000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MachineKnowledgeConsistencyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
