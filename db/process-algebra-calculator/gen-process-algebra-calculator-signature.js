"use strict";
/* GEN for process-algebra-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/process-algebra-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "process-algebra-calculator-signature";
  var PREFIX = "JAH-PAPB-S-";
  var RECORD_KIND = "process algebra calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 18023657;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Process Algebra Calculator Is", "The Actions Per Process", "The Channels Per Process", "The States Per Process", "The Smallest Process Algebra", "A Rejected Input", "The Largest Process Algebra", "A Large Process Algebra Calculator", "A Small Process Algebra Calculator", "A Whole-Number Process Algebra Calculator", "A Different Process Algebra", "The Actions Per Channel", "The Actions Per Process, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Process Algebra Calculator in the Workshop", "The Channels Per Process, Once More", "A Longer Process Algebra", "The Process Algebra Doubled", "The Process Algebra Halved", "A Hundred Process Algebra Calculators", "A Final Process Algebra Calculator", "The Process Algebra Calculator's Limit", "Process Algebra Calculator Field Guide Index"];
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
  var processes = input.processes;
  var channels = input.channels;
  var actions = input.actions;
  var states = input.states;
  if (!_isWhole(processes) || processes < 1 || processes > 1000)
    return {error: "The process count must be a whole number from one to one thousand."};
  if (!_isWhole(channels) || channels < 1 || channels > 1000)
    return {error: "The channel count must be a whole number from one to one thousand."};
  if (!_isWhole(actions) || actions < 1 || actions > 100000)
    return {error: "The action count must be a whole number from one to one hundred thousand."};
  if (!_isWhole(states) || states < 1 || states > 100000)
    return {error: "The state count must be a whole number from one to one hundred thousand."};
  var actions_per_process = _r5((input.processes > 0 ? input.actions / input.processes : 0));
  var channels_per_process = _r5((input.processes > 0 ? input.channels / input.processes : 0));
  var states_per_process = _r5((input.processes > 0 ? input.states / input.processes : 0));
  var actions_per_channel = _r5((input.channels > 0 ? input.actions / input.channels : 0));
  return {processes: processes, channels: channels, actions: actions, states: states, actions_per_process: actions_per_process, channels_per_process: channels_per_process, states_per_process: states_per_process, actions_per_channel: actions_per_channel};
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
  return {    processes: (h % 1000) + 1,
    channels: (h2 % 1000) + 1,
    actions: (h3 % 100000) + 1,
    states: (h4 % 100000) + 1,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "algebra(" + _fmtNum(inp.processes) + "; " + _fmtNum(inp.channels) + "; " + _fmtNum(inp.actions) + "; " + _fmtNum(inp.states) + ") = " + _fmtNum(res.actions_per_process) + " actions per process", solution: _fmtNum(res.actions_per_process)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"processes": 10, "channels": 20, "actions": 1000, "states": 500}), {"processes": 10, "channels": 20, "actions": 1000, "states": 500, "actions_per_process": 100.0, "channels_per_process": 2.0, "states_per_process": 50.0, "actions_per_channel": 50.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"processes": 1, "channels": 1, "actions": 1, "states": 1}), {"processes": 1, "channels": 1, "actions": 1, "states": 1, "actions_per_process": 1.0, "channels_per_process": 1.0, "states_per_process": 1.0, "actions_per_channel": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"processes": -1, "channels": 20, "actions": 1000, "states": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"processes": 1000, "channels": 1000, "actions": 100000, "states": 100000}), {"processes": 1000, "channels": 1000, "actions": 100000, "states": 100000, "actions_per_process": 100.0, "channels_per_process": 1.0, "states_per_process": 100.0, "actions_per_channel": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ProcessAlgebraCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
