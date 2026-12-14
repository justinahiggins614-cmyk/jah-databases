"use strict";
/* Working calculator engine for self-testing-algorithm-calculator.
   Formula: pass rate = passed / total x 100
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {passed, total} = input;
  var out = null;
  out = {pass_rate_percent: total > 0 ? passed / total * 100 : null};
  return out;
}
function runTests() {
  var cases = [{"input": {"passed": 9, "total": 10}, "expected": {"pass_rate_percent": 90.0}}, {"input": {"passed": 17, "total": 20}, "expected": {"pass_rate_percent": 85.0}}, {"input": {"passed": 100, "total": 100}, "expected": {"pass_rate_percent": 100.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
