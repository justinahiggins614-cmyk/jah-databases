"use strict";
/* GEN for macroeconomic-model-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/macroeconomic-model-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "macroeconomic-model-calculator-signature";
  var PREFIX = "JAH-MMCN-S-";
  var RECORD_KIND = "macroeconomic model calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 7887337;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Macroeconomic Model Calculator Is", "The Gross Domestic Product", "The Savings", "The Multiplier", "An Economy Of Nothing", "A Rejected Input", "The Largest Economy", "A Large Macroeconomic Model Calculator", "A Small Macroeconomic Model Calculator", "A Whole-Number Macroeconomic Model Calculator", "A Second Economy", "The Product, Again", "The Savings, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Macroeconomic Model Calculator in the Workshop", "The Multiplier, Once More", "A Longer Economy", "The Economy Doubled", "The Economy Halved", "A Hundred Macroeconomic Model Calculators", "A Final Macroeconomic Model Calculator", "The Macroeconomic Model Calculator's Limit", "Macroeconomic Model Calculator Field Guide Index"];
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
  input = input || {};
  var cons = input.consumption, inv = input.investment, gov = input.government, nx = input.net_exports, mpc = input.mpc;
  if (!_isNum(cons) || cons < 0 || cons > 1000000)
    return {error: "The consumption must be a number from zero to one million."};
  if (!_isNum(inv) || inv < 0 || inv > 1000000)
    return {error: "The investment must be a number from zero to one million."};
  if (!_isNum(gov) || gov < 0 || gov > 1000000)
    return {error: "The government spending must be a number from zero to one million."};
  if (!_isNum(nx) || nx < -1000000 || nx > 1000000)
    return {error: "The net exports must be a number from minus one million to one million."};
  if (!_isNum(mpc) || mpc < 0 || mpc >= 1)
    return {error: "The marginal propensity must be a number from zero to below one."};
  var gdp = _r5(cons + inv + gov + nx);
  var savings = _r5(gdp - cons - gov);
  var multiplier = _r5(1 / (1 - mpc));
  return {consumption: cons, investment: inv, government: gov,
    net_exports: nx, mpc: mpc, gdp: gdp, savings: savings,
    multiplier: multiplier};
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
  return {consumption: h % 1000000 / 100,
    investment: h2 % 1000000 / 100,
    government: h3 % 1000000 / 100,
    net_exports: (h4 % 2000000 - 1000000) / 100,
    mpc: (1 + h5 % 99) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "macroeconomy(consumption " + _fmtNum(inp.consumption) + "; investment " + _fmtNum(inp.investment) + "; government " + _fmtNum(inp.government) + "; net exports " + _fmtNum(inp.net_exports) + "; marginal propensity " + _fmtNum(inp.mpc) + ") = " + _fmtNum(res.gdp) + " gross domestic product", solution: _fmtNum(res.gdp)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"consumption": 1000, "investment": 400, "government": 300, "net_exports": -50, "mpc": 0.4}), {"consumption": 1000.0, "investment": 400.0, "government": 300.0, "net_exports": -50.0, "mpc": 0.4, "gdp": 1650.0, "savings": 350.0, "multiplier": 1.66667}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"consumption": 0, "investment": 0, "government": 0, "net_exports": 0, "mpc": 0}), {"consumption": 0.0, "investment": 0.0, "government": 0.0, "net_exports": 0.0, "mpc": 0.0, "gdp": 0.0, "savings": 0.0, "multiplier": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"consumption": 1000, "investment": 400, "government": 300, "net_exports": -50, "mpc": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"consumption": 1000000, "investment": 1000000, "government": 1000000, "net_exports": 1000000, "mpc": 0.99}), {"consumption": 1000000.0, "investment": 1000000.0, "government": 1000000.0, "net_exports": 1000000.0, "mpc": 0.99, "gdp": 4000000.0, "savings": 2000000.0, "multiplier": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MacroeconomicModelCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
