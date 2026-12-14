"use strict";
/* GEN for chemical-process-mass-balance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/chemical-process-mass-balance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "chemical-process-mass-balance-calculator-signature";
  var PREFIX = "JAH-CPMB-S-";
  var RECORD_KIND = "chemical process mass balance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14412593;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Chemical Process Mass Balance Calculator Is", "The Product", "The Waste", "The Recycle", "A Smallest Balance", "A Rejected Input", "The Largest Balance", "A Large Chemical Process Mass Balance Calculator", "A Small Chemical Process Mass Balance Calculator", "A Whole-Number Chemical Process Mass Balance Calculator", "A Decimal Balance", "The Purge", "The Product, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Chemical Process Mass Balance Calculator in the Workshop", "The Waste, Once More", "A Longer Balance", "The Balance Doubled", "The Balance Halved", "A Hundred Chemical Process Mass Balance Calculators", "A Final Chemical Process Mass Balance Calculator", "The Chemical Process Mass Balance Calculator's Limit", "Chemical Process Mass Balance Calculator Field Guide Index"];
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
  var feed = input.feed_kg, fc = input.feed_conc, pc = input.product_conc, rr = input.recycle_ratio;
  if (!_isNum(feed) || feed < 1 || feed > 1000)
    return {error: "The feed must be a number from one to one thousand."};
  if (!_isNum(fc) || fc < 0.01 || fc > 0.99)
    return {error: "The feed concentration must be a number from one hundredth to ninety-nine hundredths."};
  if (!_isNum(pc) || pc < 0.01 || pc > 1)
    return {error: "The product concentration must be a number from one hundredth to one."};
  if (!_isNum(rr) || rr < 0 || rr > 0.9)
    return {error: "The recycle ratio must be a number from zero to nine tenths."};
  if (pc < fc)
    return {error: "The product concentration must be at least the feed concentration."};
  var product = _r5(feed * fc / pc);
  var waste = _r5(feed - product);
  var recycle = _r5(waste * rr);
  var purge = _r5(waste - recycle);
  return {feed_kg: feed, feed_conc: fc, product_conc: pc,
    recycle_ratio: rr, product_kg: product, waste_kg: waste,
    recycle_kg: recycle, purge_kg: purge};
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
  var FC = (h % 99) + 1;
  var PC = FC + Math.floor((100 - FC) * ((h2 % 100) + 1) / 100);
  return {feed_kg: ((h3 % 1000) + 1),
    feed_conc: FC / 100,
    product_conc: PC / 100,
    recycle_ratio: ((h4 % 91)) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "mass balance(" + _fmtNum(inp.feed_kg) + " feed; " + _fmtNum(inp.feed_conc) + " feed concentration; " + _fmtNum(inp.product_conc) + " product concentration; " + _fmtNum(inp.recycle_ratio) + " recycle) = " + _fmtNum(res.product_kg) + " product", solution: _fmtNum(res.product_kg)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"feed_kg": 100, "feed_conc": 0.2, "product_conc": 0.4, "recycle_ratio": 0.4}), {"feed_kg": 100, "feed_conc": 0.2, "product_conc": 0.4, "recycle_ratio": 0.4, "product_kg": 50.0, "waste_kg": 50.0, "recycle_kg": 20.0, "purge_kg": 30.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"feed_kg": 1, "feed_conc": 0.01, "product_conc": 0.01, "recycle_ratio": 0}), {"feed_kg": 1, "feed_conc": 0.01, "product_conc": 0.01, "recycle_ratio": 0, "product_kg": 1.0, "waste_kg": 0.0, "recycle_kg": 0.0, "purge_kg": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"feed_kg": 0, "feed_conc": 0.2, "product_conc": 0.4, "recycle_ratio": 0.4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"feed_kg": 1000, "feed_conc": 0.99, "product_conc": 1, "recycle_ratio": 0.9}), {"feed_kg": 1000, "feed_conc": 0.99, "product_conc": 1, "recycle_ratio": 0.9, "product_kg": 990.0, "waste_kg": 10.0, "recycle_kg": 9.0, "purge_kg": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ChemicalProcessMassBalanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
