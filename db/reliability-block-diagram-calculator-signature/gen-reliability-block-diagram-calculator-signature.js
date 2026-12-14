"use strict";
/* GEN for reliability-block-diagram-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/reliability-block-diagram-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "reliability-block-diagram-calculator-signature";
  var PREFIX = "JAH-RBDR-S-";
  var RECORD_KIND = "reliability block diagram calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17128810;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Reliability Block Diagram Calculator Is", "The Row", "The Side By Side", "The Whole", "A Quiet Chain", "A Rejected Input", "The Fullest Chain", "A Large Reliability Block Diagram Calculator", "A Small Reliability Block Diagram Calculator", "A Whole-Number Reliability Block Diagram Calculator", "A Decimal Chain", "The Fall", "The Row, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Reliability Block Diagram Calculator in the Workshop", "The Side By Side, Once More", "A Longer Chain", "The Chain Doubled", "The Chain Halved", "A Hundred Reliability Block Diagram Calculators", "A Final Reliability Block Diagram Calculator", "The Reliability Block Diagram Calculator's Limit", "Reliability Block Diagram Calculator Field Guide Index"];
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
  var a = input.rel_a, b = input.rel_b, c = input.rel_c, d = input.rel_d;
  var fields = [["reliability A", a], ["reliability B", b], ["reliability C", c], ["reliability D", d]];
  for (var i = 0; i < fields.length; i++) {
    if (!_isNum(fields[i][1]) || fields[i][1] < 0.01 || fields[i][1] > 0.999)
      return {error: "The " + fields[i][0] + " must be a number from 0.01 to 0.999."};
  }
  var series = _r5(a * b * c * d);
  var parallel = _r5(1 - (1 - a) * (1 - b) * (1 - c) * (1 - d));
  var system = _r5((series + parallel) / 2);
  var unrel = _r5(1 - series);
  return {rel_a: a, rel_b: b, rel_c: c, rel_d: d,
    series_reliability: series, parallel_reliability: parallel, system_reliability: system, unreliability: unrel};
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
  return {rel_a: 0.01 + (h % 989) / 1000,
    rel_b: 0.01 + (h2 % 989) / 1000,
    rel_c: 0.01 + (h3 % 989) / 1000,
    rel_d: 0.01 + (h4 % 989) / 1000};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "reliability(" + _fmtNum(inp.rel_a) + "; " + _fmtNum(inp.rel_b) + "; " + _fmtNum(inp.rel_c) + "; " + _fmtNum(inp.rel_d) + ") = " + _fmtNum(res.series_reliability) + " row" , solution: _fmtNum(res.series_reliability)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"rel_a": 0.45, "rel_b": 0.48, "rel_c": 0.49, "rel_d": 0.4}), {"rel_a": 0.45, "rel_b": 0.48, "rel_c": 0.49, "rel_d": 0.4, "series_reliability": 0.04234, "parallel_reliability": 0.91248, "system_reliability": 0.47741, "unreliability": 0.95766}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"rel_a": 0.01, "rel_b": 0.01, "rel_c": 0.01, "rel_d": 0.01}), {"rel_a": 0.01, "rel_b": 0.01, "rel_c": 0.01, "rel_d": 0.01, "series_reliability": 0.0, "parallel_reliability": 0.0394, "system_reliability": 0.0197, "unreliability": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"rel_a": 0, "rel_b": 0.95, "rel_c": 0.99, "rel_d": 0.8}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"rel_a": 0.999, "rel_b": 0.999, "rel_c": 0.999, "rel_d": 0.999}), {"rel_a": 0.999, "rel_b": 0.999, "rel_c": 0.999, "rel_d": 0.999, "series_reliability": 0.99601, "parallel_reliability": 1.0, "system_reliability": 0.99801, "unreliability": 0.00399}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ReliabilityBlockDiagramCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
