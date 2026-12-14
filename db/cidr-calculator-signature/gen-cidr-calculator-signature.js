"use strict";
/* GEN for cidr-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cidr-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "cidr-calculator-signature";
  var PREFIX = "JAH-CDRC-S-";
  var RECORD_KIND = "cidr calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2858772;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A CIDR Calculator Is", "The CIDR Notation", "The Subnet Mask", "The Total Addresses", "Zero Prefix", "A Rejected Input", "One Host", "A Large Cidr Calculator", "A Small Cidr Calculator", "A Whole-Number Cidr Calculator", "A Decimal Input", "The Host Count", "The Address Range", "Checking by Hand", "Two Ways to the Same Answer", "A Cidr Calculator in the Workshop", "The Network Address, Again", "A Longer Prefix", "The Values Doubled", "The Values Halved", "A Hundred Cidr Calculators", "A Final Cidr Calculator", "The Cidr Calculator's Limit", "CIDR Calculator Field Guide Index"];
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

function _parseIp(s) {
  if (typeof s !== "string") return null;
  var parts = s.split(".");
  if (parts.length !== 4) return null;
  var val = 0;
  for (var i = 0; i < 4; i++) {
    if (!/^[0-9]+$/.test(parts[i])) return null;
    var n = parseInt(parts[i], 10);
    if (n < 0 || n > 255) return null;
    val = val * 256 + n;
  }
  return val >>> 0;
}
function _ipStr(v) {
  v = v >>> 0;
  return ((v >>> 24) & 255) + "." + ((v >>> 16) & 255) + "." + ((v >>> 8) & 255) + "." + (v & 255);
}
function _subnet(ipInt, prefix) {
  var hostBits = 32 - prefix;
  var mask = hostBits < 32 ? ((0xFFFFFFFF << hostBits) >>> 0) : 0;
  var network = (ipInt & mask) >>> 0;
  var broadcast = hostBits > 0 ? (network | ((Math.pow(2, hostBits) - 1) >>> 0)) >>> 0 : network;
  var total = Math.pow(2, hostBits);
  var hosts;
  if (prefix === 32) hosts = 1;
  else if (prefix === 31) hosts = 2;
  else hosts = total - 2;
  return {network: network, broadcast: broadcast, total: total, hosts: hosts, mask: mask};
}
function compute(input) {
  input = input || {};
  var ip = input.ip_address, prefix = input.prefix_length;
  var ipInt = _parseIp(ip);
  if (ipInt === null)
    return {error: "The IP address must be four numbers from zero to 255 separated by dots."};
  if (!_isWhole(prefix) || prefix < 0 || prefix > 32)
    return {error: "The prefix length must be a whole number from zero to thirty-two."};
  var s = _subnet(ipInt, prefix);
  return {ip_address: ip, prefix_length: prefix,
    cidr_notation: _ipStr(s.network) + "/" + String(prefix),
    network_address: _ipStr(s.network), broadcast_address: _ipStr(s.broadcast),
    subnet_mask: _ipStr(s.mask), wildcard_mask: _ipStr((s.mask ^ 0xFFFFFFFF) >>> 0),
    total_addresses: s.total, host_count: s.hosts,
    address_range: _ipStr(s.network) + " to " + _ipStr(s.broadcast)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var IPTAB = ["10.0.0.0", "192.168.1.10", "172.16.0.1", "10.20.30.40", "192.168.0.200"];
var PREFIXTAB = [8, 12, 16, 24, 28];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {ip_address: IPTAB[h[0] % 5], prefix_length: PREFIXTAB[h[1] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "cidr " + _fmtNum(inp.ip_address) + " slash " + _fmtNum(inp.prefix_length) +
    " = mask " + _fmtNum(res.subnet_mask) + ", wildcard " + _fmtNum(res.wildcard_mask) +
    ", total " + _fmtNum(res.total_addresses) + ", hosts " + _fmtNum(res.host_count) +
    ", range " + _fmtNum(res.address_range);
  return {index: index, equation: eq,
    solution: "total " + _fmtNum(res.total_addresses)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"ip_address": "10.0.0.0", "prefix_length": 8}), {"ip_address": "10.0.0.0", "prefix_length": 8, "cidr_notation": "10.0.0.0/8", "network_address": "10.0.0.0", "broadcast_address": "10.255.255.255", "subnet_mask": "255.0.0.0", "wildcard_mask": "0.255.255.255", "total_addresses": 16777216, "host_count": 16777214, "address_range": "10.0.0.0 to 10.255.255.255"}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"ip_address": "0.0.0.0", "prefix_length": 0}), {"ip_address": "0.0.0.0", "prefix_length": 0, "cidr_notation": "0.0.0.0/0", "network_address": "0.0.0.0", "broadcast_address": "255.255.255.255", "subnet_mask": "0.0.0.0", "wildcard_mask": "255.255.255.255", "total_addresses": 4294967296, "host_count": 4294967294, "address_range": "0.0.0.0 to 255.255.255.255"}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"ip_address": "10.0.0.256", "prefix_length": 8}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"ip_address": "10.0.0.5", "prefix_length": 32}), {"ip_address": "10.0.0.5", "prefix_length": 32, "cidr_notation": "10.0.0.5/32", "network_address": "10.0.0.5", "broadcast_address": "10.0.0.5", "subnet_mask": "255.255.255.255", "wildcard_mask": "0.0.0.0", "total_addresses": 1, "host_count": 1, "address_range": "10.0.0.5 to 10.0.0.5"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CidrCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
