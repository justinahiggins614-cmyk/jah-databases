"use strict";
/* Working calculator engine for recursive-algorithm-calculator.
   Formula: Fibonacci: F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {n} = input;
  var out = null;
  var a = 0, b = 1; for (var i = 0; i < n; i++) { var t = a + b; a = b; b = t; } out = {fibonacci: a};
  return out;
}
function runTests() {
  var cases = [{"input": {"n": 10}, "expected": {"fibonacci": 55}}, {"input": {"n": 0}, "expected": {"fibonacci": 0}}, {"input": {"n": 20}, "expected": {"fibonacci": 6765}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
