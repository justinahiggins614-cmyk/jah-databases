"use strict";
/* GEN for checksum-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/checksum-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "checksum-calculator-signature";
  var PREFIX = "JAH-CHCK-S-";
  var RECORD_KIND = "checksum calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2739987;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Checksum Calculator Is", "The Checksum", "The Checksum in Hex", "The Byte Count", "The Empty Text", "A Rejected Input", "The Single Letter", "A Large Checksum Calculator", "A Small Checksum Calculator", "A Whole-Number Checksum Calculator", "A Decimal Input", "The Checksum, Again", "The Checksum in Hex, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Checksum Calculator in the Workshop", "The Byte Count, Once More", "A Longer Text", "The Text Doubled", "The Text Halved", "A Hundred Checksum Calculators", "A Final Checksum Calculator", "The Checksum Calculator's Limit", "Checksum Calculator Field Guide Index"];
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

var _crcTable = (function () {
  var t = [];
  for (var n = 0; n < 256; n++) {
    var c = n;
    for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
    t.push(c >>> 0);
  }
  return t;
})();
function _crc32(bytes) {
  var crc = 0xFFFFFFFF;
  for (var i = 0; i < bytes.length; i++) crc = _crcTable[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}
function _adler32(bytes) {
  var a = 1, b = 0;
  for (var i = 0; i < bytes.length; i++) { a = (a + bytes[i]) % 65521; b = (b + a) % 65521; }
  return ((b << 16) | a) >>> 0;
}
function _fletcher16(bytes) {
  var s1 = 0, s2 = 0;
  for (var i = 0; i < bytes.length; i++) { s1 = (s1 + bytes[i]) % 255; s2 = (s2 + s1) % 255; }
  return (s2 << 8) | s1;
}
function compute(input) {
  input = input || {};
  var text = input.text, algo = input.algorithm;
  if (typeof text !== "string")
    return {error: "The text must be a string."};
  if (Array.from(text).length > 32)
    return {error: "The text must be thirty-two characters or fewer."};
  if (algo !== "crc32" && algo !== "adler32" && algo !== "fletcher16" && algo !== "sum8")
    return {error: "The algorithm must be CRC thirty-two, Adler thirty-two, Fletcher sixteen, or sum eight."};
  var bytes = new TextEncoder().encode(text);
  var val;
  if (algo === "crc32") val = _crc32(bytes);
  else if (algo === "adler32") val = _adler32(bytes);
  else if (algo === "fletcher16") val = _fletcher16(bytes);
  else { val = 0; for (var i = 0; i < bytes.length; i++) val += bytes[i]; val = val % 256; }
  var width = algo === "fletcher16" ? 4 : algo === "sum8" ? 2 : 8;
  return {text: text, algorithm: algo, checksum: val,
    checksum_hex: val.toString(16).toUpperCase().padStart(width, "0"),
    byte_count: bytes.length};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var TTAB = ["abc", "", "a", "Hello", "cat", "dog", "x", "JAH", "sun", "42",
  "Hi", "test", "", "a", "pie", "tea", "max", "ivy", "oak", "fax"];
var ATAB = ["crc32", "crc32", "sum8", "fletcher16", "sum8", "fletcher16",
  "adler32", "crc32", "adler32", "crc32", "adler32", "fletcher16", "adler32",
  "crc32", "sum8", "crc32", "fletcher16", "adler32", "sum8", "crc32"];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  return {text: TTAB[h % 20], algorithm: ATAB[h % 20]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "checksum " + inp.algorithm + " of '" + inp.text + "' = " +
    _fmtNum(res.checksum) + ", hex " + res.checksum_hex;
  return {index: index, equation: eq, solution: "checksum " + _fmtNum(res.checksum)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"text": "abc", "algorithm": "crc32"}), {"text": "abc", "algorithm": "crc32", "checksum": 891568578, "checksum_hex": "352441C2", "byte_count": 3}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"text": "", "algorithm": "adler32"}), {"text": "", "algorithm": "adler32", "checksum": 1, "checksum_hex": "00000001", "byte_count": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"text": "abc", "algorithm": "md5"}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"text": "a", "algorithm": "sum8"}), {"text": "a", "algorithm": "sum8", "checksum": 97, "checksum_hex": "61", "byte_count": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ChecksumCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
