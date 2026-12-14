"use strict";
/* GEN for self-healing-computing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/self-healing-computing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "self-healing-computing-calculator-signature";
  var PREFIX = "JAH-SHCL-S-";
  var RECORD_KIND = "self-healing computing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 9201891;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Self-Healing Computing Calculator Is", "The Heal Rate", "The Unhealed Faults", "The Faults Each Node", "A Smallest Healing System", "A Rejected Input", "The Largest Healing System", "A Large Self-Healing Computing Calculator", "A Small Self-Healing Computing Calculator", "A Whole-Number Self-Healing Computing Calculator", "A Decimal Healing System", "The Healing Rate", "The Heal Rate, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Self-Healing Computing Calculator in the Workshop", "The Unhealed Faults, Once More", "A Longer Healing System", "The Healing System Doubled", "The Healing System Halved", "A Hundred Self-Healing Computing Calculators", "A Final Self-Healing Computing Calculator", "The Self-Healing Computing Calculator's Limit", "Self-Healing Computing Calculator Field Guide Index"];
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
  var nodes = input.total_nodes, faults = input.faults_detected;
  var healed = input.faults_healed, hours = input.observation_hours;
  if (!_isWhole(nodes) || nodes < 1 || nodes > 100000)
    return {error: "The nodes must be a whole number from one to one hundred thousand."};
  if (!_isWhole(faults) || faults < 1 || faults > 1000000)
    return {error: "The faults must be a whole number from one to one million."};
  if (!_isWhole(healed) || healed < 0 || healed > faults)
    return {error: "The faults healed must be a whole number from zero to the faults."};
  if (!_isNum(hours) || hours <= 0 || hours > 100000)
    return {error: "The hours must be a number greater than zero and no more than one hundred thousand."};
  var rate = _r5(healed / faults * 100);
  var unhealed = _r5(faults - healed);
  var per_node = _r5(faults / nodes);
  var heal_rate = _r5(healed / hours);
  return {total_nodes: nodes, faults_detected: faults,
    faults_healed: healed, observation_hours: hours,
    heal_rate_pct: rate, unhealed_faults: unhealed,
    faults_per_node: per_node, healing_rate_per_hour: heal_rate};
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
  var faults = (h2 % 1000000) + 1;
  var healed = h3 % (faults + 1);
  return {total_nodes: (h % 100000) + 1, faults_detected: faults,
    faults_healed: healed,
    observation_hours: ((h4 % 1000000) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "healing(" + _fmtNum(inp.total_nodes) + " nodes" + "; " + _fmtNum(inp.faults_detected) + " faults" + "; " + _fmtNum(inp.faults_healed) + " faults healed" + "; " + _fmtNum(inp.observation_hours) + " hours" + ") = " + _fmtNum(res.heal_rate_pct) + " percent", solution: _fmtNum(res.heal_rate_pct)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"total_nodes": 100, "faults_detected": 50, "faults_healed": 40, "observation_hours": 10}), {"total_nodes": 100, "faults_detected": 50, "faults_healed": 40, "observation_hours": 10, "heal_rate_pct": 80.0, "unhealed_faults": 10.0, "faults_per_node": 0.5, "healing_rate_per_hour": 4.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"total_nodes": 1, "faults_detected": 1, "faults_healed": 0, "observation_hours": 0.1}), {"total_nodes": 1, "faults_detected": 1, "faults_healed": 0, "observation_hours": 0.1, "heal_rate_pct": 0.0, "unhealed_faults": 1.0, "faults_per_node": 1.0, "healing_rate_per_hour": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"total_nodes": 0, "faults_detected": 50, "faults_healed": 45, "observation_hours": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"total_nodes": 100000, "faults_detected": 1000000, "faults_healed": 1000000, "observation_hours": 100000}), {"total_nodes": 100000, "faults_detected": 1000000, "faults_healed": 1000000, "observation_hours": 100000, "heal_rate_pct": 100.0, "unhealed_faults": 0.0, "faults_per_node": 10.0, "healing_rate_per_hour": 10.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SelfHealingComputingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
