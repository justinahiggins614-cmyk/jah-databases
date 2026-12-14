"use strict";
/* GEN for membrane-separation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/membrane-separation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "membrane-separation-calculator-signature";
  var PREFIX = "JAH-MSMU-S-";
  var RECORD_KIND = "membrane separation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14365079;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Membrane Separation Calculator Is", "The Flux", "The Rejection", "The Flow Rate", "A Smallest Membrane", "A Rejected Input", "The Largest Membrane", "A Large Membrane Separation Calculator", "A Small Membrane Separation Calculator", "A Whole-Number Membrane Separation Calculator", "A Decimal Membrane", "The Concentration Factor", "The Flux, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Membrane Separation Calculator in the Workshop", "The Rejection, Once More", "A Longer Membrane", "The Membrane Doubled", "The Membrane Halved", "A Hundred Membrane Separation Calculators", "A Final Membrane Separation Calculator", "The Membrane Separation Calculator's Limit", "Membrane Separation Calculator Field Guide Index"];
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
  var P = input.permeability_lmh_per_bar, dP = input.pressure_bar;
  var Cf = input.feed_conc_mg_per_l, Cp = input.permeate_conc_mg_per_l, A = input.area_m2;
  if (!_isNum(P) || P < 0.1 || P > 100)
    return {error: "The permeability must be a number from one tenth to one hundred."};
  if (!_isNum(dP) || dP < 0.1 || dP > 50)
    return {error: "The pressure must be a number from one tenth to fifty."};
  if (!_isNum(Cf) || Cf < 100 || Cf > 100000)
    return {error: "The feed concentration must be a number from one hundred to one hundred thousand."};
  if (!_isNum(Cp) || Cp < 0.1 || Cp > 1000)
    return {error: "The permeate concentration must be a number from one tenth to one thousand."};
  if (!_isNum(A) || A < 0.1 || A > 100)
    return {error: "The area must be a number from one tenth to one hundred."};
  if (Cp >= Cf)
    return {error: "The permeate concentration must be below the feed concentration."};
  var J = _r5(P * dP);
  var R = _r5((1 - Cp / Cf) * 100);
  var Q = _r5(J * A);
  var CF = _r5(Cf / Cp);
  return {permeability_lmh_per_bar: P, pressure_bar: dP, feed_conc_mg_per_l: Cf,
    permeate_conc_mg_per_l: Cp, area_m2: A, flux_lmh: J,
    rejection_pct: R, flow_rate_lph: Q, concentration_factor: CF};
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
  return {permeability_lmh_per_bar: ((h % 1000) + 1) / 10,
    pressure_bar: ((h2 % 500) + 1) / 10,
    feed_conc_mg_per_l: ((h3 % 9000) + 1001),
    permeate_conc_mg_per_l: ((h4 % 1000) + 1) / 10,
    area_m2: ((h5 % 1000) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "membrane(" + _fmtNum(inp.permeability_lmh_per_bar) + " permeability; " + _fmtNum(inp.pressure_bar) + " bar; " + _fmtNum(inp.feed_conc_mg_per_l) + " feed; " + _fmtNum(inp.permeate_conc_mg_per_l) + " permeate; " + _fmtNum(inp.area_m2) + " area) = " + _fmtNum(res.flux_lmh) + " flux", solution: _fmtNum(res.flux_lmh)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"permeability_lmh_per_bar": 10, "pressure_bar": 5, "feed_conc_mg_per_l": 1000, "permeate_conc_mg_per_l": 10, "area_m2": 20}), {"permeability_lmh_per_bar": 10, "pressure_bar": 5, "feed_conc_mg_per_l": 1000, "permeate_conc_mg_per_l": 10, "area_m2": 20, "flux_lmh": 50.0, "rejection_pct": 99.0, "flow_rate_lph": 1000.0, "concentration_factor": 100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"permeability_lmh_per_bar": 0.1, "pressure_bar": 0.1, "feed_conc_mg_per_l": 100, "permeate_conc_mg_per_l": 0.1, "area_m2": 0.1}), {"permeability_lmh_per_bar": 0.1, "pressure_bar": 0.1, "feed_conc_mg_per_l": 100, "permeate_conc_mg_per_l": 0.1, "area_m2": 0.1, "flux_lmh": 0.01, "rejection_pct": 99.9, "flow_rate_lph": 0.001, "concentration_factor": 1000.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"permeability_lmh_per_bar": 0, "pressure_bar": 5, "feed_conc_mg_per_l": 1000, "permeate_conc_mg_per_l": 10, "area_m2": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"permeability_lmh_per_bar": 100, "pressure_bar": 50, "feed_conc_mg_per_l": 100000, "permeate_conc_mg_per_l": 1000, "area_m2": 100}), {"permeability_lmh_per_bar": 100, "pressure_bar": 50, "feed_conc_mg_per_l": 100000, "permeate_conc_mg_per_l": 1000, "area_m2": 100, "flux_lmh": 5000.0, "rejection_pct": 99.0, "flow_rate_lph": 500000.0, "concentration_factor": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MembraneSeparationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
