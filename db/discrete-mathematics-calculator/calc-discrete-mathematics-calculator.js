"use strict";
/* Working calculator engine for discrete-mathematics-calculator.
   Formula: C(n, k) = n! / (k! x (n-k)!)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {n, k} = input;
  var out = null;
  function fact(x) { var f = 1; for (var i = 2; i <= x; i++) f *= i; return f; } out = {combinations: fact(n) / (fact(k) * fact(n - k))};
  return out;
}
function runTests() {
  var cases = [{"input": {"n": 10, "k": 3}, "expected": {"combinations": 120}}, {"input": {"n": 5, "k": 2}, "expected": {"combinations": 10}}, {"input": {"n": 20, "k": 5}, "expected": {"combinations": 15504}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
