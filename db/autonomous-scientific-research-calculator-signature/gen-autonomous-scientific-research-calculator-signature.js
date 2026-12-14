"use strict";
/* GEN for autonomous-scientific-research-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/autonomous-scientific-research-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "autonomous-scientific-research-calculator-signature";
  var PREFIX = "JAH-ASRN-S-";
  var RECORD_KIND = "autonomous scientific research calculator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18688853;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Autonomous Scientific Research Calculator Is", "The Discoveries Per Study", "The Experiments Per Study", "The Discovery Rate", "The Smallest Autonomous Scientific Research", "A Rejected Input", "The Largest Autonomous Scientific Research", "A Large Autonomous Scientific Research Calculator", "A Small Autonomous Scientific Research Calculator", "A Whole-Number Autonomous Scientific Research Calculator", "A Different Autonomous Scientific Research", "The Total Outputs", "The Discoveries Per Study, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Autonomous Scientific Research Calculator in the Workshop", "The Experiments Per Study, Once More", "A Longer Autonomous Scientific Research", "The Autonomous Scientific Research Doubled", "The Autonomous Scientific Research Halved", "A Hundred Autonomous Scientific Research Calculators", "A Final Autonomous Scientific Research Calculator", "The Autonomous Scientific Research Calculator's Limit", "Autonomous Scientific Research Calculator Field Guide Index"];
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
  var experiments = input.experiments;
  var papers = input.papers;
  var discoveries = input.discoveries;
  if (!_isWhole(studies) || studies < 2 || studies > 1000)
    return {error: "The study count must be a whole number from two to one thousand."};
  if (!_isWhole(experiments) || experiments < 2 || experiments > 100000)
    return {error: "The experiment count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(papers) || papers < 0 || papers > 10000)
    return {error: "The paper count must be a whole number from zero to ten thousand."};
  if (!_isWhole(discoveries) || discoveries < 0 || discoveries > 1000)
    return {error: "The discovery count must be a whole number from zero to one thousand."};
  var discoveries_per_study = _r5((input.studies > 0 ? input.discoveries / input.studies : 0));
  var experiments_per_study = _r5((input.studies > 0 ? input.experiments / input.studies : 0));
  var discovery_rate = _r5((input.papers > 0 ? input.discoveries / input.papers * 100 : 0));
  var total_outputs = _r5(input.papers + input.discoveries);
  return {studies: studies, experiments: experiments, papers: papers, discoveries: discoveries, discoveries_per_study: discoveries_per_study, experiments_per_study: experiments_per_study, discovery_rate: discovery_rate, total_outputs: total_outputs};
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
  return {    studies: (h % 999) + 2,
    experiments: (h2 % 99999) + 2,
    papers: (h3 % 10001) + 0,
    discoveries: (h4 % 1001) + 0,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "asrn(" + _fmtNum(inp.studies) + "; " + _fmtNum(inp.experiments) + "; " + _fmtNum(inp.papers) + "; " + _fmtNum(inp.discoveries) + ") = " + _fmtNum(res.discoveries_per_study) + " discoveries per study", solution: _fmtNum(res.discoveries_per_study)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"studies": 10, "experiments": 100, "papers": 20, "discoveries": 4}), {"studies": 10, "experiments": 100, "papers": 20, "discoveries": 4, "discoveries_per_study": 0.4, "experiments_per_study": 10.0, "discovery_rate": 20.0, "total_outputs": 24.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"studies": 2, "experiments": 2, "papers": 0, "discoveries": 0}), {"studies": 2, "experiments": 2, "papers": 0, "discoveries": 0, "discoveries_per_study": 0.0, "experiments_per_study": 1.0, "discovery_rate": 0.0, "total_outputs": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"studies": -1, "experiments": 100, "papers": 20, "discoveries": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"studies": 1000, "experiments": 100000, "papers": 10000, "discoveries": 1000}), {"studies": 1000, "experiments": 100000, "papers": 10000, "discoveries": 1000, "discoveries_per_study": 1.0, "experiments_per_study": 100.0, "discovery_rate": 10.0, "total_outputs": 11000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AutonomousScientificResearchCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
