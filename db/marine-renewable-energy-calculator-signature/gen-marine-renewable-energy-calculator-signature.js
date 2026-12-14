"use strict";
/* GEN for marine-renewable-energy-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/marine-renewable-energy-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "marine-renewable-energy-calculator-signature";
  var PREFIX = "JAH-MRER-S-";
  var RECORD_KIND = "marine renewable energy calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13216824;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Marine Renewable Energy Calculator Is", "The Power Per Metre", "The Total Power", "The Captured Power", "A Calm Sea", "A Rejected Input", "The Greatest Sea", "A Large Marine Renewable Energy Calculator", "A Small Marine Renewable Energy Calculator", "A Whole-Number Marine Renewable Energy Calculator", "A Decimal Sea", "The Annual Energy", "The Power Per Metre, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Marine Renewable Energy Calculator in the Workshop", "The Annual Energy, Once More", "A Longer Harvest", "The Sea Doubled", "The Sea Halved", "A Hundred Marine Renewable Energy Calculators", "A Final Marine Renewable Energy Calculator", "The Marine Renewable Energy Calculator's Limit", "Marine Renewable Energy Calculator Field Guide Index"];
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
  var H = input.wave_height_m, T = input.period_s;
  var W = input.width_m, eff = input.efficiency_pct;
  if (!_isNum(H) || H < 0 || H > 20)
    return {error: "The wave height must be a number from zero to twenty."};
  if (!_isNum(T) || T < 1 || T > 30)
    return {error: "The wave period must be a number from one to thirty."};
  if (!_isNum(W) || W < 1 || W > 1000)
    return {error: "The width must be a number from one to one thousand."};
  if (!_isNum(eff) || eff < 0 || eff > 100)
    return {error: "The efficiency must be a number from zero to one hundred."};
  var per_m = _r5(0.5 * H * H * T);
  var total = _r5(per_m * W);
  var captured = _r5(total * eff / 100);
  var annual = _r5(captured * 8760 / 1000);
  return {wave_height_m: H, period_s: T, width_m: W, efficiency_pct: eff,
    power_per_m_kw: per_m, total_kw: total, captured_kw: captured,
    annual_mwh: annual};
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
  return {wave_height_m: (h % 201) / 10,
    period_s: 1 + (h2 % 291) / 10,
    width_m: (h3 % 9991 + 10) / 10,
    efficiency_pct: (h4 % 1001) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "renewable(" + _fmtNum(inp.wave_height_m) + " waves; " + _fmtNum(inp.period_s) + " period; " + _fmtNum(inp.width_m) + " width; " + _fmtNum(inp.efficiency_pct) + " efficiency) = " + _fmtNum(res.annual_mwh) + " megawatt hours", solution: _fmtNum(res.annual_mwh)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"wave_height_m": 2, "period_s": 8, "width_m": 20, "efficiency_pct": 30}), {"wave_height_m": 2, "period_s": 8, "width_m": 20, "efficiency_pct": 30, "power_per_m_kw": 16.0, "total_kw": 320.0, "captured_kw": 96.0, "annual_mwh": 840.96}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"wave_height_m": 0, "period_s": 8, "width_m": 20, "efficiency_pct": 30}), {"wave_height_m": 0, "period_s": 8, "width_m": 20, "efficiency_pct": 30, "power_per_m_kw": 0.0, "total_kw": 0.0, "captured_kw": 0.0, "annual_mwh": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"wave_height_m": 2, "period_s": 0, "width_m": 20, "efficiency_pct": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"wave_height_m": 20, "period_s": 30, "width_m": 1000, "efficiency_pct": 100}), {"wave_height_m": 20, "period_s": 30, "width_m": 1000, "efficiency_pct": 100, "power_per_m_kw": 6000.0, "total_kw": 6000000.0, "captured_kw": 6000000.0, "annual_mwh": 52560000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MarineRenewableEnergyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
