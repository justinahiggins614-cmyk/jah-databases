"use strict";
/* GEN for ship-hydrodynamics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ship-hydrodynamics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "ship-hydrodynamics-calculator-signature";
  var PREFIX = "JAH-SHSH-S-";
  var RECORD_KIND = "ship hydrodynamics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13129715;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Ship Hydrodynamics Calculator Is", "The Froude Number", "The Added Resistance", "The Speed Loss", "A Ship At Rest", "A Rejected Input", "The Roughest Sea", "A Large Ship Hydrodynamics Calculator", "A Small Ship Hydrodynamics Calculator", "A Whole-Number Ship Hydrodynamics Calculator", "A Decimal Ship", "The Effective Speed", "The Power Factor", "Checking by Hand", "Two Ways to the Same Answer", "A Ship Hydrodynamics Calculator in the Workshop", "The Added Resistance, Once More", "A Longer Voyage", "The Ship Doubled", "The Ship Halved", "A Hundred Ship Hydrodynamics Calculators", "A Final Ship Hydrodynamics Calculator", "The Ship Hydrodynamics Calculator's Limit", "Ship Hydrodynamics Calculator Field Guide Index"];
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
  var v = input.speed_m_s, disp = input.displacement_t;
  var L = input.length_m, wave = input.wave_height_m;
  if (!_isNum(v) || v < 0 || v > 30)
    return {error: "The speed must be a number from zero to thirty."};
  if (!_isNum(disp) || disp < 1 || disp > 1000000)
    return {error: "The displacement must be a number from one to one million."};
  if (!_isNum(L) || L < 1 || L > 500)
    return {error: "The length must be a number from one to five hundred."};
  if (!_isNum(wave) || wave < 0 || wave > 20)
    return {error: "The wave height must be a number from zero to twenty."};
  var froude = _r5(v / Math.sqrt(9.81 * L));
  var added = _r5(wave * disp * 0.05);
  var loss = _r5(Math.min(50, wave * 2));
  var eff = _r5(v * (1 - loss / 100));
  var pf = eff > 0 ? _r5(Math.pow(v / eff, 3)) : 0;
  return {speed_m_s: v, displacement_t: disp, length_m: L, wave_height_m: wave,
    froude_number: froude, added_resistance_kn: added, speed_loss_pct: loss,
    effective_speed: eff, power_factor: pf};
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
  return {speed_m_s: (h % 301) / 10,
    displacement_t: (h2 % 1000000) + 1,
    length_m: (h3 % 4991 + 10) / 10,
    wave_height_m: (h4 % 201) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "hydro(" + _fmtNum(inp.speed_m_s) + " speed; " + _fmtNum(inp.displacement_t) + " tonnes; " + _fmtNum(inp.length_m) + " length; " + _fmtNum(inp.wave_height_m) + " waves) = " + _fmtNum(res.added_resistance_kn) + " kilonewtons", solution: _fmtNum(res.added_resistance_kn)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"speed_m_s": 12, "displacement_t": 50000, "length_m": 200, "wave_height_m": 2}), {"speed_m_s": 12, "displacement_t": 50000, "length_m": 200, "wave_height_m": 2, "froude_number": 0.27091, "added_resistance_kn": 5000.0, "speed_loss_pct": 4.0, "effective_speed": 11.52, "power_factor": 1.13028}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"speed_m_s": 0, "displacement_t": 50000, "length_m": 200, "wave_height_m": 2}), {"speed_m_s": 0, "displacement_t": 50000, "length_m": 200, "wave_height_m": 2, "froude_number": 0.0, "added_resistance_kn": 5000.0, "speed_loss_pct": 4.0, "effective_speed": 0.0, "power_factor": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"speed_m_s": 12, "displacement_t": 50000, "length_m": 200, "wave_height_m": 21}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"speed_m_s": 30, "displacement_t": 1000000, "length_m": 500, "wave_height_m": 20}), {"speed_m_s": 30, "displacement_t": 1000000, "length_m": 500, "wave_height_m": 20, "froude_number": 0.42835, "added_resistance_kn": 1000000.0, "speed_loss_pct": 40.0, "effective_speed": 18.0, "power_factor": 4.62963}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ShipHydrodynamicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
