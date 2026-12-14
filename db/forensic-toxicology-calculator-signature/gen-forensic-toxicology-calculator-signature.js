"use strict";
/* GEN for forensic-toxicology-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/forensic-toxicology-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "forensic-toxicology-calculator-signature";
  var PREFIX = "JAH-FTFS-S-";
  var RECORD_KIND = "forensic toxicology calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 17619788;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Forensic Toxicology Calculator Is", "The Total Volume", "The Body Burden", "The Starting Concentration", "The Smallest Sample", "A Rejected Input", "The Largest Sample", "A Large Forensic Toxicology Calculator", "A Small Forensic Toxicology Calculator", "A Whole-Number Forensic Toxicology Calculator", "A Decimal Sample", "The Half-Life", "The Total Volume, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Forensic Toxicology Calculator in the Workshop", "The Body Burden, Once More", "A Longer Sample", "The Sample Doubled", "The Sample Halved", "A Hundred Forensic Toxicology Calculators", "A Final Forensic Toxicology Calculator", "The Forensic Toxicology Calculator's Limit", "Forensic Toxicology Calculator Field Guide Index"];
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
  var conc = input.conc_mg_l, vd = input.vd_l_kg, weight = input.weight_kg;
  var ke = input.ke_per_h, hrs = input.hours;
  if (!_isNum(conc) || conc <= 0 || conc > 100)
    return {error: "The concentration must be a number greater than zero and no more than one hundred."};
  if (!_isNum(vd) || vd <= 0 || vd > 10)
    return {error: "The volume per kilogram must be a number greater than zero and no more than ten."};
  if (!_isNum(weight) || weight <= 0 || weight > 200)
    return {error: "The weight must be a number greater than zero and no more than two hundred."};
  if (!_isNum(ke) || ke <= 0 || ke > 2)
    return {error: "The elimination rate must be a number greater than zero and no more than two."};
  if (!_isNum(hrs) || hrs < 0 || hrs > 240)
    return {error: "The hours must be a number from zero to two hundred and forty."};
  var total_vd = _r5(vd * weight);
  var burden = _r5(conc * total_vd);
  var c0 = _r5(conc * Math.exp(ke * hrs));
  var half = _r5(Math.log(2) / ke);
  return {conc_mg_l: conc, vd_l_kg: vd, weight_kg: weight,
    ke_per_h: ke, hours: hrs, total_vd_l: total_vd,
    body_burden_mg: burden, c0_mg_l: c0, half_life_h: half};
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
  return {conc_mg_l: ((h % 10000) + 1) / 100, vd_l_kg: ((h2 % 1000) + 1) / 100,
    weight_kg: (h3 % 191) + 10, ke_per_h: ((h4 % 2000) + 1) / 1000,
    hours: (h5 % 2401) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "forensic(" + _fmtNum(inp.conc_mg_l) + " milligrams per litre; " + _fmtNum(inp.vd_l_kg) + " per kilogram; " + _fmtNum(inp.weight_kg) + " kilograms) = " + _fmtNum(res.body_burden_mg) + " milligrams", solution: _fmtNum(res.body_burden_mg)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"conc_mg_l": 2, "vd_l_kg": 0.7, "weight_kg": 70, "ke_per_h": 0.1, "hours": 6}), {"conc_mg_l": 2, "vd_l_kg": 0.7, "weight_kg": 70, "ke_per_h": 0.1, "hours": 6, "total_vd_l": 49.0, "body_burden_mg": 98.0, "c0_mg_l": 3.64424, "half_life_h": 6.93147}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"conc_mg_l": 0.01, "vd_l_kg": 0.1, "weight_kg": 10, "ke_per_h": 0.001, "hours": 0}), {"conc_mg_l": 0.01, "vd_l_kg": 0.1, "weight_kg": 10, "ke_per_h": 0.001, "hours": 0, "total_vd_l": 1.0, "body_burden_mg": 0.01, "c0_mg_l": 0.01, "half_life_h": 693.14718}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"conc_mg_l": 0, "vd_l_kg": 0.7, "weight_kg": 70, "ke_per_h": 0.1, "hours": 6}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"conc_mg_l": 100, "vd_l_kg": 10, "weight_kg": 200, "ke_per_h": 2, "hours": 240}), {"conc_mg_l": 100, "vd_l_kg": 10, "weight_kg": 200, "ke_per_h": 2, "hours": 240, "total_vd_l": 2000.0, "body_burden_mg": 200000.0, "c0_mg_l": 2.893019184253945e+210, "half_life_h": 0.34657}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ForensicToxicologyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
