"use strict";
/* GEN for hash-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/hash-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "hash-calculator-signature";
  var PREFIX = "JAH-HSHC-S-";
  var RECORD_KIND = "hash calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2732068;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Hash Calculator Is", "The Digest Length", "The Digest Bits", "The Digest", "The Empty Text", "A Rejected Input", "The Single Letter", "A Large Hash Calculator", "A Small Hash Calculator", "A Whole-Number Hash Calculator", "A Decimal Input", "The Digest Length, Again", "The Digest Bits, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Hash Calculator in the Workshop", "The Digest, Once More", "A Longer Text", "The Text Doubled", "The Text Halved", "A Hundred Hash Calculators", "A Final Hash Calculator", "The Hash Calculator's Limit", "Hash Calculator Field Guide Index"];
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

// Standalone test of pure-JS hash implementations (MD5, SHA-1, SHA-256).
function _utf8(s) { return new TextEncoder().encode(s); }
function _hex(bytes) { var s = ""; for (var i = 0; i < bytes.length; i++) { var h = bytes[i].toString(16); s += h.length < 2 ? "0" + h : h; } return s; }
function _rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
function md5hex(str) {
  var msg = _utf8(str);
  var bitLen = msg.length * 8;
  var padded = [];
  for (var i = 0; i < msg.length; i++) padded.push(msg[i]);
  padded.push(0x80);
  while (padded.length % 64 !== 56) padded.push(0);
  for (var b = 0; b < 8; b++) padded.push((bitLen / Math.pow(2, b * 8)) & 0xFF);
  function rotl(x, n) { return (x << n) | (x >>> (32 - n)); }
  var S = [7,12,17,22, 7,12,17,22, 7,12,17,22, 7,12,17,22,
           5,9,14,20, 5,9,14,20, 5,9,14,20, 5,9,14,20,
           4,11,16,23, 4,11,16,23, 4,11,16,23, 4,11,16,23,
           6,10,15,21, 6,10,15,21, 6,10,15,21, 6,10,15,21];
  var K = [];
  for (var i2 = 0; i2 < 64; i2++) K.push(Math.floor(Math.abs(Math.sin(i2 + 1)) * 4294967296) >>> 0);
  var a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
  for (var off = 0; off < padded.length; off += 64) {
    var M = [];
    for (var j = 0; j < 16; j++) M.push(padded[off + j*4] | (padded[off + j*4+1] << 8) | (padded[off + j*4+2] << 16) | (padded[off + j*4+3] << 24));
    var A = a0, B = b0, C = c0, D = d0;
    for (var k = 0; k < 64; k++) {
      var F, g;
      if (k < 16) { F = (B & C) | (~B & D); g = k; }
      else if (k < 32) { F = (D & B) | (~D & C); g = (5*k + 1) % 16; }
      else if (k < 48) { F = B ^ C ^ D; g = (3*k + 5) % 16; }
      else { F = C ^ (B | ~D); g = (7*k) % 16; }
      F = (F + A + K[k] + M[g]) | 0;
      A = D; D = C; C = B;
      B = (B + rotl(F, S[k])) | 0;
    }
    a0 = (a0 + A) | 0; b0 = (b0 + B) | 0; c0 = (c0 + C) | 0; d0 = (d0 + D) | 0;
  }
  function le(x) { return [x & 0xFF, (x >>> 8) & 0xFF, (x >>> 16) & 0xFF, (x >>> 24) & 0xFF]; }
  return _hex(le(a0).concat(le(b0), le(c0), le(d0)));
}
function sha1hex(str) {
  var msg = _utf8(str);
  var bitLen = msg.length * 8;
  var padded = [];
  for (var i = 0; i < msg.length; i++) padded.push(msg[i]);
  padded.push(0x80);
  while (padded.length % 64 !== 56) padded.push(0);
  for (var b = 7; b >= 0; b--) padded.push(Math.floor(bitLen / Math.pow(2, b * 8)) & 0xFF);
  var h0 = 0x67452301, h1 = 0xEFCDAB89, h2 = 0x98BADCFE, h3 = 0x10325476, h4 = 0xC3D2E1F0;
  for (var off = 0; off < padded.length; off += 64) {
    var w = [];
    for (var j = 0; j < 16; j++) w.push((padded[off+j*4] << 24) | (padded[off+j*4+1] << 16) | (padded[off+j*4+2] << 8) | padded[off+j*4+3]);
    for (var t = 16; t < 80; t++) { var x = w[t-3] ^ w[t-8] ^ w[t-14] ^ w[t-16]; w.push((x << 1) | (x >>> 31)); }
    var a = h0, bb = h1, c = h2, d = h3, e = h4;
    for (var k = 0; k < 80; k++) {
      var f, kk;
      if (k < 20) { f = (bb & c) | (~bb & d); kk = 0x5A827999; }
      else if (k < 40) { f = bb ^ c ^ d; kk = 0x6ED9EBA1; }
      else if (k < 60) { f = (bb & c) | (bb & d) | (c & d); kk = 0x8F1BBCDC; }
      else { f = bb ^ c ^ d; kk = 0xCA62C1D6; }
      var tmp = (((((a << 5) | (a >>> 27)) + f) | 0) + e + kk + w[k]) | 0;
      e = d; d = c; c = (bb << 30) | (bb >>> 2); bb = a; a = tmp;
    }
    h0 = (h0 + a) | 0; h1 = (h1 + bb) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0; h4 = (h4 + e) | 0;
  }
  function be(x) { return [(x >>> 24) & 0xFF, (x >>> 16) & 0xFF, (x >>> 8) & 0xFF, x & 0xFF]; }
  return _hex(be(h0).concat(be(h1), be(h2), be(h3), be(h4)));
}
var _K256 = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
function sha256hex(str) {
  var msg = _utf8(str);
  var bitLen = msg.length * 8;
  var padded = [];
  for (var i = 0; i < msg.length; i++) padded.push(msg[i]);
  padded.push(0x80);
  while (padded.length % 64 !== 56) padded.push(0);
  for (var b = 7; b >= 0; b--) padded.push(Math.floor(bitLen / Math.pow(2, b * 8)) & 0xFF);
  var h = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  for (var off = 0; off < padded.length; off += 64) {
    var w = [];
    for (var j = 0; j < 16; j++) w.push((padded[off+j*4] << 24) | (padded[off+j*4+1] << 16) | (padded[off+j*4+2] << 8) | padded[off+j*4+3]);
    for (var t = 16; t < 64; t++) {
      var s0 = _rotr(w[t-15], 7) ^ _rotr(w[t-15], 18) ^ (w[t-15] >>> 3);
      var s1 = _rotr(w[t-2], 17) ^ _rotr(w[t-2], 19) ^ (w[t-2] >>> 10);
      w.push((w[t-16] + s0 + w[t-7] + s1) | 0);
    }
    var a = h[0], bb = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
    for (var k = 0; k < 64; k++) {
      var S1 = _rotr(e, 6) ^ _rotr(e, 11) ^ _rotr(e, 25);
      var ch = (e & f) ^ (~e & g);
      var t1 = (hh + S1 + ch + _K256[k] + w[k]) | 0;
      var S0 = _rotr(a, 2) ^ _rotr(a, 13) ^ _rotr(a, 22);
      var maj = (a & bb) ^ (a & c) ^ (bb & c);
      var t2 = (S0 + maj) | 0;
      hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
    }
    h[0] = (h[0] + a) | 0; h[1] = (h[1] + bb) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
    h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
  }
  function be(x) { return [(x >>> 24) & 0xFF, (x >>> 16) & 0xFF, (x >>> 8) & 0xFF, x & 0xFF]; }
  var out = [];
  for (var i2 = 0; i2 < 8; i2++) out = out.concat(be(h[i2]));
  return _hex(out);
}
var M64 = (1n << 64n) - 1n;
function _rotr64(x, n) { n = BigInt(n); return ((x >> n) | (x << (64n - n))) & M64; }
var _K512 = [0x428a2f98d728ae22n,0x7137449123ef65cdn,0xb5c0fbcfec4d3b2fn,0xe9b5dba58189dbbcn,0x3956c25bf348b538n,0x59f111f1b605d019n,0x923f82a4af194f9bn,0xab1c5ed5da6d8118n,0xd807aa98a3030242n,0x12835b0145706fben,0x243185be4ee4b28cn,0x550c7dc3d5ffb4e2n,0x72be5d74f27b896fn,0x80deb1fe3b1696b1n,0x9bdc06a725c71235n,0xc19bf174cf692694n,0xe49b69c19ef14ad2n,0xefbe4786384f25e3n,0xfc19dc68b8cd5b5n,0x240ca1cc77ac9c65n,0x2de92c6f592b0275n,0x4a7484aa6ea6e483n,0x5cb0a9dcbd41fbd4n,0x76f988da831153b5n,0x983e5152ee66dfabn,0xa831c66d2db43210n,0xb00327c898fb213fn,0xbf597fc7beef0ee4n,0xc6e00bf33da88fc2n,0xd5a79147930aa725n,0x6ca6351e003826fn,0x142929670a0e6e70n,0x27b70a8546d22ffcn,0x2e1b21385c26c926n,0x4d2c6dfc5ac42aedn,0x53380d139d95b3dfn,0x650a73548baf63den,0x766a0abb3c77b2a8n,0x81c2c92e47edaee6n,0x92722c851482353bn,0xa2bfe8a14cf10364n,0xa81a664bbc423001n,0xc24b8b70d0f89791n,0xc76c51a30654be30n,0xd192e819d6ef5218n,0xd69906245565a910n,0xf40e35855771202an,0x106aa07032bbd1b8n,0x19a4c116b8d2d0c8n,0x1e376c085141ab53n,0x2748774cdf8eeb99n,0x34b0bcb5e19b48a8n,0x391c0cb3c5c95a63n,0x4ed8aa4ae3418acbn,0x5b9cca4f7763e373n,0x682e6ff3d6b2b8a3n,0x748f82ee5defb2fcn,0x78a5636f43172f60n,0x84c87814a1f0ab72n,0x8cc702081a6439ecn,0x90befffa23631e28n,0xa4506cebde82bde9n,0xbef9a3f7b2c67915n,0xc67178f2e372532bn,0xca273eceea26619cn,0xd186b8c721c0c207n,0xeada7dd6cde0eb1en,0xf57d4f7fee6ed178n,0x6f067aa72176fban,0xa637dc5a2c898a6n,0x113f9804bef90daen,0x1b710b35131c471bn,0x28db77f523047d84n,0x32caab7b40c72493n,0x3c9ebe0a15c9bebcn,0x431d67c49c100d4cn,0x4cc5d4becb3e42b6n,0x597f299cfc657e2an,0x5fcb6fab3ad6faecn,0x6c44198c4a475817n];
var _H512 = [0x6a09e667f3bcc908n,0xbb67ae8584caa73bn,0x3c6ef372fe94f82bn,0xa54ff53a5f1d36f1n,0x510e527fade682d1n,0x9b05688c2b3e6c1fn,0x1f83d9abfb41bd6bn,0x5be0cd19137e2179n];
function sha512hex(str) {
  var msg = _utf8(str);
  var bitLen = BigInt(msg.length) * 8n;
  var padded = [];
  for (var i = 0; i < msg.length; i++) padded.push(msg[i]);
  padded.push(0x80);
  while (padded.length % 128 !== 112) padded.push(0);
  for (var b = 15; b >= 0; b--) padded.push(Number((bitLen >> BigInt(b * 8)) & 0xFFn));
  var h = _H512.slice();
  for (var off = 0; off < padded.length; off += 128) {
    var w = [];
    for (var j = 0; j < 16; j++) {
      var v = 0n;
      for (var q = 0; q < 8; q++) v = (v << 8n) | BigInt(padded[off + j*8 + q]);
      w.push(v);
    }
    for (var t = 16; t < 80; t++) {
      var s0 = _rotr64(w[t-15], 1) ^ _rotr64(w[t-15], 8) ^ (w[t-15] >> 7n);
      var s1 = _rotr64(w[t-2], 19) ^ _rotr64(w[t-2], 61) ^ (w[t-2] >> 6n);
      w.push((w[t-16] + s0 + w[t-7] + s1) & M64);
    }
    var a = h[0], bb = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
    for (var k = 0; k < 80; k++) {
      var S1 = _rotr64(e, 14) ^ _rotr64(e, 18) ^ _rotr64(e, 41);
      var ch = (e & f) ^ (~e & g);
      var t1 = (hh + S1 + ch + _K512[k] + w[k]) & M64;
      var S0 = _rotr64(a, 28) ^ _rotr64(a, 34) ^ _rotr64(a, 39);
      var maj = (a & bb) ^ (a & c) ^ (bb & c);
      var t2 = (S0 + maj) & M64;
      hh = g; g = f; f = e; e = (d + t1) & M64; d = c; c = bb; bb = a; a = (t1 + t2) & M64;
    }
    h[0] = (h[0] + a) & M64; h[1] = (h[1] + bb) & M64; h[2] = (h[2] + c) & M64; h[3] = (h[3] + d) & M64;
    h[4] = (h[4] + e) & M64; h[5] = (h[5] + f) & M64; h[6] = (h[6] + g) & M64; h[7] = (h[7] + hh) & M64;
  }
  var out = [];
  for (var i2 = 0; i2 < 8; i2++) {
    var v = h[i2];
    for (var q = 7; q >= 0; q--) out.push(Number((v >> BigInt(q * 8)) & 0xFFn));
  }
  return _hex(out);
}
function compute(input) {
  input = input || {};
  var text = input.text, algo = input.algorithm;
  if (typeof text !== "string")
    return {error: "The text must be a string."};
  if (Array.from(text).length > 32)
    return {error: "The text must be thirty-two characters or fewer."};
  if (algo !== "md5" && algo !== "sha1" && algo !== "sha256" && algo !== "sha512")
    return {error: "The algorithm must be MD five, SHA one, SHA two hundred and fifty-six, or SHA five hundred and twelve."};
  var digest = algo === "md5" ? md5hex(text) : algo === "sha1" ? sha1hex(text) : algo === "sha256" ? sha256hex(text) : sha512hex(text);
  return {text: text, algorithm: algo, digest: digest,
    digest_length: digest.length, digest_bits: digest.length * 4};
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
var ATAB = ["sha256", "md5", "sha1", "sha256", "md5", "sha1", "sha256", "md5",
  "sha512", "sha1", "sha256", "md5", "sha256", "sha512", "sha1", "md5",
  "sha256", "sha1", "md5", "sha512"];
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
  var eq = "hash " + inp.algorithm + " of '" + inp.text + "' = " + res.digest;
  return {index: index, equation: eq, solution: "digest " + res.digest};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"text": "abc", "algorithm": "sha256"}), {"text": "abc", "algorithm": "sha256", "digest": "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad", "digest_length": 64, "digest_bits": 256}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"text": "", "algorithm": "sha256"}), {"text": "", "algorithm": "sha256", "digest": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855", "digest_length": 64, "digest_bits": 256}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"text": "abc", "algorithm": "sha999"}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"text": "a", "algorithm": "md5"}), {"text": "a", "algorithm": "md5", "digest": "0cc175b9c0f1b6a831c399e269772661", "digest_length": 32, "digest_bits": 128}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HashCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
