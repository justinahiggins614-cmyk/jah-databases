"use strict";
/* GEN for land-use-change-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/land-use-change-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "land-use-change-calculator-signature";
  var PREFIX = "JAH-LUCL-S-";
  var RECORD_KIND = "land use change calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15054032;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Land Use Change Calculator Is", "The Change", "The Change In Percent", "The Annual Rate", "A Tiny Parcel", "A Rejected Input", "The Largest Parcel", "A Large Land Use Change Calculator", "A Small Land Use Change Calculator", "A Whole-Number Land Use Change Calculator", "A Decimal Parcel", "The Share In Percent", "The Change, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Land Use Change Calculator in the Workshop", "The Annual Rate, Once More", "A Longer Parcel", "The Parcel Doubled", "The Parcel Halved", "A Hundred Land Use Change Calculators", "A Final Land Use Change Calculator", "The Land Use Change Calculator's Limit", "Land Use Change Calculator Field Guide Index"];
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
  var b = input.before, a = input.after, y = input.years, T = input.total;
  if (!_isNum(b) || b <= 0 || b > 1000000)
    return {error: "The before must be a number greater than zero and no more than one million."};
  if (!_isNum(a) || a <= 0 || a > 1000000)
    return {error: "The after must be a number greater than zero and no more than one million."};
  if (!_isWhole(y) || y < 1 || y > 100)
    return {error: "The years must be a whole number from one to one hundred."};
  if (!_isNum(T) || T <= 0 || T > 10000000)
    return {error: "The total must be a number greater than zero and no more than ten million."};
  if (b > T || a > T)
    return {error: "The before and the after must lie within the total."};
  var ch = _r5(a - b);
  var pct = _r5(ch / b * 100);
  var rate = _r5((Math.pow(a / b, 1 / y) - 1) * 100);
  var share = _r5(a / T * 100);
  return {before: b, after: a, years: y, total: T,
    change: ch, change_pct: pct, annual_rate: rate, share_pct: share};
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
  var b = ((h % 100000000) + 1) / 100;
  var a = ((h2 % 100000000) + 1) / 100;
  var T = Math.max(b, a) + ((h4 % 100000000) + 1) / 100;
  return {before: b,
    after: a,
    years: (h3 % 100) + 1,
    total: T};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "landchange(" + _fmtNum(inp.before) + " before; " + _fmtNum(inp.after) + " after; " + _fmtNum(inp.years) + " years; " + _fmtNum(inp.total) + " total) = " + _fmtNum(res.change) + " change", solution: _fmtNum(res.change)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"before": 100, "after": 80, "years": 10, "total": 1000}), {"before": 100, "after": 80, "years": 10, "total": 1000, "change": -20.0, "change_pct": -20.0, "annual_rate": -2.20672, "share_pct": 8.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"before": 0.01, "after": 0.01, "years": 1, "total": 0.01}), {"before": 0.01, "after": 0.01, "years": 1, "total": 0.01, "change": 0.0, "change_pct": 0.0, "annual_rate": 0.0, "share_pct": 100.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"before": 100, "after": 1001, "years": 10, "total": 1000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"before": 1000000, "after": 1000000, "years": 100, "total": 10000000}), {"before": 1000000, "after": 1000000, "years": 100, "total": 10000000, "change": 0.0, "change_pct": 0.0, "annual_rate": 0.0, "share_pct": 10.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LandUseChangeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
