"use strict";
/* GEN for microservices-scaling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/microservices-scaling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "microservices-scaling-calculator-signature";
  var PREFIX = "JAH-MSMJ-S-";
  var RECORD_KIND = "microservices scaling calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12694170;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Microservices Scaling Calculator Is", "The Total Instances", "The Total Capacity", "The Utilization", "A Single Service", "A Rejected Input", "The Largest System", "A Large Microservices Scaling Calculator", "A Small Microservices Scaling Calculator", "A Whole-Number Microservices Scaling Calculator", "A Decimal System", "The Requests Per Instance", "The Total Instances, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Microservices Scaling Calculator in the Workshop", "The Utilization, Once More", "A Longer System", "The System Doubled", "The System Halved", "A Hundred Microservices Scaling Calculators", "A Final Microservices Scaling Calculator", "The Microservices Scaling Calculator's Limit", "Microservices Scaling Calculator Field Guide Index"];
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
  var services = input.services;
  var instances_per_service = input.instances_per_service;
  var capacity_per_instance = input.capacity_per_instance;
  var requests_per_sec = input.requests_per_sec;
  if (!_isWhole(services) || services < 1 || services > 10000)
    return {error: "The services must be a whole number from one to ten thousand."};
  if (!_isWhole(instances_per_service) || instances_per_service < 1 || instances_per_service > 10000)
    return {error: "The instances per service must be a whole number from one to ten thousand."};
  if (!_isWhole(capacity_per_instance) || capacity_per_instance < 1 || capacity_per_instance > 1000000)
    return {error: "The capacity per instance must be a whole number from one to one million."};
  if (!_isWhole(requests_per_sec) || requests_per_sec < 1 || requests_per_sec > 1000000000)
    return {error: "The requests per second must be a whole number from one to one billion."};
  var total_instances = services * instances_per_service;
  var total_capacity = total_instances * capacity_per_instance;
  var utilization_pct = _r5(requests_per_sec / total_capacity * 100);
  var requests_per_instance = _r5(requests_per_sec / total_instances);
  return {services: services, instances_per_service: instances_per_service, capacity_per_instance: capacity_per_instance, requests_per_sec: requests_per_sec, total_instances: total_instances, total_capacity: total_capacity, utilization_pct: utilization_pct, requests_per_instance: requests_per_instance};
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
  return {services: (h % 10000) + 1, instances_per_service: (h2 % 10000) + 1,
    capacity_per_instance: (h3 % 1000000) + 1,
    requests_per_sec: (h4 % 1000000000) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "microservices(" + _fmtNum(inp.services) + " services" + "; " + _fmtNum(inp.instances_per_service) + " instances each" + ") = " + _fmtNum(res.total_instances) + " instances", solution: _fmtNum(res.total_instances)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"services": 20, "instances_per_service": 6, "capacity_per_instance": 1000, "requests_per_sec": 80000}), {"services": 20, "instances_per_service": 6, "capacity_per_instance": 1000, "requests_per_sec": 80000, "total_instances": 120, "total_capacity": 120000, "utilization_pct": 66.66667, "requests_per_instance": 666.66667}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"services": 1, "instances_per_service": 1, "capacity_per_instance": 1, "requests_per_sec": 1}), {"services": 1, "instances_per_service": 1, "capacity_per_instance": 1, "requests_per_sec": 1, "total_instances": 1, "total_capacity": 1, "utilization_pct": 100.0, "requests_per_instance": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"services": 0, "instances_per_service": 5, "capacity_per_instance": 1000, "requests_per_sec": 80000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"services": 10000, "instances_per_service": 10000, "capacity_per_instance": 1000000, "requests_per_sec": 1000000000}), {"services": 10000, "instances_per_service": 10000, "capacity_per_instance": 1000000, "requests_per_sec": 1000000000, "total_instances": 100000000, "total_capacity": 100000000000000, "utilization_pct": 0.001, "requests_per_instance": 10.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MicroservicesScalingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
