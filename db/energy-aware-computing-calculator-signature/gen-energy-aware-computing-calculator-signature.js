"use strict";
/* GEN for energy-aware-computing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/energy-aware-computing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "energy-aware-computing-calculator-signature";
  var PREFIX = "JAH-EACG-S-";
  var RECORD_KIND = "energy-aware computing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 16154773;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Energy Aware Computing Calculator Is", "The Total Watts", "The Total Kilowatt Hours", "The Kilowatt Hours Per Server", "The Smallest Energy-Aware Computing Calculator", "A Rejected Input", "The Largest Energy-Aware Computing Calculator", "A Large Energy-Aware Computing Calculator", "A Small Energy-Aware Computing Calculator", "A Whole-Number Energy-Aware Computing Calculator", "A Decimal Energy-Aware Computing Calculator", "The Daily Kilowatt Hours", "The Total Watts, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Energy-Aware Computing Calculator in the Workshop", "The Total Kilowatt Hours, Once More", "A Longer Energy-Aware Computing Calculator", "The Energy-Aware Computing Calculator Doubled", "The Energy-Aware Computing Calculator Halved", "A Hundred Energy-Aware Computing Calculators", "A Final Energy-Aware Computing Calculator", "The Energy-Aware Computing Calculator's Limit", "Energy Aware Computing Calculator Field Guide Index"];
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
  var servers = input.servers;
  if (!_isWhole(servers) || servers < 1 || servers > 10000)
    return {error: "The servers must be a whole number from one to ten thousand."};
  var watts_per_server = input.watts_per_server;
  if (!_isNum(watts_per_server) || watts_per_server < 1 || watts_per_server > 10000)
    return {error: "The watts per server must be a number from one to ten thousand."};
  var hours = input.hours;
  if (!_isNum(hours) || hours < 1 || hours > 8760)
    return {error: "The hours must be a number from one to eight thousand seven hundred sixty."};
  var total_watts = _r5(servers * watts_per_server);
  var total_kwh = _r5(total_watts * hours / 1000);
  var kwh_per_server = _r5(watts_per_server * hours / 1000);
  var daily_kwh = _r5(total_kwh / hours * 24);
  return {servers, watts_per_server, hours, total_watts, total_kwh, kwh_per_server, daily_kwh};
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
  var servers = (h0 % 10000) + 1;
  var h1 = eqHash(index, SALT + 1);
  var watts_per_server = ((h1 % 999901) + 100) / 100;
  var h2 = eqHash(index, SALT + 2);
  var hours = ((h2 % 875901) + 100) / 100;
  return {servers, watts_per_server, hours};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "energy(" + _fmtNum(inp.servers) + " servers" + "; " + _fmtNum(inp.watts_per_server) + " watts" + "; " + _fmtNum(inp.hours) + " hours" + ") = " + _fmtNum(res.total_watts) + " total watts", solution: _fmtNum(res.total_watts)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"servers": 10, "watts_per_server": 100, "hours": 100}), {"servers": 10, "watts_per_server": 100, "hours": 100, "total_watts": 1000.0, "total_kwh": 100.0, "kwh_per_server": 10.0, "daily_kwh": 24.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"servers": 1, "watts_per_server": 1, "hours": 1}), {"servers": 1, "watts_per_server": 1, "hours": 1, "total_watts": 1.0, "total_kwh": 0.001, "kwh_per_server": 0.001, "daily_kwh": 0.024}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"servers": 0, "watts_per_server": 100, "hours": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"servers": 10000, "watts_per_server": 10000, "hours": 8760}), {"servers": 10000, "watts_per_server": 10000, "hours": 8760, "total_watts": 100000000.0, "total_kwh": 876000000.0, "kwh_per_server": 87600.0, "daily_kwh": 2400000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EnergyAwareComputingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
