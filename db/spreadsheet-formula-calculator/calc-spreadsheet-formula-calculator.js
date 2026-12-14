"use strict";
/* Working calculator engine for spreadsheet-formula-calculator.
   Formula: SUM = sum of values; AVERAGE = sum / n
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {values} = input;
  var out = null;
  var n = values.length; var sum = values.reduce(function (s, v) { return s + v; }, 0); out = {sum: sum, average: sum / n};
  return out;
}
function runTests() {
  var cases = [{"input": {"values": [2, 4, 6, 8, 10]}, "expected": {"sum": 30, "average": 6.0}}, {"input": {"values": [10, 20, 30]}, "expected": {"sum": 60, "average": 20.0}}, {"input": {"values": [1, 2, 3]}, "expected": {"sum": 6, "average": 2.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
