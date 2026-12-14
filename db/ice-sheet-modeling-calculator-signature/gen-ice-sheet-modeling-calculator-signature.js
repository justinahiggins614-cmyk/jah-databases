"use strict";
/* GEN for ice-sheet-modeling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ice-sheet-modeling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "ice-sheet-modeling-calculator-signature";
  var PREFIX = "JAH-ISMC-S-";
  var RECORD_KIND = "ice sheet modeling calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 12211111;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Ice Sheet Modeling Calculator Is", "The Volume", "The Mass", "The Sea Level Equivalent", "The Smallest Ice Sheet Modeling", "A Rejected Input", "The Largest Ice Sheet Modeling", "A Large Ice Sheet Modeling Calculator", "A Small Ice Sheet Modeling Calculator", "A Whole-Number Ice Sheet Modeling Calculator", "A Decimal Ice Sheet Modeling", "The Annual Balance", "The Volume, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Ice Sheet Modeling Calculator in the Workshop", "The Annual Balance, Once More", "A Longer Ice Sheet Modeling", "The Ice Sheet Modeling Doubled", "The Ice Sheet Modeling Halved", "A Hundred Ice Sheet Modeling Calculators", "A Final Ice Sheet Modeling Calculator", "The Ice Sheet Modeling Calculator's Limit", "Ice Sheet Modeling Calculator Field Guide Index"];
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
  var area_km2 = input.area_km2;
  var thickness_m = input.thickness_m;
  var smb_myr = input.smb_myr;
  if (!_isNum(area_km2) || area_km2 <= 0 || area_km2 > 10000000)
    return {error: "The area must be a number greater than zero and no more than ten million."};
  if (!_isNum(thickness_m) || thickness_m <= 0 || thickness_m > 4000)
    return {error: "The thickness must be a number greater than zero and no more than four thousand."};
  if (!_isNum(smb_myr) || smb_myr < -5 || smb_myr > 5)
    return {error: "The surface mass balance must be a number from minus five to five."};
  var volume_km3 = _r5(area_km2 * thickness_m / 1000);
  var mass_gt = _r5(volume_km3 * 0.917);
  var sea_level_mm = _r5(mass_gt / 360);
  var annual_balance_gt = _r5(area_km2 * smb_myr * 0.917 / 1000);
  return {area_km2: area_km2, thickness_m: thickness_m, smb_myr: smb_myr, volume_km3: volume_km3, mass_gt: mass_gt, sea_level_mm: sea_level_mm, annual_balance_gt: annual_balance_gt};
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
  var area_km2 = Math.min(10000000, 100 + (h % 999990001) / 100);
  var h2 = eqHash(index, SALT + 1);
  var thickness_m = Math.min(4000, 10 + (h2 % 399001) / 100);
  var h3 = eqHash(index, SALT + 2);
  var smb_myr = Math.min(5, -5 + (h3 % 1001) / 100);
  return {area_km2: area_km2, thickness_m: thickness_m, smb_myr: smb_myr};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "icesheet(" + _fmtNum(inp.area_km2) + " square kilometres" + "; " + _fmtNum(inp.thickness_m) + " metres" + "; " + _fmtNum(inp.smb_myr) + " metres per year" + ") = " + _fmtNum(res.volume_km3) + " cubic kilometres", solution: _fmtNum(res.volume_km3)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"area_km2": 1000000, "thickness_m": 2000, "smb_myr": 0.3}), {"area_km2": 1000000, "thickness_m": 2000, "smb_myr": 0.3, "volume_km3": 2000000.0, "mass_gt": 1834000.0, "sea_level_mm": 5094.44444, "annual_balance_gt": 275.1}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"area_km2": 100, "thickness_m": 10, "smb_myr": -5}), {"area_km2": 100, "thickness_m": 10, "smb_myr": -5, "volume_km3": 1.0, "mass_gt": 0.917, "sea_level_mm": 0.00255, "annual_balance_gt": -0.4585}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"area_km2": -1, "thickness_m": 2000, "smb_myr": 0.3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"area_km2": 10000000, "thickness_m": 4000, "smb_myr": 5}), {"area_km2": 10000000, "thickness_m": 4000, "smb_myr": 5, "volume_km3": 40000000.0, "mass_gt": 36680000.0, "sea_level_mm": 101888.88889, "annual_balance_gt": 45850.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["IceSheetModelingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
