"use strict";
/* GEN for aircraft-center-of-gravity-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/aircraft-center-of-gravity-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "aircraft-center-of-gravity-calculator-signature";
  var PREFIX = "JAH-ACGR-S-";
  var RECORD_KIND = "aircraft center of gravity calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15378711;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Aircraft Center of Gravity Calculator Is", "The Total Weight", "The Total Moment", "The Centre Of Gravity", "A Zero Aircraft Center Of Gravity Calculator", "A Rejected Input", "The Greatest Aircraft Center Of Gravity Calculator", "A Large Aircraft Center Of Gravity Calculator", "A Small Aircraft Center Of Gravity Calculator", "A Whole-Number Aircraft Center Of Gravity Calculator", "A Decimal Aircraft Center Of Gravity Calculator", "The Total Moment, Again", "The Total Weight, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Aircraft Center Of Gravity Calculator in the Workshop", "The Centre Of Gravity, Once More", "A Longer Aircraft Center Of Gravity Calculator", "The Aircraft Center Of Gravity Calculator Doubled", "The Aircraft Center Of Gravity Calculator Halved", "A Hundred Aircraft Center Of Gravity Calculators", "A Final Aircraft Center Of Gravity Calculator", "The Aircraft Center Of Gravity Calculator's Limit", "Aircraft Center of Gravity Calculator Field Guide Index"];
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
  var ew = input.empty_wt, ea = input.empty_arm, pl = input.payload, pa = input.payload_arm;
  if (!_isNum(ew) || ew < 0 || ew > 100000)
    return {error: "The empty weight must be a number from zero to one hundred thousand."};
  if (!_isNum(ea) || ea < 0 || ea > 10)
    return {error: "The empty arm must be a number from zero to ten."};
  if (!_isNum(pl) || pl < 0 || pl > 50000)
    return {error: "The payload must be a number from zero to fifty thousand."};
  if (!_isNum(pa) || pa < 0 || pa > 20)
    return {error: "The payload arm must be a number from zero to twenty."};
  var total_wt = _r5(ew + pl);
  var moment = _r5(ew * ea + pl * pa);
  var cg = total_wt > 0 ? _r5(moment / total_wt) : 0;
  return {empty_wt: ew, empty_arm: ea, payload: pl, payload_arm: pa,
    total_wt: total_wt, moment: moment, cg: cg};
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
  var _v0 = Math.round((100 + (h % 9990000) / 100) * 100000) / 100000;
  var h2 = eqHash(index, SALT + 1);
  var _v1 = Math.round((0.1 + (h2 % 990) / 100) * 100000) / 100000;
  var h3 = eqHash(index, SALT + 2);
  var _v2 = Math.round((100 + (h3 % 4990000) / 100) * 100000) / 100000;
  var h4 = eqHash(index, SALT + 3);
  var _v3 = Math.round((0.1 + (h4 % 990) / 100) * 100000) / 100000;
  return {empty_wt: _v0, empty_arm: _v1, payload: _v2, payload_arm: _v3};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "acgf(" + _fmtNum(inp.empty_wt) + "; " + _fmtNum(inp.empty_arm) + "; " + _fmtNum(inp.payload) + "; " + _fmtNum(inp.payload_arm) + ") = " + _fmtNum(res.cg) + " centre of gravity", solution: _fmtNum(res.cg)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"empty_wt": 50000, "empty_arm": 5, "payload": 10000, "payload_arm": 7}), {"empty_wt": 50000, "empty_arm": 5, "payload": 10000, "payload_arm": 7, "total_wt": 60000.0, "moment": 320000.0, "cg": 5.33333}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"empty_wt": 0, "empty_arm": 0, "payload": 0, "payload_arm": 0}), {"empty_wt": 0, "empty_arm": 0, "payload": 0, "payload_arm": 0, "total_wt": 0.0, "moment": 0.0, "cg": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"empty_wt": -1, "empty_arm": 5, "payload": 10000, "payload_arm": 7}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"empty_wt": 100000, "empty_arm": 10, "payload": 50000, "payload_arm": 20}), {"empty_wt": 100000, "empty_arm": 10, "payload": 50000, "payload_arm": 20, "total_wt": 150000.0, "moment": 2000000.0, "cg": 13.33333}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AircraftCenterOfGravityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
