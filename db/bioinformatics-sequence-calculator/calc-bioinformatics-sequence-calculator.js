"use strict";
/* Working calculator engine for bioinformatics-sequence-calculator.
   Formula: GC% = (G + C) / total bases x 100
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {a, u_or_t, g, c} = input;
  var out = null;
  var total = a + u_or_t + g + c; out = {gc_percent: total > 0 ? (g + c) / total * 100 : null, total_bases: total};
  return out;
}
function runTests() {
  var cases = [{"input": {"a": 10, "u_or_t": 10, "g": 15, "c": 15}, "expected": {"gc_percent": 60.0, "total_bases": 50}}, {"input": {"a": 25, "u_or_t": 25, "g": 25, "c": 25}, "expected": {"gc_percent": 50.0, "total_bases": 100}}, {"input": {"a": 5, "u_or_t": 5, "g": 20, "c": 20}, "expected": {"gc_percent": 80.0, "total_bases": 50}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
