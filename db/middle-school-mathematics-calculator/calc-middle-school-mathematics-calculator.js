"use strict";
/* Working calculator engine for middle-school-mathematics-calculator.
   Formula: sum = a + b; difference = a - b; product = a * b; quotient = a / b
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {a, b} = input;
  var out = null;
  out = {sum: a + b, difference: a - b, product: a * b, quotient: b !== 0 ? a / b : null};
  return out;
}
function runTests() {
  var cases = [{"input": {"a": 12, "b": 4}, "expected": {"sum": 16, "difference": 8, "product": 48, "quotient": 3.0}}, {"input": {"a": 7.5, "b": 2.5}, "expected": {"sum": 10.0, "difference": 5.0, "product": 18.75, "quotient": 3.0}}, {"input": {"a": 100, "b": 7}, "expected": {"sum": 107, "difference": 93, "product": 700, "quotient": 14.285714285714286}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
