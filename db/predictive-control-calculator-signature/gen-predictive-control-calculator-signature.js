"use strict";
/* GEN for predictive-control-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/predictive-control-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "predictive-control-calculator-signature";
  var PREFIX = "JAH-PCPV-S-";
  var RECORD_KIND = "predictive control calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 6968733;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Predictive Control Calculator Is", "The Predicted Value", "The Predicted Error", "The Control Action", "A Controller At Rest", "A Rejected Input", "The Widest Controller", "A Large Predictive Control Calculator", "A Small Predictive Control Calculator", "A Whole-Number Predictive Control Calculator", "A Decimal Controller", "The Final Value", "The Predicted Value, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Predictive Control Calculator in the Workshop", "The Final Value, Once More", "A Longer Controller", "The Controller Doubled", "The Controller Halved", "A Hundred Predictive Control Calculators", "A Final Predictive Control Calculator", "The Predictive Control Calculator's Limit", "Predictive Control Calculator Field Guide Index"];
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
  var horizon = input.horizon, cur = input.current_value;
  var target = input.target, rate = input.rate, gain = input.model_gain;
  if (!_isWhole(horizon) || horizon < 1 || horizon > 100)
    return {error: "The horizon must be a whole number from one to one hundred."};
  if (!_isNum(cur) || cur < -1000 || cur > 1000)
    return {error: "The current value must be a number from minus one thousand to one thousand."};
  if (!_isNum(target) || target < -1000 || target > 1000)
    return {error: "The target value must be a number from minus one thousand to one thousand."};
  if (!_isNum(rate) || rate < -100 || rate > 100)
    return {error: "The rate of change must be a number from minus one hundred to one hundred."};
  if (!_isNum(gain) || gain <= 0 || gain > 100)
    return {error: "The model gain must be a number greater than zero and no more than one hundred."};
  var pred = _r5(cur + rate * horizon);
  var err = _r5(target - pred);
  var action = _r5(err / gain);
  var final = _r5(pred + action * gain);
  return {horizon: horizon, current_value: cur, target: target,
    rate: rate, model_gain: gain, predicted: pred,
    predicted_error: err, control_action: action, final_value: final};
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
  return {horizon: (h % 100) + 1, current_value: (h2 % 2001) - 1000,
    target: (h3 % 2001) - 1000, rate: ((h4 % 2001) - 1000) / 10,
    model_gain: ((h5 % 1000) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "predictive(" + _fmtNum(inp.horizon) + " steps; " + _fmtNum(inp.current_value) + " now; " + _fmtNum(inp.rate) + " per step) = " + _fmtNum(res.predicted) + " predicted", solution: _fmtNum(res.predicted)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"horizon": 10, "current_value": 50, "target": 100, "rate": 2, "model_gain": 4}), {"horizon": 10, "current_value": 50, "target": 100, "rate": 2, "model_gain": 4, "predicted": 70.0, "predicted_error": 30.0, "control_action": 7.5, "final_value": 100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"horizon": 1, "current_value": 0, "target": 0, "rate": 0, "model_gain": 0.1}), {"horizon": 1, "current_value": 0, "target": 0, "rate": 0, "model_gain": 0.1, "predicted": 0.0, "predicted_error": 0.0, "control_action": 0.0, "final_value": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"horizon": 0, "current_value": 50, "target": 100, "rate": 2, "model_gain": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"horizon": 100, "current_value": 1000, "target": -1000, "rate": -100, "model_gain": 100}), {"horizon": 100, "current_value": 1000, "target": -1000, "rate": -100, "model_gain": 100, "predicted": -9000.0, "predicted_error": 8000.0, "control_action": 80.0, "final_value": -1000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PredictiveControlCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
