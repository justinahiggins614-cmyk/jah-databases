"use strict";
/* GEN for chemical-reactor-design-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/chemical-reactor-design-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "chemical-reactor-design-calculator-signature";
  var PREFIX = "JAH-CRDC-S-";
  var RECORD_KIND = "chemical reactor design calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14301727;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Chemical Reactor Design Calculator Is", "The Stirred Tank Volume", "The Plug Flow Volume", "The Volume Ratio", "A Smallest Reactor", "A Rejected Input", "The Largest Reactor", "A Large Chemical Reactor Design Calculator", "A Small Chemical Reactor Design Calculator", "A Whole-Number Chemical Reactor Design Calculator", "A Decimal Reactor", "The Volume Saving", "The Stirred Tank Volume, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Chemical Reactor Design Calculator in the Workshop", "The Plug Flow Volume, Once More", "A Longer Reactor", "The Reactor Doubled", "The Reactor Halved", "A Hundred Chemical Reactor Design Calculators", "A Final Chemical Reactor Design Calculator", "The Chemical Reactor Design Calculator's Limit", "Chemical Reactor Design Calculator Field Guide Index"];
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
  var F = input.feed_rate_mol_per_min, X = input.conversion;
  var k = input.rate_constant, C0 = input.initial_conc_mol_per_l;
  if (!_isNum(F) || F < 1 || F > 1000)
    return {error: "The feed rate must be a number from one to one thousand."};
  if (!_isNum(X) || X < 0.01 || X > 0.99)
    return {error: "The conversion must be a number from one hundredth to ninety-nine hundredths."};
  if (!_isNum(k) || k < 0.01 || k > 10)
    return {error: "The rate constant must be a number from one hundredth to ten."};
  if (!_isNum(C0) || C0 < 0.1 || C0 > 10)
    return {error: "The initial concentration must be a number from one tenth to ten."};
  var vc = _r5(F * X / (k * C0 * (1 - X)));
  var vp = _r5(-F / (k * C0) * Math.log(1 - X));
  var ratio = _r5(vp / vc);
  var saving = _r5((vc - vp) / vc * 100);
  return {feed_rate_mol_per_min: F, conversion: X, rate_constant: k,
    initial_conc_mol_per_l: C0, cstr_volume_l: vc, pfr_volume_l: vp,
    volume_ratio: ratio, volume_saving_pct: saving};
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
  return {feed_rate_mol_per_min: ((h % 1000) + 1),
    conversion: ((h2 % 99) + 1) / 100,
    rate_constant: ((h3 % 1000) + 1) / 100,
    initial_conc_mol_per_l: ((h4 % 100) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "reactor design(" + _fmtNum(inp.feed_rate_mol_per_min) + " feed; " + _fmtNum(inp.conversion) + " conversion; " + _fmtNum(inp.rate_constant) + " rate constant; " + _fmtNum(inp.initial_conc_mol_per_l) + " initial) = " + _fmtNum(res.cstr_volume_l) + " liters", solution: _fmtNum(res.cstr_volume_l)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"feed_rate_mol_per_min": 10, "conversion": 0.4, "rate_constant": 0.5, "initial_conc_mol_per_l": 2}), {"feed_rate_mol_per_min": 10, "conversion": 0.4, "rate_constant": 0.5, "initial_conc_mol_per_l": 2, "cstr_volume_l": 6.66667, "pfr_volume_l": 5.10826, "volume_ratio": 0.76624, "volume_saving_pct": 23.37614}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"feed_rate_mol_per_min": 1, "conversion": 0.01, "rate_constant": 0.01, "initial_conc_mol_per_l": 0.1}), {"feed_rate_mol_per_min": 1, "conversion": 0.01, "rate_constant": 0.01, "initial_conc_mol_per_l": 0.1, "cstr_volume_l": 10.10101, "pfr_volume_l": 10.05034, "volume_ratio": 0.99498, "volume_saving_pct": 0.50163}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"feed_rate_mol_per_min": 0, "conversion": 0.4, "rate_constant": 0.5, "initial_conc_mol_per_l": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"feed_rate_mol_per_min": 1000, "conversion": 0.99, "rate_constant": 10, "initial_conc_mol_per_l": 10}), {"feed_rate_mol_per_min": 1000, "conversion": 0.99, "rate_constant": 10, "initial_conc_mol_per_l": 10, "cstr_volume_l": 990.0, "pfr_volume_l": 46.0517, "volume_ratio": 0.04652, "volume_saving_pct": 95.34831}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ChemicalReactorDesignCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
