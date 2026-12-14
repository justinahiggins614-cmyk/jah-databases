"use strict";
/* Working calculator engine for vibration-analysis-calculator.
   Formula: f = (1 / 2pi) x sqrt(k / m)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {k, m} = input;
  var out = null;
  out = {natural_frequency_hz: Math.sqrt(k / m) / (2 * Math.PI)};
  return out;
}
function runTests() {
  var cases = [{"input": {"k": 1000, "m": 10}, "expected": {"natural_frequency_hz": 1.5915494309189535}}, {"input": {"k": 5000, "m": 5}, "expected": {"natural_frequency_hz": 5.032921210448704}}, {"input": {"k": 200, "m": 2}, "expected": {"natural_frequency_hz": 1.5915494309189535}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
