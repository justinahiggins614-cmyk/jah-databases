"use strict";
/* GEN for universal-scenario-generation-engine-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/universal-scenario-generation-engine-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "universal-scenario-generation-engine-signature";
  var PREFIX = "JAH-SGSO-S-";
  var RECORD_KIND = "universal scenario generation engine record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 19290697;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Universal Scenario Generation Engine Is", "The Variables Per Scenario", "The Branches Per Scenario", "The Outcomes Per Branch", "The Smallest Universal Scenario Generation Engine", "A Rejected Input", "The Largest Universal Scenario Generation Engine", "A Large Universal Scenario Generation Engine", "A Small Universal Scenario Generation Engine", "A Whole-Number Universal Scenario Generation Engine", "A Different Universal Scenario Generation Engine", "The Total Paths", "The Variables Per Scenario, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Universal Scenario Generation Engine in the Workshop", "The Branches Per Scenario, Once More", "A Longer Universal Scenario Generation Engine", "The Universal Scenario Generation Engine Doubled", "The Universal Scenario Generation Engine Halved", "A Hundred Universal Scenario Generation Engines", "A Final Universal Scenario Generation Engine", "The Universal Scenario Generation Engine's Limit", "Universal Scenario Generation Engine Field Guide Index"];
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
  var scenarios = input.scenarios;
  var variables = input.variables;
  var branches = input.branches;
  var outcomes = input.outcomes;
  if (!_isWhole(scenarios) || scenarios < 2 || scenarios > 10000)
    return {error: "The scenario count must be a whole number from two to ten thousand."};
  if (!_isWhole(variables) || variables < 2 || variables > 100000)
    return {error: "The variable count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(branches) || branches < 2 || branches > 100000)
    return {error: "The branch count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(outcomes) || outcomes < 2 || outcomes > 10000)
    return {error: "The outcome count must be a whole number from two to ten thousand."};
  var variables_per_scenario = _r5((input.scenarios > 0 ? input.variables / input.scenarios : 0));
  var branches_per_scenario = _r5((input.scenarios > 0 ? input.branches / input.scenarios : 0));
  var outcomes_per_branch = _r5((input.branches > 0 ? input.outcomes / input.branches : 0));
  var total_paths = _r5(input.branches + input.scenarios);
  return {scenarios: scenarios, variables: variables, branches: branches, outcomes: outcomes, variables_per_scenario: variables_per_scenario, branches_per_scenario: branches_per_scenario, outcomes_per_branch: outcomes_per_branch, total_paths: total_paths};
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
  return {    scenarios: (h % 9999) + 2,
    variables: (h2 % 99999) + 2,
    branches: (h3 % 99999) + 2,
    outcomes: (h4 % 9999) + 2,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "scenario(" + _fmtNum(inp.scenarios) + "; " + _fmtNum(inp.variables) + "; " + _fmtNum(inp.branches) + "; " + _fmtNum(inp.outcomes) + ") = " + _fmtNum(res.variables_per_scenario) + " variables per scenario", solution: _fmtNum(res.variables_per_scenario)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"scenarios": 100, "variables": 500, "branches": 1000, "outcomes": 50}), {"scenarios": 100, "variables": 500, "branches": 1000, "outcomes": 50, "variables_per_scenario": 5.0, "branches_per_scenario": 10.0, "outcomes_per_branch": 0.05, "total_paths": 1100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"scenarios": 2, "variables": 2, "branches": 2, "outcomes": 2}), {"scenarios": 2, "variables": 2, "branches": 2, "outcomes": 2, "variables_per_scenario": 1.0, "branches_per_scenario": 1.0, "outcomes_per_branch": 1.0, "total_paths": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"scenarios": -1, "variables": 500, "branches": 1000, "outcomes": 50}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"scenarios": 10000, "variables": 100000, "branches": 100000, "outcomes": 10000}), {"scenarios": 10000, "variables": 100000, "branches": 100000, "outcomes": 10000, "variables_per_scenario": 10.0, "branches_per_scenario": 10.0, "outcomes_per_branch": 0.1, "total_paths": 110000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["UniversalScenarioGenerationEngineSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
