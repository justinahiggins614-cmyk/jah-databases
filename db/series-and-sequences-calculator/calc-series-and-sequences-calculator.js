"use strict";
/* Working calculator engine for series-and-sequences-calculator.
   Formula: sum of arithmetic series = n/2 x (2a + (n-1)d)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {a1, d, n} = input;
  var out = null;
  out = {sum: n / 2 * (2 * a1 + (n - 1) * d)};
  return out;
}
function runTests() {
  var cases = [{"input": {"a1": 1, "d": 2, "n": 10}, "expected": {"sum": 100.0}}, {"input": {"a1": 5, "d": 3, "n": 7}, "expected": {"sum": 98.0}}, {"input": {"a1": 10, "d": -2, "n": 5}, "expected": {"sum": 30.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
