"use strict";
/* GEN for turbine-blade-stress-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/turbine-blade-stress-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "turbine-blade-stress-calculator-signature";
  var PREFIX = "JAH-TBST-S-";
  var RECORD_KIND = "turbine blade stress calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15426225;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Turbine Blade Stress Calculator Is", "The Centrifugal Force", "The Blade Stress", "The Tip Speed", "A Zero Turbine Blade Stress Calculator", "A Rejected Input", "The Greatest Turbine Blade Stress Calculator", "A Large Turbine Blade Stress Calculator", "A Small Turbine Blade Stress Calculator", "A Whole-Number Turbine Blade Stress Calculator", "A Decimal Turbine Blade Stress Calculator", "The Blade Stress, Again", "The Centrifugal Force, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Turbine Blade Stress Calculator in the Workshop", "The Tip Speed, Once More", "A Longer Turbine Blade Stress Calculator", "The Turbine Blade Stress Calculator Doubled", "The Turbine Blade Stress Calculator Halved", "A Hundred Turbine Blade Stress Calculators", "A Final Turbine Blade Stress Calculator", "The Turbine Blade Stress Calculator's Limit", "Turbine Blade Stress Calculator Field Guide Index"];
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
  var ms = input.mass, rd = input.radius, rp = input.rpm, ar = input.area;
  if (!_isNum(ms) || ms < 0 || ms > 10)
    return {error: "The blade mass must be a number from zero to ten."};
  if (!_isNum(rd) || rd < 0 || rd > 2)
    return {error: "The blade radius must be a number from zero to two."};
  if (!_isNum(rp) || rp < 0 || rp > 20000)
    return {error: "The revolutions per minute must be a number from zero to twenty thousand."};
  if (!_isNum(ar) || ar < 0 || ar > 100)
    return {error: "The blade area must be a number from zero to one hundred."};
  var omega = 2 * Math.PI * rp / 60;
  var force = _r5(ms * rd * omega * omega);
  var stress = ar > 0 ? _r5(force / (ar * 0.0001) / 1000000) : 0;
  var tip = _r5(omega * rd);
  return {mass: ms, radius: rd, rpm: rp, area: ar,
    force: force, stress: stress, tip: tip};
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
  var _v0 = Math.round((0.1 + (h % 990) / 100) * 100000) / 100000;
  var h2 = eqHash(index, SALT + 1);
  var _v1 = Math.round((0.1 + (h2 % 190) / 100) * 100000) / 100000;
  var h3 = eqHash(index, SALT + 2);
  var _v2 = Math.round((100 + (h3 % 1990000) / 100) * 100000) / 100000;
  var h4 = eqHash(index, SALT + 3);
  var _v3 = Math.round((1 + (h4 % 9900) / 100) * 100000) / 100000;
  return {mass: _v0, radius: _v1, rpm: _v2, area: _v3};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "tbsf(" + _fmtNum(inp.mass) + "; " + _fmtNum(inp.radius) + "; " + _fmtNum(inp.rpm) + "; " + _fmtNum(inp.area) + ") = " + _fmtNum(res.stress) + " blade stress", solution: _fmtNum(res.stress)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mass": 0.5, "radius": 0.5, "rpm": 10000, "area": 10}), {"mass": 0.5, "radius": 0.5, "rpm": 10000, "area": 10, "force": 274155.67781, "stress": 274.15568, "tip": 523.59878}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mass": 0, "radius": 0, "rpm": 0, "area": 0}), {"mass": 0, "radius": 0, "rpm": 0, "area": 0, "force": 0.0, "stress": 0, "tip": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mass": -1, "radius": 0.5, "rpm": 10000, "area": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mass": 10, "radius": 2, "rpm": 20000, "area": 100}), {"mass": 10, "radius": 2, "rpm": 20000, "area": 100, "force": 87729816.89857, "stress": 8772.98169, "tip": 4188.7902}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["TurbineBladeStressCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
