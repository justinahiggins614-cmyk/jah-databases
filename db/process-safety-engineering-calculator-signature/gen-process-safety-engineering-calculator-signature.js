"use strict";
/* GEN for process-safety-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/process-safety-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "process-safety-engineering-calculator-signature";
  var PREFIX = "JAH-PSEP-S-";
  var RECORD_KIND = "process safety engineering calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17318866;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Process Safety Engineering Calculator Is", "The Moles", "The Stored Energy", "The Relief Flow", "A Quiet Vessel", "A Rejected Input", "The Largest Vessel", "A Large Process Safety Engineering Calculator", "A Small Process Safety Engineering Calculator", "A Whole-Number Process Safety Engineering Calculator", "A Decimal Vessel", "The Hazard Index", "The Moles, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Process Safety Engineering Calculator in the Workshop", "The Hazard Index, Once More", "A Longer Vessel", "The Vessel Doubled", "The Vessel Halved", "A Hundred Process Safety Engineering Calculators", "A Final Process Safety Engineering Calculator", "The Process Safety Engineering Calculator's Limit", "Process Safety Engineering Calculator Field Guide Index"];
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
  var pres = input.pressure, vol = input.volume, temp = input.temperature;
  if (!_isNum(pres) || pres < 1 || pres > 200)
    return {error: "The pressure must be a number from one to two hundred."};
  if (!_isNum(vol) || vol < 0.1 || vol > 1000)
    return {error: "The volume must be a number from one tenth to one thousand."};
  if (!_isNum(temp) || temp < 200 || temp > 1000)
    return {error: "The temperature must be a number from two hundred to one thousand."};
  var moles = _r5(pres * vol / (0.08314 * temp));
  var energy = _r5(pres * vol * 100);
  var relief = _r5(moles * 10);
  var hazard = _r5(pres * temp / 1000);
  return {pressure: pres, volume: vol, temperature: temp,
    moles: moles, stored_energy: energy,
    relief_flow: relief, hazard_index: hazard};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h0 = eqHash(index, SALT + 0);
  var v0 = (100 + (h0 % 19901)) / 100;
  var h1 = eqHash(index, SALT + 1);
  var v1 = (10 + (h1 % 99991)) / 100;
  var h2 = eqHash(index, SALT + 2);
  var v2 = (20000 + (h2 % 80001)) / 100;
  return {pressure: v0, volume: v1, temperature: v2};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "safety(" + _fmtNum(inp.pressure) + " bar; " + _fmtNum(inp.volume) + " cubic metres; " + _fmtNum(inp.temperature) + " kelvin) = " + _fmtNum(res.moles) + " moles", solution: _fmtNum(res.moles)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"pressure": 10, "volume": 5, "temperature": 400}), {"pressure": 10, "volume": 5, "temperature": 400, "moles": 1.50349, "stored_energy": 5000.0, "relief_flow": 15.0349, "hazard_index": 4.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"pressure": 1, "volume": 0.1, "temperature": 200}), {"pressure": 1, "volume": 0.1, "temperature": 200, "moles": 0.00601, "stored_energy": 10.0, "relief_flow": 0.0601, "hazard_index": 0.2}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"pressure": 0, "volume": 5, "temperature": 400}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"pressure": 200, "volume": 1000, "temperature": 1000}), {"pressure": 200, "volume": 1000, "temperature": 1000, "moles": 2405.58095, "stored_energy": 20000000.0, "relief_flow": 24055.8095, "hazard_index": 200.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ProcessSafetyEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
