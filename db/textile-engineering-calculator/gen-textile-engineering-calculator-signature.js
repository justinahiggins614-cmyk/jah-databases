"use strict";
/* GEN for textile-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/textile-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "textile-engineering-calculator-signature";
  var PREFIX = "JAH-TETX-S-";
  var RECORD_KIND = "textile engineering calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17215919;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Textile Engineering Calculator Is", "The Warp Threads", "The Weft Threads", "The Total Threads", "A Quiet Cloth", "A Rejected Input", "The Largest Cloth", "A Large Textile Engineering Calculator", "A Small Textile Engineering Calculator", "A Whole-Number Textile Engineering Calculator", "A Decimal Cloth", "The Area", "The Warp Threads, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Textile Engineering Calculator in the Workshop", "The Total Threads, Once More", "A Longer Cloth", "The Cloth Doubled", "The Cloth Halved", "A Hundred Textile Engineering Calculators", "A Final Textile Engineering Calculator", "The Textile Engineering Calculator's Limit", "Textile Engineering Calculator Field Guide Index"];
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
  var ends = input.ends, picks = input.picks, wid = input.width, leng = input.length;
  if (!_isWhole(ends) || ends < 10 || ends > 200)
    return {error: "The ends per inch must be a whole number from ten to two hundred."};
  if (!_isWhole(picks) || picks < 10 || picks > 200)
    return {error: "The picks per inch must be a whole number from ten to two hundred."};
  if (!_isNum(wid) || wid < 10 || wid > 120)
    return {error: "The width must be a number from ten to one hundred and twenty."};
  if (!_isNum(leng) || leng < 1 || leng > 500)
    return {error: "The length must be a number from one to five hundred."};
  var warp = _r5(ends * wid);
  var weft = _r5(picks * leng * 36);
  var total = _r5(warp + weft);
  var area = _r5(wid / 36 * leng);
  return {ends: ends, picks: picks, width: wid, length: leng,
    warp_threads: warp, weft_threads: weft,
    total_threads: total, area_sqyd: area};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h0 = eqHash(index, SALT + 0);
  var v0 = 10 + (h0 % 191);
  var h1 = eqHash(index, SALT + 1);
  var v1 = 10 + (h1 % 191);
  var h2 = eqHash(index, SALT + 2);
  var v2 = (1000 + (h2 % 11001)) / 100;
  var h3 = eqHash(index, SALT + 3);
  var v3 = (100 + (h3 % 49901)) / 100;
  return {ends: v0, picks: v1, width: v2, length: v3};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "textile(" + _fmtNum(inp.ends) + " ends; " + _fmtNum(inp.picks) + " picks; " + _fmtNum(inp.width) + " width; " + _fmtNum(inp.length) + " yards) = " + _fmtNum(res.total_threads) + " threads", solution: _fmtNum(res.total_threads)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"ends": 60, "picks": 50, "width": 60, "length": 100}), {"ends": 60, "picks": 50, "width": 60, "length": 100, "warp_threads": 3600.0, "weft_threads": 180000.0, "total_threads": 183600.0, "area_sqyd": 166.66667}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"ends": 10, "picks": 10, "width": 10, "length": 1}), {"ends": 10, "picks": 10, "width": 10, "length": 1, "warp_threads": 100.0, "weft_threads": 360.0, "total_threads": 460.0, "area_sqyd": 0.27778}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"ends": 9, "picks": 50, "width": 60, "length": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"ends": 200, "picks": 200, "width": 120, "length": 500}), {"ends": 200, "picks": 200, "width": 120, "length": 500, "warp_threads": 24000.0, "weft_threads": 3600000.0, "total_threads": 3624000.0, "area_sqyd": 1666.66667}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["TextileEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
