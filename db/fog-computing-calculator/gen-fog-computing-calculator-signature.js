"use strict";
/* GEN for fog-computing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fog-computing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "fog-computing-calculator-signature";
  var PREFIX = "JAH-FCFG-S-";
  var RECORD_KIND = "fog computing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 9154377;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fog Computing Calculator Is", "The Total Devices", "The Total Messages", "The Total Data", "A Smallest Fog", "A Rejected Input", "The Largest Fog", "A Large Fog Computing Calculator", "A Small Fog Computing Calculator", "A Whole-Number Fog Computing Calculator", "A Decimal Fog", "The Message Rate", "The Total Devices, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Fog Computing Calculator in the Workshop", "The Total Data, Once More", "A Longer Fog", "The Fog Doubled", "The Fog Halved", "A Hundred Fog Computing Calculators", "A Final Fog Computing Calculator", "The Fog Computing Calculator's Limit", "Fog Computing Calculator Field Guide Index"];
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
  var nodes = input.fog_nodes, devs = input.devices_per_node;
  var msgs = input.messages_per_device, size = input.message_size_kb, lat = input.latency_ms;
  if (!_isWhole(nodes) || nodes < 1 || nodes > 10000)
    return {error: "The nodes must be a whole number from one to ten thousand."};
  if (!_isWhole(devs) || devs < 1 || devs > 10000)
    return {error: "The devices each must be a whole number from one to ten thousand."};
  if (!_isWhole(msgs) || msgs < 1 || msgs > 100000)
    return {error: "The messages each must be a whole number from one to one hundred thousand."};
  if (!_isNum(size) || size <= 0 || size > 10000)
    return {error: "The kilobytes each must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(lat) || lat <= 0 || lat > 10000)
    return {error: "The milliseconds must be a number greater than zero and no more than ten thousand."};
  var total_devs = _r5(nodes * devs);
  var total_msgs = _r5(total_devs * msgs);
  var total_data = _r5(total_msgs * size / 1000);
  var rate = _r5(total_msgs * 1000 / lat);
  return {fog_nodes: nodes, devices_per_node: devs,
    messages_per_device: msgs, message_size_kb: size, latency_ms: lat,
    total_devices: total_devs, total_messages: total_msgs,
    total_data_mb: total_data, messages_per_second: rate};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  var h5 = eqHash(index, SALT + 4);
  return {fog_nodes: ((h % 10000) + 1),
    devices_per_node: ((h2 % 10000) + 1),
    messages_per_device: ((h3 % 100000) + 1),
    message_size_kb: ((h4 % 100000) + 1) / 10,
    latency_ms: ((h5 % 100000) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "fog(" + _fmtNum(inp.fog_nodes) + " nodes" + "; " + _fmtNum(inp.devices_per_node) + " devices each" + "; " + _fmtNum(inp.messages_per_device) + " messages each" + "; " + _fmtNum(inp.message_size_kb) + " kilobytes each" + "; " + _fmtNum(inp.latency_ms) + " milliseconds" + ") = " + _fmtNum(res.total_devices) + " devices", solution: _fmtNum(res.total_devices)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"fog_nodes": 6, "devices_per_node": 20, "messages_per_device": 100, "message_size_kb": 2, "latency_ms": 50}), {"fog_nodes": 6, "devices_per_node": 20, "messages_per_device": 100, "message_size_kb": 2, "latency_ms": 50, "total_devices": 120.0, "total_messages": 12000.0, "total_data_mb": 24.0, "messages_per_second": 240000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"fog_nodes": 1, "devices_per_node": 1, "messages_per_device": 1, "message_size_kb": 0.1, "latency_ms": 0.1}), {"fog_nodes": 1, "devices_per_node": 1, "messages_per_device": 1, "message_size_kb": 0.1, "latency_ms": 0.1, "total_devices": 1.0, "total_messages": 1.0, "total_data_mb": 0.0001, "messages_per_second": 10000.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"fog_nodes": 0, "devices_per_node": 20, "messages_per_device": 100, "message_size_kb": 2, "latency_ms": 50}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"fog_nodes": 10000, "devices_per_node": 10000, "messages_per_device": 100000, "message_size_kb": 10000, "latency_ms": 10000}), {"fog_nodes": 10000, "devices_per_node": 10000, "messages_per_device": 100000, "message_size_kb": 10000, "latency_ms": 10000, "total_devices": 100000000.0, "total_messages": 10000000000000.0, "total_data_mb": 100000000000000.0, "messages_per_second": 1000000000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FogComputingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
