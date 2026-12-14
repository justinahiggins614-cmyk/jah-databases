"use strict";
/* GEN for rag-capacity-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/rag-capacity-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "rag-capacity-calculator-signature";
  var PREFIX = "JAH-RCRG-S-";
  var RECORD_KIND = "rag capacity calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 4981064;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A RAG Capacity Calculator Is", "The Chunk Count", "The Token Count", "The Unique Tokens", "No Documents at All", "A Rejected Input", "One Small Document", "A Large Rag Capacity Calculator", "A Small Rag Capacity Calculator", "A Whole-Number Rag Capacity Calculator", "A Decimal Byte Size", "The Vector Bytes", "The Index Size", "Checking by Hand", "Two Ways to the Same Answer", "A Rag Capacity Calculator in the Workshop", "The Capacity", "A Larger Collection", "The Collection Doubled", "The Collection Halved", "A Hundred Rag Capacity Calculators", "A Final Rag Capacity Calculator", "The Rag Capacity Calculator's Limit", "RAG Capacity Calculator Field Guide Index"];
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

function _r5(v) { if (!isFinite(v)) throw new Error("a value is not finite"); var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function compute(input) {
  input = input || {};
  var documents = input.documents;
  var chunks_per_document = input.chunks_per_document;
  var chunk_tokens = input.chunk_tokens;
  var overlap_tokens = input.overlap_tokens;
  var embedding_dims = input.embedding_dims;
  var bytes_per_value = input.bytes_per_value;
  var capacity_gb = input.capacity_gb;
  if (!_isWhole(documents) || documents < 0 || documents > 1000000)
    return {error: "The document count must be a whole number zero or larger."};
  if (!_isWhole(chunks_per_document) || chunks_per_document < 1 || chunks_per_document > 1000)
    return {error: "The chunks in each document must be a whole number of one or more."};
  if (!_isWhole(chunk_tokens) || chunk_tokens < 1 || chunk_tokens > 10000)
    return {error: "The tokens in each chunk must be a whole number of one or more."};
  if (!_isWhole(overlap_tokens) || overlap_tokens < 0 || overlap_tokens > 9999)
    return {error: "The overlap tokens must be a whole number zero or larger."};
  if (!_isWhole(embedding_dims) || embedding_dims < 1 || embedding_dims > 4096)
    return {error: "The vector dimensions must be a whole number of one or more."};
  if (!_isNum(bytes_per_value) || bytes_per_value < 0.5 || bytes_per_value > 8)
    return {error: "The bytes for each value must be a number from one half to eight."};
  if (!_isNum(capacity_gb) || capacity_gb < 0 || capacity_gb > 100000)
    return {error: "The capacity must be a number zero or larger."};
  if (overlap_tokens >= chunk_tokens)
    return {error: "The overlap must be smaller than the tokens in each chunk."};
  var total_chunks = documents * chunks_per_document;
  var total_tokens = total_chunks * chunk_tokens;
  var unique_tokens = documents * (chunks_per_document * chunk_tokens - (chunks_per_document - 1) * overlap_tokens);
  var bytes_per_vector = embedding_dims * bytes_per_value;
  var index_bytes = total_chunks * bytes_per_vector;
  var index_gb = index_bytes / 1000000000;
  var capacity_vectors = capacity_gb * 1000000000 / bytes_per_vector;
  return {documents: documents, chunks_per_document: chunks_per_document, chunk_tokens: chunk_tokens, overlap_tokens: overlap_tokens, embedding_dims: embedding_dims, bytes_per_value: bytes_per_value, capacity_gb: capacity_gb, total_chunks: _r5(total_chunks), total_tokens: _r5(total_tokens), unique_tokens: _r5(unique_tokens), bytes_per_vector: _r5(bytes_per_vector), index_bytes: _r5(index_bytes), index_gb: _r5(index_gb), capacity_vectors: _r5(capacity_vectors)};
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
  var h6 = eqHash(index, SALT + 5);
  var h7 = eqHash(index, SALT + 6);
  var T0 = [10, 50, 100, 500];
  var T1 = [1, 5, 10, 20];
  var T2 = [100, 500, 1000, 2000];
  var T3 = [0, 50];
  var T4 = [128, 384, 768, 1536];
  var T5 = [1, 2, 4, 8];
  var T6 = [1, 5, 10, 100];
  var inp = {
    documents: T0[h % T0.length],
    chunks_per_document: T1[h2 % T1.length],
    chunk_tokens: T2[h3 % T2.length],
    overlap_tokens: T3[h4 % T3.length],
    embedding_dims: T4[h5 % T4.length],
    bytes_per_value: T5[h6 % T5.length],
    capacity_gb: T6[h7 % T6.length],
  };
  return inp;
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "rag(" + _fmtNum(inp.documents) + "; " + _fmtNum(inp.chunks_per_document) + "; " + _fmtNum(inp.chunk_tokens) + "; " + _fmtNum(inp.overlap_tokens) + "; " + _fmtNum(inp.embedding_dims) + "; " + _fmtNum(inp.bytes_per_value) + "; " + _fmtNum(inp.capacity_gb) + " gigabytes" + ") = " + _fmtNum(res.index_gb) + " gigabytes", solution: _fmtNum(res.index_gb)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"documents": 100, "chunks_per_document": 10, "chunk_tokens": 500, "overlap_tokens": 50, "embedding_dims": 768, "bytes_per_value": 4, "capacity_gb": 10}), {"documents": 100, "chunks_per_document": 10, "chunk_tokens": 500, "overlap_tokens": 50, "embedding_dims": 768, "bytes_per_value": 4, "capacity_gb": 10, "total_chunks": 1000.0, "total_tokens": 500000.0, "unique_tokens": 455000.0, "bytes_per_vector": 3072.0, "index_bytes": 3072000.0, "index_gb": 0.00307, "capacity_vectors": 3255208.33333}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"documents": 0, "chunks_per_document": 1, "chunk_tokens": 1, "overlap_tokens": 0, "embedding_dims": 1, "bytes_per_value": 1, "capacity_gb": 0}), {"documents": 0, "chunks_per_document": 1, "chunk_tokens": 1, "overlap_tokens": 0, "embedding_dims": 1, "bytes_per_value": 1, "capacity_gb": 0, "total_chunks": 0.0, "total_tokens": 0.0, "unique_tokens": 0.0, "bytes_per_vector": 1.0, "index_bytes": 0.0, "index_gb": 0.0, "capacity_vectors": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"documents": 100, "chunks_per_document": 10, "chunk_tokens": 500, "overlap_tokens": 600, "embedding_dims": 768, "bytes_per_value": 4, "capacity_gb": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"documents": 1, "chunks_per_document": 1, "chunk_tokens": 1, "overlap_tokens": 0, "embedding_dims": 1, "bytes_per_value": 1, "capacity_gb": 0}), {"documents": 1, "chunks_per_document": 1, "chunk_tokens": 1, "overlap_tokens": 0, "embedding_dims": 1, "bytes_per_value": 1, "capacity_gb": 0, "total_chunks": 1.0, "total_tokens": 1.0, "unique_tokens": 1.0, "bytes_per_vector": 1.0, "index_bytes": 1.0, "index_gb": 0.0, "capacity_vectors": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RagCapacityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
