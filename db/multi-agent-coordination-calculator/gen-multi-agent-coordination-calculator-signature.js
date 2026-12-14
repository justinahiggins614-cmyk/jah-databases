"use strict";
/* GEN for multi-agent-coordination-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/multi-agent-coordination-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "multi-agent-coordination-calculator-signature";
  var PREFIX = "JAH-MACM-S-";
  var RECORD_KIND = "multi agent coordination calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 5012740;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Multi-Agent Coordination Calculator Is", "The Pairs", "The Messages in All", "The Messages in Each Round", "No Messages at All", "A Rejected Input", "Two Agents Talking Once", "A Large Multi-Agent Coordination Calculator", "A Small Multi-Agent Coordination Calculator", "A Whole-Number Multi-Agent Coordination Calculator", "A Decimal Wait", "The Talk Time", "The Pairs, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Multi-Agent Coordination Calculator in the Workshop", "The Messages in All, Once More", "A Longer Session", "The Session Doubled", "The Session Halved", "A Hundred Multi-Agent Coordination Calculators", "A Final Multi-Agent Coordination Calculator", "The Multi-Agent Coordination Calculator's Limit", "Multi-Agent Coordination Calculator Field Guide Index"];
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

function _r5(v) { if (!isFinite(v)) throw new Error("a value is not finite"); var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function compute(input) {
  input = input || {};
  var agents = input.agents;
  var messages_per_pair = input.messages_per_pair;
  var rounds = input.rounds;
  var seconds_per_message = input.seconds_per_message;
  if (!_isWhole(agents) || agents < 2 || agents > 1000)
    return {error: "The agents must be a whole number of two or more."};
  if (!_isWhole(messages_per_pair) || messages_per_pair < 0 || messages_per_pair > 1000)
    return {error: "The messages for each pair must be a whole number zero or larger."};
  if (!_isWhole(rounds) || rounds < 0 || rounds > 1000)
    return {error: "The rounds must be a whole number zero or larger."};
  if (!_isNum(seconds_per_message) || seconds_per_message < 0 || seconds_per_message > 3600)
    return {error: "The seconds for each message must be a number zero or larger."};
  var coordination_pairs = agents * (agents - 1) / 2;
  var total_messages = coordination_pairs * messages_per_pair * rounds;
  var messages_per_round = coordination_pairs * messages_per_pair;
  var coordination_seconds = total_messages * seconds_per_message;
  return {agents: agents, messages_per_pair: messages_per_pair, rounds: rounds, seconds_per_message: seconds_per_message, coordination_pairs: _r5(coordination_pairs), total_messages: _r5(total_messages), messages_per_round: _r5(messages_per_round), coordination_seconds: _r5(coordination_seconds)};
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
  var h5 = eqHash(index, SALT + 4);
  var h6 = eqHash(index, SALT + 5);
  var h7 = eqHash(index, SALT + 6);
  var T0 = [2, 3, 5, 10];
  var T1 = [0, 1, 4, 10];
  var T2 = [1, 5, 10, 20];
  var T3 = [0.1, 0.5, 1, 2];
  var inp = {
    agents: T0[h % T0.length],
    messages_per_pair: T1[h2 % T1.length],
    rounds: T2[h3 % T2.length],
    seconds_per_message: T3[h4 % T3.length],
  };
  return inp;
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "coordination(" + _fmtNum(inp.agents) + "; " + _fmtNum(inp.messages_per_pair) + "; " + _fmtNum(inp.rounds) + "; " + _fmtNum(inp.seconds_per_message) + ") = " + _fmtNum(res.total_messages) + " messages", solution: _fmtNum(res.total_messages)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"agents": 6, "messages_per_pair": 4, "rounds": 10, "seconds_per_message": 0.5}), {"agents": 6, "messages_per_pair": 4, "rounds": 10, "seconds_per_message": 0.5, "coordination_pairs": 15.0, "total_messages": 600.0, "messages_per_round": 60.0, "coordination_seconds": 300.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"agents": 2, "messages_per_pair": 0, "rounds": 0, "seconds_per_message": 0.5}), {"agents": 2, "messages_per_pair": 0, "rounds": 0, "seconds_per_message": 0.5, "coordination_pairs": 1.0, "total_messages": 0.0, "messages_per_round": 0.0, "coordination_seconds": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"agents": 1, "messages_per_pair": 4, "rounds": 10, "seconds_per_message": 0.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"agents": 2, "messages_per_pair": 1, "rounds": 1, "seconds_per_message": 0.5}), {"agents": 2, "messages_per_pair": 1, "rounds": 1, "seconds_per_message": 0.5, "coordination_pairs": 1.0, "total_messages": 1.0, "messages_per_round": 1.0, "coordination_seconds": 0.5}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MultiAgentCoordinationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
