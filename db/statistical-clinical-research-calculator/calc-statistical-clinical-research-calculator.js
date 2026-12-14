"use strict";
/* Working calculator engine for statistical-clinical-research-calculator.
   Formula: mean = sum / n; median = middle value; stddev = sqrt(sum((x - mean)^2) / n)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {values} = input;
  var out = null;
  var n = values.length; var mean = values.reduce(function (s, v) { return s + v; }, 0) / n; var sorted = values.slice().sort(function (x, y) { return x - y; }); var median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2; var variance = values.reduce(function (s, v) { return s + (v - mean) * (v - mean); }, 0) / n; out = {mean: mean, median: median, stddev: Math.sqrt(variance)};
  return out;
}
function runTests() {
  var cases = [{"input": {"values": [2, 4, 6, 8, 10]}, "expected": {"mean": 6.0, "median": 6, "stddev": 2.8284271247461903}}, {"input": {"values": [1, 2, 3, 4, 5]}, "expected": {"mean": 3.0, "median": 3, "stddev": 1.4142135623730951}}, {"input": {"values": [10, 20, 30]}, "expected": {"mean": 20.0, "median": 20, "stddev": 8.16496580927726}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
