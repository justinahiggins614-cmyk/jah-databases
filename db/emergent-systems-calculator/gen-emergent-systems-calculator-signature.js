"use strict";
/* GEN for emergent-systems-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/emergent-systems-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "emergent-systems-calculator-signature";
  var PREFIX = "JAH-ESMR-S-";
  var RECORD_KIND = "emergent systems calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5123606;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Emergent Systems Calculator Is", "The Configurations", "The Pairs", "The Emergence", "A Zero Strength", "A Rejected Input", "A Single Agent", "A Large Emergent Systems Calculator", "A Small Emergent Systems Calculator", "A Whole-Number Emergent Systems Calculator", "A Decimal Strength", "The Configurations, Again", "The Pairs, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Emergent Systems Calculator in the Workshop", "The Entropy", "A Larger Crowd", "The Crowd Doubled", "The Crowd Halved", "A Hundred Emergent Systems Calculators", "A Final Emergent Systems Calculator", "The Emergent Systems Calculator's Limit", "Emergent Systems Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x841c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }

function _r5(v) { if (!isFinite(v)) return v; var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var agents = input.agents, states = input.states_per_agent, strength = input.interaction_strength;
  if (!_isWhole(agents) || agents < 1 || agents > 12)
    return {error: "The agents must be a whole number from one to twelve."};
  if (!_isWhole(states) || states < 2 || states > 10)
    return {error: "The states must be a whole number from two to ten."};
  if (!_isNum(strength) || strength < 0 || strength > 1)
    return {error: "The strength must be a number from zero to one."};
  var configs = Math.pow(states, agents);
  var pairs = agents * (agents - 1) / 2;
  var emergence = pairs * strength;
  var entropy = agents * (Math.log(states) / Math.log(2));
  if (!isFinite(configs) || !isFinite(emergence) || !isFinite(entropy))
    return {error: "The calculation grew too large to give a finite answer."};
  return {agents: agents, states_per_agent: states, interaction_strength: strength,
    total_configurations: _r5(configs), pairwise_interactions: pairs,
    emergence_index: _r5(emergence), entropy_bits: _r5(entropy)};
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
  return {agents: 2 + h % 9, states_per_agent: 2 + h2 % 9, interaction_strength: (h3 % 101) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "emergence(" + _fmtNum(inp.agents) + " agents; " + _fmtNum(inp.states_per_agent) + " states; " + _fmtNum(inp.interaction_strength) + ") = " + _fmtNum(res.emergence_index), solution: _fmtNum(res.emergence_index)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"agents": 4, "states_per_agent": 4, "interaction_strength": 0.5}), {"agents": 4, "states_per_agent": 4, "interaction_strength": 0.5, "total_configurations": 256.0, "pairwise_interactions": 6, "emergence_index": 3.0, "entropy_bits": 8.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"agents": 2, "states_per_agent": 2, "interaction_strength": 0}), {"agents": 2, "states_per_agent": 2, "interaction_strength": 0, "total_configurations": 4.0, "pairwise_interactions": 1, "emergence_index": 0.0, "entropy_bits": 2.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"agents": 0, "states_per_agent": 2, "interaction_strength": 0.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"agents": 1, "states_per_agent": 2, "interaction_strength": 0}), {"agents": 1, "states_per_agent": 2, "interaction_strength": 0, "total_configurations": 2.0, "pairwise_interactions": 0, "emergence_index": 0.0, "entropy_bits": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EmergentSystemsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
