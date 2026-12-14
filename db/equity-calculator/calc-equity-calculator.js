"use strict";
/* Working calculator engine for equity-calculator.
   Formula: equity = assets - liabilities
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {assets, liabilities} = input;
  var out = null;
  out = {equity: assets - liabilities};
  return out;
}
function runTests() {
  var cases = [{"input": {"assets": 1000000, "liabilities": 600000}, "expected": {"equity": 400000}}, {"input": {"assets": 500000, "liabilities": 200000}, "expected": {"equity": 300000}}, {"input": {"assets": 75000, "liabilities": 25000}, "expected": {"equity": 50000}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
