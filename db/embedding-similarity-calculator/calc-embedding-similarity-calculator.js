"use strict";
/* Working calculator engine for embedding-similarity-calculator.
   Formula: cosine similarity = (A . B) / (|A| x |B|)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {a, b} = input;
  var out = null;
  var dot = a[0]*b[0]+a[1]*b[1]+a[2]*b[2]; var na = Math.sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2]); var nb = Math.sqrt(b[0]*b[0]+b[1]*b[1]+b[2]*b[2]); out = {cosine_similarity: dot / (na * nb)};
  return out;
}
function runTests() {
  var cases = [{"input": {"a": [1, 0, 0], "b": [1, 0, 0]}, "expected": {"cosine_similarity": 1.0}}, {"input": {"a": [1, 2, 3], "b": [4, 5, 6]}, "expected": {"cosine_similarity": 0.9746318461970762}}, {"input": {"a": [1, 0, 0], "b": [0, 1, 0]}, "expected": {"cosine_similarity": 0.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
