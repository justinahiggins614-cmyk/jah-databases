"use strict";
/* Working calculator engine for chemical-structure-calculator.
   Formula: DoU = C - H/2 + N/2 + 1
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {c, h, n} = input;
  var out = null;
  out = {degree_of_unsaturation: c - h / 2 + n / 2 + 1};
  return out;
}
function runTests() {
  var cases = [{"input": {"c": 6, "h": 6, "n": 0}, "expected": {"degree_of_unsaturation": 4.0}}, {"input": {"c": 6, "h": 12, "n": 0}, "expected": {"degree_of_unsaturation": 1.0}}, {"input": {"c": 2, "h": 6, "n": 1}, "expected": {"degree_of_unsaturation": 0.5}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
