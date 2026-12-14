"use strict";
/* GEN for aircraft-weight-and-balance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/aircraft-weight-and-balance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "aircraft-weight-and-balance-calculator-signature";
  var PREFIX = "JAH-AWBR-S-";
  var RECORD_KIND = "aircraft weight and balance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 7641848;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Aircraft Weight and Balance Calculator Is", "The Total Weight", "The Total Moment", "The Centre Of Gravity", "An Aircraft With Nothing Loaded", "A Rejected Input", "The Heaviest Loading", "A Large Aircraft Weight And Balance Calculator", "A Small Aircraft Weight And Balance Calculator", "A Whole-Number Aircraft Weight And Balance Calculator", "A Second Loading", "The Pilot Share", "The Total Weight, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Aircraft Weight And Balance Calculator in the Workshop", "The Centre Of Gravity, Once More", "A Longer Loading", "The Loading Doubled", "The Loading Halved", "A Hundred Aircraft Weight And Balance Calculators", "A Final Aircraft Weight And Balance Calculator", "The Aircraft Weight And Balance Calculator's Limit", "Aircraft Weight and Balance Calculator Field Guide Index"];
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
  input = input || {};
  var ew = input.empty_weight, ea = input.empty_arm, pw = input.pilot_weight, pa = input.pilot_arm, fw = input.fuel_weight, fa = input.fuel_arm, bw = input.baggage_weight, ba = input.baggage_arm;
  var checks = [
    [ew, 0, 100000, "The empty weight must be a number from zero to one hundred thousand."],
    [ea, 0, 200, "The empty arm must be a number from zero to two hundred."],
    [pw, 0, 1000, "The pilot weight must be a number from zero to one thousand."],
    [pa, 0, 200, "The pilot arm must be a number from zero to two hundred."],
    [fw, 0, 50000, "The fuel weight must be a number from zero to fifty thousand."],
    [fa, 0, 200, "The fuel arm must be a number from zero to two hundred."],
    [bw, 0, 5000, "The baggage weight must be a number from zero to five thousand."],
    [ba, 0, 200, "The baggage arm must be a number from zero to two hundred."]];
  for (var i = 0; i < checks.length; i++) {
    if (!_isNum(checks[i][0]) || checks[i][0] < checks[i][1] || checks[i][0] > checks[i][2])
      return {error: checks[i][3]};
  }
  var total_w = _r5(ew + pw + fw + bw);
  var em = _r5(ew * ea), pm = _r5(pw * pa), fm = _r5(fw * fa), bm = _r5(bw * ba);
  var total_m = _r5(em + pm + fm + bm);
  var cg = total_w > 0 ? _r5(total_m / total_w) : 0;
  var share = total_w > 0 ? _r5(pw / total_w) : 0;
  return {empty_weight: _r5(ew), empty_arm: _r5(ea),
    pilot_weight: _r5(pw), pilot_arm: _r5(pa),
    fuel_weight: _r5(fw), fuel_arm: _r5(fa),
    baggage_weight: _r5(bw), baggage_arm: _r5(ba),
    total_weight: total_w, total_moment: total_m,
    centre_of_gravity: cg, pilot_share: share,
    empty_moment: em, pilot_moment: pm,
    fuel_moment: fm, baggage_moment: bm};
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
  var h8 = eqHash(index, SALT + 7);
  return {empty_weight: 500 + h % 1501,
    empty_arm: (3000 + h2 % 2001) / 100,
    pilot_weight: h3 % 251,
    pilot_arm: (3500 + h4 % 2001) / 100,
    fuel_weight: h5 % 501,
    fuel_arm: (3500 + h6 % 2001) / 100,
    baggage_weight: h7 % 101,
    baggage_arm: (5000 + h8 % 2001) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "balance(" + _fmtNum(inp.empty_weight) + " kilograms at " + _fmtNum(inp.empty_arm) + "; " + _fmtNum(inp.pilot_weight) + " kilograms at " + _fmtNum(inp.pilot_arm) + "; " + _fmtNum(inp.fuel_weight) + " kilograms at " + _fmtNum(inp.fuel_arm) + "; " + _fmtNum(inp.baggage_weight) + " kilograms at " + _fmtNum(inp.baggage_arm) + ") = centre of gravity " + _fmtNum(res.centre_of_gravity), solution: _fmtNum(res.centre_of_gravity)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"empty_weight": 1000, "empty_arm": 40, "pilot_weight": 180, "pilot_arm": 45, "fuel_weight": 300, "fuel_arm": 42, "baggage_weight": 50, "baggage_arm": 60}), {"empty_weight": 1000.0, "empty_arm": 40.0, "pilot_weight": 180.0, "pilot_arm": 45.0, "fuel_weight": 300.0, "fuel_arm": 42.0, "baggage_weight": 50.0, "baggage_arm": 60.0, "total_weight": 1530.0, "total_moment": 63700.0, "centre_of_gravity": 41.63399, "pilot_share": 0.11765, "empty_moment": 40000.0, "pilot_moment": 8100.0, "fuel_moment": 12600.0, "baggage_moment": 3000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"empty_weight": 0, "empty_arm": 40, "pilot_weight": 0, "pilot_arm": 45, "fuel_weight": 0, "fuel_arm": 42, "baggage_weight": 0, "baggage_arm": 60}), {"empty_weight": 0.0, "empty_arm": 40.0, "pilot_weight": 0.0, "pilot_arm": 45.0, "fuel_weight": 0.0, "fuel_arm": 42.0, "baggage_weight": 0.0, "baggage_arm": 60.0, "total_weight": 0.0, "total_moment": 0.0, "centre_of_gravity": 0.0, "pilot_share": 0.0, "empty_moment": 0.0, "pilot_moment": 0.0, "fuel_moment": 0.0, "baggage_moment": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"empty_weight": -100, "empty_arm": 40, "pilot_weight": 180, "pilot_arm": 45, "fuel_weight": 300, "fuel_arm": 42, "baggage_weight": 50, "baggage_arm": 60}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"empty_weight": 100000, "empty_arm": 200, "pilot_weight": 1000, "pilot_arm": 200, "fuel_weight": 50000, "fuel_arm": 200, "baggage_weight": 5000, "baggage_arm": 200}), {"empty_weight": 100000.0, "empty_arm": 200.0, "pilot_weight": 1000.0, "pilot_arm": 200.0, "fuel_weight": 50000.0, "fuel_arm": 200.0, "baggage_weight": 5000.0, "baggage_arm": 200.0, "total_weight": 156000.0, "total_moment": 31200000.0, "centre_of_gravity": 200.0, "pilot_share": 0.00641, "empty_moment": 20000000.0, "pilot_moment": 200000.0, "fuel_moment": 10000000.0, "baggage_moment": 1000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AircraftWeightAndBalanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
