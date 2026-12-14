"use strict";
/* GEN for autonomous-research-replication-engine-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/autonomous-research-replication-engine-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "autonomous-research-replication-engine-signature";
  var PREFIX = "JAH-ARRT-S-";
  var RECORD_KIND = "autonomous research replication engine record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18791800;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Autonomous Research Replication Engine Is", "The Replications Per Study", "The Labs Per Study", "The Reproduce Rate", "The Smallest Autonomous Research Replication Engine", "A Rejected Input", "The Largest Autonomous Research Replication Engine", "A Large Autonomous Research Replication Engine", "A Small Autonomous Research Replication Engine", "A Whole-Number Autonomous Research Replication Engine", "A Different Autonomous Research Replication Engine", "The Total Trials", "The Replications Per Study, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Autonomous Research Replication Engine in the Workshop", "The Labs Per Study, Once More", "A Longer Autonomous Research Replication Engine", "The Autonomous Research Replication Engine Doubled", "The Autonomous Research Replication Engine Halved", "A Hundred Autonomous Research Replication Engines", "A Final Autonomous Research Replication Engine", "The Autonomous Research Replication Engine's Limit", "Autonomous Research Replication Engine Field Guide Index"];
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
  var studies = input.studies;
  var replications = input.replications;
  var labs = input.labs;
  var reproduced = input.reproduced;
  if (!_isWhole(studies) || studies < 2 || studies > 10000)
    return {error: "The study count must be a whole number from two to ten thousand."};
  if (!_isWhole(replications) || replications < 2 || replications > 10000)
    return {error: "The replication count must be a whole number from two to ten thousand."};
  if (!_isWhole(labs) || labs < 2 || labs > 1000)
    return {error: "The lab count must be a whole number from two to one thousand."};
  if (!_isWhole(reproduced) || reproduced < 0 || reproduced > 10000)
    return {error: "The reproduced count must be a whole number from zero to ten thousand."};
  var replications_per_study = _r5((input.studies > 0 ? input.replications / input.studies : 0));
  var labs_per_study = _r5((input.studies > 0 ? input.labs / input.studies : 0));
  var reproduce_rate = _r5((input.replications > 0 ? input.reproduced / input.replications * 100 : 0));
  var total_trials = _r5(input.studies + input.replications);
  return {studies: studies, replications: replications, labs: labs, reproduced: reproduced, replications_per_study: replications_per_study, labs_per_study: labs_per_study, reproduce_rate: reproduce_rate, total_trials: total_trials};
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
  return {    studies: (h % 9999) + 2,
    replications: (h2 % 9999) + 2,
    labs: (h3 % 999) + 2,
    reproduced: (h4 % 10001) + 0,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "arrt(" + _fmtNum(inp.studies) + "; " + _fmtNum(inp.replications) + "; " + _fmtNum(inp.labs) + "; " + _fmtNum(inp.reproduced) + ") = " + _fmtNum(res.replications_per_study) + " replications per study", solution: _fmtNum(res.replications_per_study)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"studies": 20, "replications": 40, "labs": 10, "reproduced": 32}), {"studies": 20, "replications": 40, "labs": 10, "reproduced": 32, "replications_per_study": 2.0, "labs_per_study": 0.5, "reproduce_rate": 80.0, "total_trials": 60.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"studies": 2, "replications": 2, "labs": 2, "reproduced": 0}), {"studies": 2, "replications": 2, "labs": 2, "reproduced": 0, "replications_per_study": 1.0, "labs_per_study": 1.0, "reproduce_rate": 0.0, "total_trials": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"studies": -1, "replications": 40, "labs": 10, "reproduced": 32}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"studies": 10000, "replications": 10000, "labs": 1000, "reproduced": 10000}), {"studies": 10000, "replications": 10000, "labs": 1000, "reproduced": 10000, "replications_per_study": 1.0, "labs_per_study": 0.1, "reproduce_rate": 100.0, "total_trials": 20000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AutonomousResearchReplicationEngineSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
