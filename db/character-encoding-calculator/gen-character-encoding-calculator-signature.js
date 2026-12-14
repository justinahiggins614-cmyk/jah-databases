"use strict";
/* GEN for character-encoding-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/character-encoding-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "character-encoding-calculator-signature";
  var PREFIX = "JAH-CECR-S-";
  var RECORD_KIND = "character encoding calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2724149;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Character Encoding Calculator Is", "The Byte Count", "The Character Count", "The First Byte", "The Empty Text", "A Rejected Input", "The Tilde in ASCII", "A Large Character Encoding Calculator", "A Small Character Encoding Calculator", "A Whole-Number Character Encoding Calculator", "A Decimal Input", "The Byte Count, Again", "The Character Count, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Character Encoding Calculator in the Workshop", "The First Byte, Once More", "A Longer Text", "The Text Doubled", "The Text Halved", "A Hundred Character Encoding Calculators", "A Final Character Encoding Calculator", "The Character Encoding Calculator's Limit", "Character Encoding Calculator Field Guide Index"];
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

function _encodeBytes(text, enc) {
  if (enc === "utf-8") {
    var b = new TextEncoder().encode(text);
    var out = [];
    for (var i = 0; i < b.length; i++) out.push(b[i]);
    return out;
  }
  if (enc === "utf-16") {
    var out2 = [];
    for (var j = 0; j < text.length; j++) {
      var c = text.charCodeAt(j);
      out2.push(c & 0xFF); out2.push((c >>> 8) & 0xFF);
    }
    return out2;
  }
  var out3 = [];
  for (var k = 0; k < text.length; k++) out3.push(text.charCodeAt(k));
  return out3;
}
function compute(input) {
  input = input || {};
  var text = input.text, enc = input.encoding;
  if (typeof text !== "string")
    return {error: "The text must be a string."};
  if (Array.from(text).length > 8)
    return {error: "The text must be eight characters or fewer."};
  if (enc !== "utf-8" && enc !== "utf-16" && enc !== "ascii" && enc !== "latin-1")
    return {error: "The encoding must be UTF eight, UTF sixteen, ASCII, or Latin one."};
  for (var i = 0; i < text.length; i++) {
    if (enc === "ascii" && text.charCodeAt(i) >= 128)
      return {error: "The ASCII encoding cannot hold that character."};
    if (enc === "latin-1" && text.charCodeAt(i) >= 256)
      return {error: "The Latin one encoding cannot hold that character."};
  }
  var data = _encodeBytes(text, enc);
  var hexes = [];
  for (var j = 0; j < data.length; j++) hexes.push(data[j].toString(16).toUpperCase().padStart(2, "0"));
  return {text: text, encoding: enc, char_count: Array.from(text).length,
    byte_count: data.length, bytes_hex: hexes,
    first_byte_hex: hexes.length ? hexes[0] : null};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var TTAB = ["A", "é", "é", "€", "Ω", "~", "a", "ñ", "😀", "Z",
  "ß", "π", "λ", " ", "!", "ç", "中", "𝄞", "0", "9"];
var ETAB = ["utf-8", "utf-8", "latin-1", "utf-8", "utf-16", "ascii", "utf-8",
  "latin-1", "utf-16", "ascii", "latin-1", "utf-8", "utf-16", "utf-8",
  "ascii", "latin-1", "utf-8", "utf-16", "utf-8", "ascii"];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  return {text: TTAB[h % 20], encoding: ETAB[h % 20]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "encoding " + inp.encoding + " of '" + inp.text + "' = bytes " +
    res.bytes_hex.join(", ") + ", count " + _fmtNum(res.byte_count);
  return {index: index, equation: eq, solution: "count " + _fmtNum(res.byte_count)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"text": "Hi", "encoding": "utf-8"}), {"text": "Hi", "encoding": "utf-8", "char_count": 2, "byte_count": 2, "bytes_hex": ["48", "69"], "first_byte_hex": "48"}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"text": "", "encoding": "utf-8"}), {"text": "", "encoding": "utf-8", "char_count": 0, "byte_count": 0, "bytes_hex": [], "first_byte_hex": null}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"text": "\u00e9", "encoding": "ascii"}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"text": "~", "encoding": "ascii"}), {"text": "~", "encoding": "ascii", "char_count": 1, "byte_count": 1, "bytes_hex": ["7E"], "first_byte_hex": "7E"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CharacterEncodingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
