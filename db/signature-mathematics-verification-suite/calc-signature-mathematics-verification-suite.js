"use strict";
/* Working calculator engine for signature-mathematics-verification-suite.
   Formula: verify (a+b)^2 = a^2 + 2ab + b^2
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {a, b} = input;
  var out = null;
  var lhs = (a + b) * (a + b); var rhs = a * a + 2 * a * b + b * b; out = {lhs: lhs, rhs: rhs, match: lhs === rhs};
  return out;
}
function runTests() {
  var cases = [{"input": {"a": 3, "b": 4}, "expected": {"lhs": 49, "rhs": 49, "match": true}}, {"input": {"a": 1.5, "b": 2.5}, "expected": {"lhs": 16.0, "rhs": 16.0, "match": true}}, {"input": {"a": 10, "b": -3}, "expected": {"lhs": 49, "rhs": 49, "match": true}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
