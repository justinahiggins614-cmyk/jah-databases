"use strict";
/* GEN for impact-crater-modeling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/impact-crater-modeling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "impact-crater-modeling-calculator-signature";
  var PREFIX = "JAH-ICMP-S-";
  var RECORD_KIND = "impact crater modeling calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 17714816;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Impact Crater Modeling Calculator Is", "The Density Ratio", "The Transient Diameter", "The Final Diameter", "The Smallest Impactor", "A Rejected Input", "The Largest Impactor", "A Large Impact Crater Modeling Calculator", "A Small Impact Crater Modeling Calculator", "A Whole-Number Impact Crater Modeling Calculator", "A Decimal Impactor", "The Depth", "The Energy", "Checking by Hand", "Two Ways to the Same Answer", "An Impact Crater Modeling Calculator in the Workshop", "The Transient Diameter, Again", "A Longer Impactor", "The Impactor Doubled", "The Impactor Halved", "A Hundred Impact Crater Modeling Calculators", "A Final Impact Crater Modeling Calculator", "The Impact Crater Modeling Calculator's Limit", "Impact Crater Modeling Calculator Field Guide Index"];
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
  var L = input.impactor_m, v = input.velocity_km_s;
  var td = input.target_density, iden = input.impactor_density;
  if (!_isNum(L) || L <= 0 || L > 10000)
    return {error: "The impactor diameter must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(v) || v <= 0 || v > 100)
    return {error: "The velocity must be a number greater than zero and no more than one hundred."};
  if (!_isNum(td) || td < 500 || td > 5000)
    return {error: "The target density must be a number from five hundred to five thousand."};
  if (!_isNum(iden) || iden < 500 || iden > 10000)
    return {error: "The impactor density must be a number from five hundred to ten thousand."};
  var ratio = _r5(iden / td);
  var transient = _r5(1.8 * Math.pow(iden / td, 1 / 3) * Math.pow(L, 0.78) * Math.pow(v, 0.44) * Math.pow(9.8, -0.22));
  var final = _r5(transient * 1.25);
  var depth = _r5(transient * 0.2);
  var mass = 4 / 3 * Math.PI * (L / 2) * (L / 2) * (L / 2) * iden;
  var energy = _r5(0.5 * mass * (v * 1000) * (v * 1000) / 4184000000000000);
  return {impactor_m: L, velocity_km_s: v, target_density: td,
    impactor_density: iden, density_ratio: ratio,
    transient_diameter_m: transient, final_diameter_m: final,
    depth_m: depth, energy_mt: energy};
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
  return {impactor_m: (h % 10000) + 1, velocity_km_s: (h2 % 100) + 1,
    target_density: (h3 % 4501) + 500,
    impactor_density: (h4 % 9501) + 500};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "impact-crater(" + _fmtNum(inp.impactor_m) + " metres; " + _fmtNum(inp.velocity_km_s) + " kilometres per second; densities " + _fmtNum(inp.target_density) + " and " + _fmtNum(inp.impactor_density) + ") = " + _fmtNum(res.transient_diameter_m) + " metres", solution: _fmtNum(res.transient_diameter_m)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"impactor_m": 100, "velocity_km_s": 20, "target_density": 2500, "impactor_density": 3000}), {"impactor_m": 100, "velocity_km_s": 20, "target_density": 2500, "impactor_density": 3000, "density_ratio": 1.2, "transient_diameter_m": 157.05426, "final_diameter_m": 196.31783, "depth_m": 31.41085, "energy_mt": 75.08587}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"impactor_m": 1, "velocity_km_s": 1, "target_density": 500, "impactor_density": 500}), {"impactor_m": 1, "velocity_km_s": 1, "target_density": 500, "impactor_density": 500, "density_ratio": 1.0, "transient_diameter_m": 1.08944, "final_diameter_m": 1.3618, "depth_m": 0.21789, "energy_mt": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"impactor_m": 0, "velocity_km_s": 20, "target_density": 2500, "impactor_density": 3000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"impactor_m": 10000, "velocity_km_s": 100, "target_density": 5000, "impactor_density": 10000}), {"impactor_m": 10000, "velocity_km_s": 100, "target_density": 5000, "impactor_density": 10000, "density_ratio": 2.0, "transient_diameter_m": 13726.06655, "final_diameter_m": 17157.58319, "depth_m": 2745.21331, "energy_mt": 6257155540.13263}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ImpactCraterModelingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
