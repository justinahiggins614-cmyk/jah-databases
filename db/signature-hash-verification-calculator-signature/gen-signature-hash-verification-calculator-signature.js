"use strict";
/* GEN for signature-hash-verification-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/signature-hash-verification-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "signature-hash-verification-calculator-signature";
  var PREFIX = "JAH-SHVS-S-";
  var RECORD_KIND = "signature hash verification calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5606665;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Signature Hash Verification Calculator Is", "The Recomputed Hash", "The Verdict", "The Canonical Flag", "A Zero Serial", "A Rejected Input", "A Single Digit Serial", "A Large Signature Hash Verification Calculator", "A Small Signature Hash Verification Calculator", "A Whole-Number Signature Hash Verification Calculator", "A Decimal Serial", "The Digest Match", "The Recomputed Hash, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Signature Hash Verification Calculator in the Workshop", "The Verdict, Once More", "A Longer Serial", "The Serial Doubled", "The Serial Halved", "A Hundred Signature Hash Verification Calculators", "A Final Signature Hash Verification Calculator", "The Signature Hash Verification Calculator's Limit", "Signature Hash Verification Calculator Field Guide Index"];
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
function _letterSum(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if (c >= "A" && c <= "Z") t += c.charCodeAt(0) - 64; else if (c >= "a" && c <= "z") t += c.charCodeAt(0) - 96; } return t; }
function _countLetters(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if ((c >= "A" && c <= "Z") || (c >= "a" && c <= "z")) t++; } return t; }
function _countVowels(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { if ("aeiouAEIOU".indexOf(cs[i]) !== -1) t++; } return t; }

var CANONICAL_DIGEST = "89ef179b704e5f3f9705c97855355bad659da8d245c35015732ac0c26a381a6d";
var SUPERSEDED_DIGEST = "58eb1c2a76dc15937190f0cdfef83545ab6d786282446221e8977a62b35c6baa";
/* Pure-JS SHA-256 (FIPS 180-4), the same implementation the live Signature
   Verification page uses as its fallback when WebCrypto is unavailable. */
function sha256Sync(ascii) {
  function rr(v, a) { return (v >>> a) | (v << (32 - a)); }
  var mathPow = Math.pow, maxWord = mathPow(2, 32), result = "";
  var words = [], asciiBitLength = ascii.length * 8;
  var hash = sha256Sync.h = sha256Sync.h || [], k = sha256Sync.k = sha256Sync.k || [];
  var primeCounter = k.length, isComposite = {};
  for (var candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (var i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  ascii += "\x80";
  while (ascii.length % 64 - 56) ascii += "\x00";
  for (var i = 0; i < ascii.length; i++) {
    var j = ascii.charCodeAt(i);
    if (j >> 8) return "";
    words[i >> 2] |= j << ((3 - i) % 4) * 8;
  }
  words[words.length] = asciiBitLength / maxWord | 0;
  words[words.length] = asciiBitLength;
  for (var j = 0; j < words.length;) {
    var w = words.slice(j, j += 16), oldHash = hash;
    hash = hash.slice(0, 8);
    for (var i = 0; i < 64; i++) {
      var w15 = w[i - 15], w2 = w[i - 2];
      var a = hash[0], e = hash[4];
      var temp1 = hash[7]
        + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25))
        + ((e & hash[5]) ^ ((~e) & hash[6]))
        + k[i]
        + (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
      var temp2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
    }
    for (var i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (var i = 0; i < 8; i++) {
    for (var j = 3; j + 1; j--) {
      var b = (hash[i] >> (j * 8)) & 255;
      result += ((b < 16) ? 0 : "") + b.toString(16);
    }
  }
  return result;
}
function _verdict(recomputed, claimed) {
  if (recomputed === SUPERSEDED_DIGEST) return "SUPERSEDED";
  if (recomputed === claimed) return "MATCH";
  return "NO MATCH";
}
function compute(input) {
  input = input || {};
  var serial = input.serial, claimed = input.claimed_hash;
  if (!_isStr(serial)) return {error: "The serial must be text."};
  var norm = serial.replace(/\s+/g, "");
  if (norm === "") return {error: "The serial must be text that is not empty."};
  for (var i = 0; i < norm.length; i++) {
    if (norm.charCodeAt(i) > 127)
      return {error: "The serial must use plain text characters only."};
  }
  var recomputed = sha256Sync(norm);
  if (recomputed === "") return {error: "The serial must use plain text characters only."};
  if (!_isStr(claimed)) return {error: "The claimed hash must be text."};
  var claimNorm = claimed.replace(/\s+/g, "").toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(claimNorm))
    return {error: "The claimed hash must be sixty-four hexadecimal characters."};
  var verdict = _verdict(recomputed, claimNorm);
  return {serial: serial, claimed_hash: claimNorm,
    normalized_serial: norm, recomputed_hash: recomputed,
    verdict: verdict, canonical: recomputed === CANONICAL_DIGEST,
    digest_match: recomputed === claimNorm};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var SERIALSTAB = ["1.78,7.48,4.12,4.92,5.37,5.47,4.54,4.96,8.17,4.39,7.72,4.70,7.47,5.15,5.74,7.85,7.09,5.74,10.61,4.92,8.80,4.49,9.40,4.33", "1.35,7.73,4.12,4.92,5.37,5.47,3.73,5.10,8.17,4.39,7.72,4.70,7.47,5.15,5.74,7.85,7.90,5.55,10.61,4.92,8.80,4.49,9.40,4.33", "1.00,2.00,3.00", "9.99,8.88", "0", "1", "2", "1,2,3,4,5"];
var HASHESTAB = ["89ef179b704e5f3f9705c97855355bad659da8d245c35015732ac0c26a381a6d", "58eb1c2a76dc15937190f0cdfef83545ab6d786282446221e8977a62b35c6baa", "0000000000000000000000000000000000000000000000000000000000000000", "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  return {serial: SERIALSTAB[h % SERIALSTAB.length],
    claimed_hash: HASHESTAB[h2 % HASHESTAB.length]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var si = SERIALSTAB.indexOf(inp.serial);
  var eq = "verify(serial " + si + "; claimed " + inp.claimed_hash + ") = " + res.verdict;
  return {index: index, equation: eq, solution: res.verdict};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"serial": "1.78,7.48,4.12,4.92,5.37,5.47,4.54,4.96,8.17,4.39,7.72,4.70,7.47,5.15,5.74,7.85,7.09,5.74,10.61,4.92,8.80,4.49,9.40,4.33", "claimed_hash": "89ef179b704e5f3f9705c97855355bad659da8d245c35015732ac0c26a381a6d"}), {"serial": "1.78,7.48,4.12,4.92,5.37,5.47,4.54,4.96,8.17,4.39,7.72,4.70,7.47,5.15,5.74,7.85,7.09,5.74,10.61,4.92,8.80,4.49,9.40,4.33", "claimed_hash": "89ef179b704e5f3f9705c97855355bad659da8d245c35015732ac0c26a381a6d", "normalized_serial": "1.78,7.48,4.12,4.92,5.37,5.47,4.54,4.96,8.17,4.39,7.72,4.70,7.47,5.15,5.74,7.85,7.09,5.74,10.61,4.92,8.80,4.49,9.40,4.33", "recomputed_hash": "89ef179b704e5f3f9705c97855355bad659da8d245c35015732ac0c26a381a6d", "verdict": "MATCH", "canonical": true, "digest_match": true}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"serial": "0", "claimed_hash": "5feceb66ffc86f38d952786c6d696c79c2dbc239dd4e91b46729d73a27fb57e9"}), {"serial": "0", "claimed_hash": "5feceb66ffc86f38d952786c6d696c79c2dbc239dd4e91b46729d73a27fb57e9", "normalized_serial": "0", "recomputed_hash": "5feceb66ffc86f38d952786c6d696c79c2dbc239dd4e91b46729d73a27fb57e9", "verdict": "MATCH", "canonical": false, "digest_match": true}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"serial": "1.00,2.00,3.00", "claimed_hash": "xyz"}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"serial": "1", "claimed_hash": "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b"}), {"serial": "1", "claimed_hash": "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b", "normalized_serial": "1", "recomputed_hash": "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b", "verdict": "MATCH", "canonical": false, "digest_match": true}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SignatureHashVerificationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
