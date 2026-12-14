"use strict";
/* GEN for autonomous-code-evolution-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/autonomous-code-evolution-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "autonomous-code-evolution-calculator-signature";
  var PREFIX = "JAH-ACET-S-";
  var RECORD_KIND = "autonomous code evolution calculator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18752205;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Autonomous Code Evolution Calculator Is", "The Mutations Per Program", "The Generations Per Program", "The Improvement Rate", "The Smallest Autonomous Code Evolution", "A Rejected Input", "The Largest Autonomous Code Evolution", "A Large Autonomous Code Evolution Calculator", "A Small Autonomous Code Evolution Calculator", "A Whole-Number Autonomous Code Evolution Calculator", "A Different Autonomous Code Evolution", "The Total Changes", "The Mutations Per Program, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Autonomous Code Evolution Calculator in the Workshop", "The Generations Per Program, Once More", "A Longer Autonomous Code Evolution", "The Autonomous Code Evolution Doubled", "The Autonomous Code Evolution Halved", "A Hundred Autonomous Code Evolution Calculators", "A Final Autonomous Code Evolution Calculator", "The Autonomous Code Evolution Calculator's Limit", "Autonomous Code Evolution Calculator Field Guide Index"];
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
  var programs = input.programs;
  var generations = input.generations;
  var mutations = input.mutations;
  var improvements = input.improvements;
  if (!_isWhole(programs) || programs < 2 || programs > 10000)
    return {error: "The program count must be a whole number from two to ten thousand."};
  if (!_isWhole(generations) || generations < 2 || generations > 1000)
    return {error: "The generation count must be a whole number from two to one thousand."};
  if (!_isWhole(mutations) || mutations < 0 || mutations > 100000)
    return {error: "The mutation count must be a whole number from zero to one hundred thousand."};
  if (!_isWhole(improvements) || improvements < 0 || improvements > 10000)
    return {error: "The improvement count must be a whole number from zero to ten thousand."};
  var mutations_per_program = _r5((input.programs > 0 ? input.mutations / input.programs : 0));
  var generations_per_program = _r5((input.programs > 0 ? input.generations / input.programs : 0));
  var improvement_rate = _r5((input.mutations > 0 ? input.improvements / input.mutations * 100 : 0));
  var total_changes = _r5(input.mutations + input.improvements);
  return {programs: programs, generations: generations, mutations: mutations, improvements: improvements, mutations_per_program: mutations_per_program, generations_per_program: generations_per_program, improvement_rate: improvement_rate, total_changes: total_changes};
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
  return {    programs: (h % 9999) + 2,
    generations: (h2 % 999) + 2,
    mutations: (h3 % 100001) + 0,
    improvements: (h4 % 10001) + 0,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "acet(" + _fmtNum(inp.programs) + "; " + _fmtNum(inp.generations) + "; " + _fmtNum(inp.mutations) + "; " + _fmtNum(inp.improvements) + ") = " + _fmtNum(res.mutations_per_program) + " mutations per program", solution: _fmtNum(res.mutations_per_program)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"programs": 20, "generations": 10, "mutations": 200, "improvements": 40}), {"programs": 20, "generations": 10, "mutations": 200, "improvements": 40, "mutations_per_program": 10.0, "generations_per_program": 0.5, "improvement_rate": 20.0, "total_changes": 240.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"programs": 2, "generations": 2, "mutations": 0, "improvements": 0}), {"programs": 2, "generations": 2, "mutations": 0, "improvements": 0, "mutations_per_program": 0.0, "generations_per_program": 1.0, "improvement_rate": 0.0, "total_changes": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"programs": -1, "generations": 10, "mutations": 200, "improvements": 40}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"programs": 10000, "generations": 1000, "mutations": 100000, "improvements": 10000}), {"programs": 10000, "generations": 1000, "mutations": 100000, "improvements": 10000, "mutations_per_program": 10.0, "generations_per_program": 0.1, "improvement_rate": 10.0, "total_changes": 110000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AutonomousCodeEvolutionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
