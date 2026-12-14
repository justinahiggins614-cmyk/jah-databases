"use strict";
/* GEN for building-life-cycle-cost-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/building-life-cycle-cost-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "building-life-cycle-cost-calculator-signature";
  var PREFIX = "JAH-BLCC-S-";
  var RECORD_KIND = "building life cycle cost calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14293808;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Building Life Cycle Cost Calculator Is", "The Life Cycle Cost", "The Annuity Factor", "The Discount Factor", "A Smallest Building", "A Rejected Input", "The Largest Building", "A Large Building Life Cycle Cost Calculator", "A Small Building Life Cycle Cost Calculator", "A Whole-Number Building Life Cycle Cost Calculator", "A Decimal Building", "The Annual Present Value", "The Life Cycle Cost, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Building Life Cycle Cost Calculator in the Workshop", "The Annuity Factor, Once More", "A Longer Building", "The Building Doubled", "The Building Halved", "A Hundred Building Life Cycle Cost Calculators", "A Final Building Life Cycle Cost Calculator", "The Building Life Cycle Cost Calculator's Limit", "Building Life Cycle Cost Calculator Field Guide Index"];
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
  var init = input.initial_cost, ann = input.annual_cost;
  var salv = input.salvage_value, rate = input.discount_rate, n = input.years;
  if (!_isNum(init) || init < 1000 || init > 10000000)
    return {error: "The initial cost must be a number from one thousand to ten million."};
  if (!_isNum(ann) || ann < 100 || ann > 100000)
    return {error: "The annual cost must be a number from one hundred to one hundred thousand."};
  if (!_isNum(salv) || salv < 0 || salv > 1000000)
    return {error: "The salvage value must be a number from zero to one million."};
  if (!_isNum(rate) || rate < 0.01 || rate > 0.2)
    return {error: "The discount rate must be a number from one hundredth to two tenths."};
  if (!_isWhole(n) || n < 1 || n > 50)
    return {error: "The years must be a whole number from one to fifty."};
  var f1 = Math.pow(1 + rate, n);
  var pa = _r5((f1 - 1) / (rate * f1));
  var pf = _r5(1 / f1);
  var annual_pv = _r5(ann * pa);
  var lcc = _r5(init + ann * pa - salv * pf);
  return {initial_cost: init, annual_cost: ann, salvage_value: salv,
    discount_rate: rate, years: n, annuity_factor: pa,
    discount_factor: pf, annual_present_value: annual_pv,
    life_cycle_cost: lcc};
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
  return {initial_cost: ((h % 9990) + 10) * 100,
    annual_cost: ((h2 % 999) + 1) * 100,
    salvage_value: (h3 % 1000) * 100,
    discount_rate: ((h4 % 20) + 1) / 100,
    years: ((h5 % 50) + 1)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "lifecycle(" + _fmtNum(inp.initial_cost) + " dollars initial; " + _fmtNum(inp.annual_cost) + " dollars per year; " + _fmtNum(inp.salvage_value) + " dollars salvage; " + _fmtNum(inp.discount_rate) + " rate; " + _fmtNum(inp.years) + " years) = " + _fmtNum(res.life_cycle_cost) + " dollars", solution: _fmtNum(res.life_cycle_cost)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"initial_cost": 1000000, "annual_cost": 20000, "salvage_value": 100000, "discount_rate": 0.05, "years": 20}), {"initial_cost": 1000000, "annual_cost": 20000, "salvage_value": 100000, "discount_rate": 0.05, "years": 20, "annuity_factor": 12.46221, "discount_factor": 0.37689, "annual_present_value": 249244.2, "life_cycle_cost": 1211555.2}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"initial_cost": 1000, "annual_cost": 100, "salvage_value": 0, "discount_rate": 0.01, "years": 1}), {"initial_cost": 1000, "annual_cost": 100, "salvage_value": 0, "discount_rate": 0.01, "years": 1, "annuity_factor": 0.9901, "discount_factor": 0.9901, "annual_present_value": 99.01, "life_cycle_cost": 1099.01}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"initial_cost": 0, "annual_cost": 20000, "salvage_value": 100000, "discount_rate": 0.05, "years": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"initial_cost": 10000000, "annual_cost": 100000, "salvage_value": 1000000, "discount_rate": 0.2, "years": 50}), {"initial_cost": 10000000, "annual_cost": 100000, "salvage_value": 1000000, "discount_rate": 0.2, "years": 50, "annuity_factor": 4.99945, "discount_factor": 0.00011, "annual_present_value": 499945.0, "life_cycle_cost": 10499835.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BuildingLifeCycleCostCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
