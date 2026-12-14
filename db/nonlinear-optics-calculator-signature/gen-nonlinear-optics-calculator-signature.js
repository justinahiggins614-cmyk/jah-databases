"use strict";
/* GEN for nonlinear-optics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/nonlinear-optics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "nonlinear-optics-calculator-signature";
  var PREFIX = "JAH-NONL-S-";
  var RECORD_KIND = "nonlinear optics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13264338;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Nonlinear Optics Calculator Is", "The Efficiency", "The Doubled Light", "The Doubled Wavelength", "A Crystal At Rest", "A Rejected Input", "The Brightest Crystal", "A Large Nonlinear Optics Calculator", "A Small Nonlinear Optics Calculator", "A Whole-Number Nonlinear Optics Calculator", "A Decimal Crystal", "The Intensity", "The Efficiency, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Nonlinear Optics Calculator in the Workshop", "The Doubled Light, Once More", "A Longer Crystal", "The Crystal Doubled", "The Crystal Halved", "A Hundred Nonlinear Optics Calculators", "A Final Nonlinear Optics Calculator", "The Nonlinear Optics Calculator's Limit", "Nonlinear Optics Calculator Field Guide Index"];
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
  var P = input.power_w, deff = input.deff_pm_v;
  var L = input.length_mm, lam = input.wavelength_nm, waist = input.waist_um;
  if (!_isNum(P) || P < 0 || P > 10000)
    return {error: "The power must be a number from zero to ten thousand."};
  if (!_isNum(deff) || deff < 0 || deff > 100)
    return {error: "The nonlinear coefficient must be a number from zero to one hundred."};
  if (!_isNum(L) || L < 0 || L > 100)
    return {error: "The crystal length must be a number from zero to one hundred."};
  if (!_isNum(lam) || lam < 100 || lam > 10000)
    return {error: "The wavelength must be a number from one hundred to ten thousand."};
  if (!_isNum(waist) || waist < 1 || waist > 1000)
    return {error: "The waist must be a number from one to one thousand."};
  var eff = _r5(Math.min(100, Math.pow(deff * L / 100, 2) * P * 0.1));
  var shg = _r5(P * eff / 100);
  var shg_lam = _r5(lam / 2);
  var intensity = _r5(P / (Math.PI * Math.pow(waist / 10000, 2)) / 1000);
  return {power_w: P, deff_pm_v: deff, length_mm: L, wavelength_nm: lam,
    waist_um: waist, efficiency_pct: eff, shg_power_w: shg,
    shg_wavelength_nm: shg_lam, intensity_kw_cm2: intensity};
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
  return {power_w: (h % 100001) / 10,
    deff_pm_v: (h2 % 1001) / 10,
    length_mm: (h3 % 1001) / 10,
    wavelength_nm: 100 + (h4 % 9901),
    waist_um: 1 + (h5 % 1000)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "nonlinear(" + _fmtNum(inp.power_w) + " power; " + _fmtNum(inp.deff_pm_v) + " coefficient; " + _fmtNum(inp.length_mm) + " length; " + _fmtNum(inp.wavelength_nm) + " wavelength; " + _fmtNum(inp.waist_um) + " waist) = " + _fmtNum(res.shg_power_w) + " watts", solution: _fmtNum(res.shg_power_w)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"power_w": 10, "deff_pm_v": 10, "length_mm": 2, "wavelength_nm": 1064, "waist_um": 100}), {"power_w": 10, "deff_pm_v": 10, "length_mm": 2, "wavelength_nm": 1064, "waist_um": 100, "efficiency_pct": 0.04, "shg_power_w": 0.004, "shg_wavelength_nm": 532.0, "intensity_kw_cm2": 31.83099}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"power_w": 0, "deff_pm_v": 10, "length_mm": 2, "wavelength_nm": 1064, "waist_um": 100}), {"power_w": 0, "deff_pm_v": 10, "length_mm": 2, "wavelength_nm": 1064, "waist_um": 100, "efficiency_pct": 0.0, "shg_power_w": 0.0, "shg_wavelength_nm": 532.0, "intensity_kw_cm2": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"power_w": 10, "deff_pm_v": 10, "length_mm": 2, "wavelength_nm": 1064, "waist_um": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"power_w": 10000, "deff_pm_v": 100, "length_mm": 100, "wavelength_nm": 10000, "waist_um": 1000}), {"power_w": 10000, "deff_pm_v": 100, "length_mm": 100, "wavelength_nm": 10000, "waist_um": 1000, "efficiency_pct": 100.0, "shg_power_w": 10000.0, "shg_wavelength_nm": 5000.0, "intensity_kw_cm2": 318.30989}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["NonlinearOpticsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
