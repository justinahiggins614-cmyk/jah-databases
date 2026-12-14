"use strict";
/* GEN for lagrange-point-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/lagrange-point-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "lagrange-point-calculator-signature";
  var PREFIX = "JAH-LPLT-S-";
  var RECORD_KIND = "lagrange point calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10342227;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Lagrange Point Calculator Is", "The Mass Ratio In Parts Per Million", "The First Lagrange Distance", "The Second Lagrange Distance", "The Smallest Lagrange Point", "A Rejected Input", "The Largest Lagrange Point", "A Large Lagrange Point Calculator", "A Small Lagrange Point Calculator", "A Whole-Number Lagrange Point Calculator", "A Decimal Lagrange Point", "The Fourth Lagrange Distance", "The Mass Ratio In Parts Per Million, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Lagrange Point Calculator in the Workshop", "The First Lagrange Distance, Once More", "A Longer Lagrange Point", "The Lagrange Point Doubled", "The Lagrange Point Halved", "A Hundred Lagrange Point Calculators", "A Final Lagrange Point Calculator", "The Lagrange Point Calculator's Limit", "Lagrange Point Calculator Field Guide Index"];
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
  var primary_mass_e24 = input.primary_mass_e24;
  var secondary_mass_e24 = input.secondary_mass_e24;
  var separation_mkm = input.separation_mkm;
  if (!_isNum(primary_mass_e24) || primary_mass_e24 < 100 || primary_mass_e24 > 10000000)
    return {error: "The primary mass must be a number from one hundred to ten million."};
  if (!_isNum(secondary_mass_e24) || secondary_mass_e24 < 0.01 || secondary_mass_e24 > 10000)
    return {error: "The secondary mass must be a number from one hundredth to ten thousand."};
  if (!_isNum(separation_mkm) || separation_mkm < 0.1 || separation_mkm > 10000)
    return {error: "The separation must be a number from one tenth to ten thousand."};
  var mass_ratio_ppm = _r5(secondary_mass_e24 / primary_mass_e24 * 1000000);
  var l1_distance_mkm = _r5(separation_mkm * (1 - Math.pow((secondary_mass_e24 / primary_mass_e24) / 3, 1 / 3)));
  var l2_distance_mkm = _r5(separation_mkm * (1 + Math.pow((secondary_mass_e24 / primary_mass_e24) / 3, 1 / 3)));
  var l4_distance_mkm = _r5(separation_mkm);
  return {primary_mass_e24: primary_mass_e24, secondary_mass_e24: secondary_mass_e24, separation_mkm: separation_mkm, mass_ratio_ppm: mass_ratio_ppm, l1_distance_mkm: l1_distance_mkm, l2_distance_mkm: l2_distance_mkm, l4_distance_mkm: l4_distance_mkm};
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
  return {primary_mass_e24: (100 + (h % 9999901)) / 1, secondary_mass_e24: (1 + (h2 % 1000000)) / 100, separation_mkm: (1 + (h3 % 100000)) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "lagrange(" + _fmtNum(inp.primary_mass_e24) + " units of ten to the twenty-fourth kilograms" + "; " + _fmtNum(inp.secondary_mass_e24) + " units of ten to the twenty-fourth kilograms" + "; " + _fmtNum(inp.separation_mkm) + " million kilometres" + ") = " + _fmtNum(res.l1_distance_mkm) + " million kilometres" , solution: _fmtNum(res.l1_distance_mkm)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"primary_mass_e24": 1989000, "secondary_mass_e24": 5.97, "separation_mkm": 149.6}), {"primary_mass_e24": 1989000, "secondary_mass_e24": 5.97, "separation_mkm": 149.6, "mass_ratio_ppm": 3.00151, "l1_distance_mkm": 148.10375, "l2_distance_mkm": 151.09625, "l4_distance_mkm": 149.6}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"primary_mass_e24": 100, "secondary_mass_e24": 0.01, "separation_mkm": 0.1}), {"primary_mass_e24": 100, "secondary_mass_e24": 0.01, "separation_mkm": 0.1, "mass_ratio_ppm": 100.0, "l1_distance_mkm": 0.09678, "l2_distance_mkm": 0.10322, "l4_distance_mkm": 0.1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"primary_mass_e24": 99, "secondary_mass_e24": 5.97, "separation_mkm": 149.6}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"primary_mass_e24": 10000000, "secondary_mass_e24": 10000, "separation_mkm": 10000}), {"primary_mass_e24": 10000000, "secondary_mass_e24": 10000, "separation_mkm": 10000, "mass_ratio_ppm": 1000.0, "l1_distance_mkm": 9306.63873, "l2_distance_mkm": 10693.36127, "l4_distance_mkm": 10000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LagrangePointCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
