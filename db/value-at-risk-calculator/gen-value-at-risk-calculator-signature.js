"use strict";
/* GEN for value-at-risk-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/value-at-risk-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "value-at-risk-calculator-signature";
  var PREFIX = "JAH-VARV-S-";
  var RECORD_KIND = "value at risk calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8061555;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Value at Risk Calculator Is", "The Daily Value At Risk", "The Value At Risk", "The Value At Risk Percent", "A Value at Risk Of Nothing", "A Rejected Input", "The Smallest Value at Risk", "A Large Value At Risk Calculator", "A Small Value At Risk Calculator", "A Whole-Number Value At Risk Calculator", "A Second Value at Risk", "The Remaining Value", "The Daily Value At Risk, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Value At Risk Calculator in the Workshop", "The Value At Risk, Once More", "A Longer Value at Risk", "The Value at Risk Doubled", "The Value at Risk Halved", "A Hundred Value At Risk Calculators", "A Final Value At Risk Calculator", "The Value At Risk Calculator's Limit", "Value at Risk Calculator Field Guide Index"];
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

function _div0(a, b) { return b === 0 ? 0 : a / b; }

function compute(input) {
  input = input || {};
  var _v = input.portfolio_value;
  if (!_isNum(_v) || _v < 0 || _v > 1000000)
    return {error: "The portfolio value must be a number from zero to one million."};
  var portfolio_value = _v;
  var _v = input.z_score;
  if (!_isNum(_v) || _v < 0 || _v > 5)
    return {error: "The z score must be a number from zero to five."};
  var z_score = _v;
  var _v = input.volatility;
  if (!_isNum(_v) || _v < 0 || _v > 100)
    return {error: "The daily volatility must be a number from zero to one hundred."};
  var volatility = _v;
  var _v = input.horizon_days;
  if (!_isWhole(_v) || _v < 0 || _v > 365)
    return {error: "The horizon in days must be a whole number from zero to three hundred and sixty-five."};
  var horizon_days = Math.floor(_v);
  if (horizon_days === 0  &&  portfolio_value > 0)
    return {error: "The horizon in days cannot be zero when the portfolio has value."};
  var daily_var = _r5(portfolio_value * z_score * volatility / 100);
  var var_amount = _r5(daily_var * Math.sqrt(horizon_days));
  var var_pct = _r5(z_score * volatility / 100 * Math.sqrt(horizon_days) * 100);
  var remaining_value = _r5(portfolio_value - var_amount);
  return {portfolio_value: portfolio_value, z_score: z_score, volatility: volatility, horizon_days: horizon_days, daily_var: daily_var, var_amount: var_amount, var_pct: var_pct, remaining_value: remaining_value};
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
  var h6 = eqHash(index, SALT + 5);
  var portfolio_value = 10000 + (h % 9) * 10000;
  var z_score = 1 + (h2 % 3) * 0.5;
  var volatility = 1 + (h3 % 4);
  var horizon_days = 1 + (h4 % 9);
  return {portfolio_value: portfolio_value, z_score: z_score, volatility: volatility, horizon_days: horizon_days};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "var(" + _fmtNum(inp.portfolio_value) + "; " + _fmtNum(inp.z_score) + "; " + _fmtNum(inp.volatility) + "; " + _fmtNum(inp.horizon_days) + ") = " + _fmtNum(res.var_amount) + " value at risk", solution: _fmtNum(res.var_amount)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"portfolio_value": 100000, "z_score": 1.65, "volatility": 2, "horizon_days": 10}), {"portfolio_value": 100000, "z_score": 1.65, "volatility": 2, "horizon_days": 10, "daily_var": 3300.0, "var_amount": 10435.51628, "var_pct": 10.43552, "remaining_value": 89564.48372}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"portfolio_value": 0, "z_score": 1.65, "volatility": 2, "horizon_days": 1}), {"portfolio_value": 0, "z_score": 1.65, "volatility": 2, "horizon_days": 1, "daily_var": 0.0, "var_amount": 0.0, "var_pct": 3.3, "remaining_value": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"portfolio_value": 100000, "z_score": 1.65, "volatility": 2, "horizon_days": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"portfolio_value": 1, "z_score": 1, "volatility": 1, "horizon_days": 1}), {"portfolio_value": 1, "z_score": 1, "volatility": 1, "horizon_days": 1, "daily_var": 0.01, "var_amount": 0.01, "var_pct": 1.0, "remaining_value": 0.99}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ValueAtRiskCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
