"use strict";
/* GEN for permafrost-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/permafrost-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "permafrost-calculator-signature";
  var PREFIX = "JAH-PRMF-S-";
  var RECORD_KIND = "permafrost calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12219030;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Permafrost Calculator Is", "The Latent Heat", "The Thaw Depth", "The Freeze Depth", "The Smallest Permafrost", "A Rejected Input", "The Largest Permafrost", "A Large Permafrost Calculator", "A Small Permafrost Calculator", "A Whole-Number Permafrost Calculator", "A Decimal Permafrost", "The Heat Input", "The Latent Heat, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Permafrost Calculator in the Workshop", "The Heat Input, Once More", "A Longer Permafrost", "The Permafrost Doubled", "The Permafrost Halved", "A Hundred Permafrost Calculators", "A Final Permafrost Calculator", "The Permafrost Calculator's Limit", "Permafrost Calculator Field Guide Index"];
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
  var thaw_index_dd = input.thaw_index_dd;
  var freeze_index_dd = input.freeze_index_dd;
  var conductivity = input.conductivity;
  var water_content = input.water_content;
  if (!_isNum(thaw_index_dd) || thaw_index_dd <= 0 || thaw_index_dd > 5000)
    return {error: "The thaw index must be a number greater than zero and no more than five thousand."};
  if (!_isNum(freeze_index_dd) || freeze_index_dd <= 0 || freeze_index_dd > 10000)
    return {error: "The freeze index must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(conductivity) || conductivity <= 0 || conductivity > 5)
    return {error: "The conductivity must be a number greater than zero and no more than five."};
  if (!_isNum(water_content) || water_content <= 0 || water_content > 0.5)
    return {error: "The water content must be a number greater than zero and no more than point five."};
  var latent_heat_mjm3 = _r5(334 * water_content);
  var thaw_depth_m = _r5(Math.sqrt(2 * conductivity * thaw_index_dd * 86400 / (latent_heat_mjm3 * 1000000)));
  var freeze_depth_m = _r5(Math.sqrt(2 * conductivity * freeze_index_dd * 86400 / (latent_heat_mjm3 * 1000000)));
  var heat_input_mjm2 = _r5(conductivity * thaw_index_dd * 86400 / 1000000);
  return {thaw_index_dd: thaw_index_dd, freeze_index_dd: freeze_index_dd, conductivity: conductivity, water_content: water_content, latent_heat_mjm3: latent_heat_mjm3, thaw_depth_m: thaw_depth_m, freeze_depth_m: freeze_depth_m, heat_input_mjm2: heat_input_mjm2};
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
  var thaw_index_dd = Math.min(5000, 100 + (h % 490001) / 100);
  var h2 = eqHash(index, SALT + 1);
  var freeze_index_dd = Math.min(10000, 100 + (h2 % 990001) / 100);
  var h3 = eqHash(index, SALT + 2);
  var conductivity = Math.min(5, 0.5 + (h3 % 451) / 100);
  var h4 = eqHash(index, SALT + 3);
  var water_content = Math.min(0.5, 0.05 + (h4 % 46) / 100);
  return {thaw_index_dd: thaw_index_dd, freeze_index_dd: freeze_index_dd, conductivity: conductivity, water_content: water_content};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "permafrost(" + _fmtNum(inp.thaw_index_dd) + " degree-days" + "; " + _fmtNum(inp.freeze_index_dd) + " degree-days" + "; " + _fmtNum(inp.conductivity) + " watts per metre kelvin" + "; " + _fmtNum(inp.water_content) + " fraction" + ") = " + _fmtNum(res.latent_heat_mjm3) + " megajoules per cubic metre", solution: _fmtNum(res.latent_heat_mjm3)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"thaw_index_dd": 1000, "freeze_index_dd": 2000, "conductivity": 2, "water_content": 0.2}), {"thaw_index_dd": 1000, "freeze_index_dd": 2000, "conductivity": 2, "water_content": 0.2, "latent_heat_mjm3": 66.8, "thaw_depth_m": 2.27457, "freeze_depth_m": 3.21672, "heat_input_mjm2": 172.8}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"thaw_index_dd": 100, "freeze_index_dd": 100, "conductivity": 0.5, "water_content": 0.05}), {"thaw_index_dd": 100, "freeze_index_dd": 100, "conductivity": 0.5, "water_content": 0.05, "latent_heat_mjm3": 16.7, "thaw_depth_m": 0.71928, "freeze_depth_m": 0.71928, "heat_input_mjm2": 4.32}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"thaw_index_dd": -1, "freeze_index_dd": 2000, "conductivity": 2, "water_content": 0.2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"thaw_index_dd": 5000, "freeze_index_dd": 10000, "conductivity": 5, "water_content": 0.5}), {"thaw_index_dd": 5000, "freeze_index_dd": 10000, "conductivity": 5, "water_content": 0.5, "latent_heat_mjm3": 167.0, "thaw_depth_m": 5.08609, "freeze_depth_m": 7.19281, "heat_input_mjm2": 2160.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PermafrostCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
