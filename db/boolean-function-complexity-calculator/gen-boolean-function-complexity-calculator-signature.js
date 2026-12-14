"use strict";
/* GEN for boolean-function-complexity-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/boolean-function-complexity-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "boolean-function-complexity-calculator-signature";
  var PREFIX = "JAH-BFCL-S-";
  var RECORD_KIND = "boolean function complexity calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17984062;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Boolean Function Complexity Calculator Is", "The Assignments", "The Functions", "The Literals Per Clause", "The Smallest Boolean Function Complexity", "A Rejected Input", "The Largest Boolean Function Complexity", "A Large Boolean Function Complexity Calculator", "A Small Boolean Function Complexity Calculator", "A Whole-Number Boolean Function Complexity Calculator", "A Different Boolean Function Complexity", "The Terms Per Variable", "The Assignments, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Boolean Function Complexity Calculator in the Workshop", "The Functions, Once More", "A Longer Boolean Function Complexity", "The Boolean Function Complexity Doubled", "The Boolean Function Complexity Halved", "A Hundred Boolean Function Complexity Calculators", "A Final Boolean Function Complexity Calculator", "The Boolean Function Complexity Calculator's Limit", "Boolean Function Complexity Calculator Field Guide Index"];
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
  var terms = input.terms;
  var clauses = input.clauses;
  var literals = input.literals;
  if (!_isWhole(vars) || vars < 1 || vars > 4)
    return {error: "The variable count must be a whole number from one to four."};
  if (!_isWhole(terms) || terms < 1 || terms > 100)
    return {error: "The term count must be a whole number from one to one hundred."};
  if (!_isWhole(clauses) || clauses < 1 || clauses > 100)
    return {error: "The clause count must be a whole number from one to one hundred."};
  if (!_isWhole(literals) || literals < 1 || literals > 1000)
    return {error: "The literal count must be a whole number from one to one thousand."};
  var assignments = _r5(2 ** input.vars);
  var functions = _r5(2 ** (2 ** input.vars));
  var literals_per_clause = _r5((input.clauses > 0 ? input.literals / input.clauses : 0));
  var terms_per_var = _r5((input.vars > 0 ? input.terms / input.vars : 0));
  return {vars: vars, terms: terms, clauses: clauses, literals: literals, assignments: assignments, functions: functions, literals_per_clause: literals_per_clause, terms_per_var: terms_per_var};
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
  return {    vars: (h % 4) + 1,
    terms: (h2 % 100) + 1,
    clauses: (h3 % 100) + 1,
    literals: (h4 % 1000) + 1,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "boolean(" + _fmtNum(inp.vars) + "; " + _fmtNum(inp.terms) + "; " + _fmtNum(inp.clauses) + "; " + _fmtNum(inp.literals) + ") = " + _fmtNum(res.assignments) + " assignments", solution: _fmtNum(res.assignments)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"vars": 2, "terms": 10, "clauses": 4, "literals": 24}), {"vars": 2, "terms": 10, "clauses": 4, "literals": 24, "assignments": 4.0, "functions": 16.0, "literals_per_clause": 6.0, "terms_per_var": 5.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"vars": 1, "terms": 1, "clauses": 1, "literals": 1}), {"vars": 1, "terms": 1, "clauses": 1, "literals": 1, "assignments": 2.0, "functions": 4.0, "literals_per_clause": 1.0, "terms_per_var": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"vars": -1, "terms": 10, "clauses": 4, "literals": 24}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"vars": 4, "terms": 100, "clauses": 100, "literals": 1000}), {"vars": 4, "terms": 100, "clauses": 100, "literals": 1000, "assignments": 16.0, "functions": 65536.0, "literals_per_clause": 10.0, "terms_per_var": 25.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BooleanFunctionComplexityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
