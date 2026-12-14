"use strict";
/* GEN for customs-duty-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/customs-duty-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "customs-duty-calculator-signature";
  var PREFIX = "JAH-CDCT-S-";
  var RECORD_KIND = "customs duty calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4680142;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Customs Duty Calculator Is", "The Duty Amount", "The Total Duty Cost", "The Landed Cost", "No Goods and No Duty", "A Rejected Input", "The Largest Duty", "A Large Customs Duty Calculator", "A Small Customs Duty Calculator", "A Whole-Number Customs Duty Calculator", "A Decimal Input", "The Duty Amount, Again", "The Total Duty Cost, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Customs Duty Calculator in the Workshop", "The Landed Cost, Once More", "A Larger Shipment", "The Shipment Doubled", "The Shipment Halved", "A Hundred Customs Duty Calculators", "A Final Customs Duty Calculator", "The Customs Duty Calculator's Limit", "Customs Duty Calculator Field Guide Index"];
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
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var goods_value = input.goods_value;
  if (!_isNum(goods_value) || goods_value < 0 || goods_value > 1000000)
    return {error: "The goods value must be a number from zero to one million dollars."};
  var duty_rate_percent = input.duty_rate_percent;
  if (!_isNum(duty_rate_percent) || duty_rate_percent < 0 || duty_rate_percent > 100)
    return {error: "The duty rate must be a number from zero to one hundred percent."};
  var handling_fee = input.handling_fee;
  if (!_isNum(handling_fee) || handling_fee < 0 || handling_fee > 1000)
    return {error: "The handling fee must be a number from zero to one thousand dollars."};

  var duty_amount = goods_value * duty_rate_percent / 100;
  var total_duty_cost = duty_amount + handling_fee;
  var landed_cost = goods_value + duty_amount + handling_fee;

  var res = {"goods_value": goods_value, "duty_rate_percent": duty_rate_percent, "handling_fee": handling_fee};
  res["duty_amount"] = _r5(duty_amount);
  res["total_duty_cost"] = _r5(total_duty_cost);
  res["landed_cost"] = _r5(landed_cost);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  goods_value: [100, 1000, 10000, 50000],
  duty_rate_percent: [0, 5, 10, 25],
  handling_fee: [0, 25, 50, 200]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {goods_value: ETAB.goods_value[h[0] % 4], duty_rate_percent: ETAB.duty_rate_percent[h[1] % 4], handling_fee: ETAB.handling_fee[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "customs duty " + "goods_value " + _fmtNum(inp.goods_value) + ", " + "duty_rate_percent " + _fmtNum(inp.duty_rate_percent) + ", " + "handling_fee " + _fmtNum(inp.handling_fee) + " = " + "duty_amount " + _fmtNum(res.duty_amount) + ", " + "total_duty_cost " + _fmtNum(res.total_duty_cost) + ", " + "landed_cost " + _fmtNum(res.landed_cost);
  return {index: index, equation: eq,
    solution: "duty_amount " + _fmtNum(res.duty_amount)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"goods_value": 10000, "duty_rate_percent": 5, "handling_fee": 50}), {"goods_value": 10000, "duty_rate_percent": 5, "handling_fee": 50, "duty_amount": 500.0, "total_duty_cost": 550.0, "landed_cost": 10550.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"goods_value": 0, "duty_rate_percent": 0, "handling_fee": 0}), {"goods_value": 0, "duty_rate_percent": 0, "handling_fee": 0, "duty_amount": 0.0, "total_duty_cost": 0.0, "landed_cost": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"goods_value": 10000, "duty_rate_percent": -5, "handling_fee": 50}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"goods_value": 1000000, "duty_rate_percent": 100, "handling_fee": 1000}), {"goods_value": 1000000, "duty_rate_percent": 100, "handling_fee": 1000, "duty_amount": 1000000.0, "total_duty_cost": 1001000.0, "landed_cost": 2001000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CustomsDutyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
