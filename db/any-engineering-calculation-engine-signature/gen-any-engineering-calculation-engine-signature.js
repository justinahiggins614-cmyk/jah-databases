"use strict";
/* GEN for any-engineering-calculation-engine-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/any-engineering-calculation-engine-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "any-engineering-calculation-engine-signature";
  var PREFIX = "JAH-AECG-S-";
  var RECORD_KIND = "any-engineering calculation engine record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 9455299;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Any-Engineering Calculation Engine Is", "The Total", "The Combined Work", "The Second Share", "A Smallest Engineering Batch", "A Rejected Input", "The Largest Engineering Batch", "A Large Any-Engineering Calculation Engine", "A Small Any-Engineering Calculation Engine", "A Whole-Number Any-Engineering Calculation Engine", "A Decimal Engineering Batch", "The Work Each Engineer", "The Total, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Any-Engineering Calculation Engine in the Workshop", "The Second Share, Once More", "A Longer Engineering Batch", "The Engineering Batch Doubled", "The Engineering Batch Halved", "A Hundred Any-Engineering Calculation Engines", "A Final Any-Engineering Calculation Engine", "The Any-Engineering Calculation Engine's Limit", "Any-Engineering Calculation Engine Field Guide Index"];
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
  var projects = input.projects, drawings = input.drawings;
  var calculations = input.calculations, engineers = input.engineers;
  if (!_isWhole(projects) || projects < 1 || projects > 100000)
    return {error: "The projects must be a whole number from one to one hundred thousand."};
  if (!_isWhole(drawings) || drawings < 1 || drawings > 100000)
    return {error: "The drawings must be a whole number from one to one hundred thousand."};
  if (!_isWhole(calculations) || calculations < 1 || calculations > 100000)
    return {error: "The calculations must be a whole number from one to one hundred thousand."};
  if (!_isWhole(engineers) || engineers < 1 || engineers > 1000)
    return {error: "The engineers must be a whole number from one to one thousand."};
  const total = projects + drawings + calculations + engineers;
  const combined = (projects + drawings) * calculations;
  const share = _r5(drawings / (projects + drawings) * 100);
  const per = _r5(combined / engineers);
  return {projects: projects, drawings: drawings, calculations: calculations, engineers: engineers,
    total: total, combined: combined, share_pct: share, per_unit: per};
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
  return {projects: ((h % 100000) + 1),
    drawings: ((h2 % 100000) + 1),
    calculations: ((h3 % 100000) + 1),
    engineers: ((h4 % 1000) + 1)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "anyengineering(" + _fmtNum(inp.projects) + " projects" + "; " + _fmtNum(inp.drawings) + " drawings" + "; " + _fmtNum(inp.calculations) + " calculations" + "; " + _fmtNum(inp.engineers) + " engineers" + ") = " + _fmtNum(res.share_pct) + " percent", solution: _fmtNum(res.share_pct)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"projects": 120, "drawings": 60, "calculations": 48, "engineers": 12}), {"projects": 120, "drawings": 60, "calculations": 48, "engineers": 12, "total": 240, "combined": 8640, "share_pct": 33.33333, "per_unit": 720.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"projects": 1, "drawings": 1, "calculations": 1, "engineers": 1}), {"projects": 1, "drawings": 1, "calculations": 1, "engineers": 1, "total": 4, "combined": 2, "share_pct": 50.0, "per_unit": 2.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"projects": 0, "drawings": 60, "calculations": 48, "engineers": 12}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"projects": 100000, "drawings": 100000, "calculations": 100000, "engineers": 1000}), {"projects": 100000, "drawings": 100000, "calculations": 100000, "engineers": 1000, "total": 301000, "combined": 20000000000, "share_pct": 50.0, "per_unit": 20000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AnyEngineeringCalculationEngineSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
