"use strict";
/* Working calculator engine for circuit-design-calculator.
   Formula: series = R1 + R2; parallel = R1 x R2 / (R1 + R2)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {r1, r2} = input;
  var out = null;
  out = {series_ohms: r1 + r2, parallel_ohms: (r1 * r2) / (r1 + r2)};
  return out;
}
function runTests() {
  var cases = [{"input": {"r1": 100, "r2": 200}, "expected": {"series_ohms": 300, "parallel_ohms": 66.66666666666667}}, {"input": {"r1": 10, "r2": 10}, "expected": {"series_ohms": 20, "parallel_ohms": 5.0}}, {"input": {"r1": 1000, "r2": 500}, "expected": {"series_ohms": 1500, "parallel_ohms": 333.3333333333333}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
