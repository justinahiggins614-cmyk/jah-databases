"use strict";
/* Working calculator engine for universal-engineering-design-calculator.
   Formula: factor of safety = failure load / working load
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {failure_load, working_load} = input;
  var out = null;
  out = {factor_of_safety: working_load !== 0 ? failure_load / working_load : null};
  return out;
}
function runTests() {
  var cases = [{"input": {"failure_load": 10000, "working_load": 4000}, "expected": {"factor_of_safety": 2.5}}, {"input": {"failure_load": 5000, "working_load": 2000}, "expected": {"factor_of_safety": 2.5}}, {"input": {"failure_load": 9000, "working_load": 3000}, "expected": {"factor_of_safety": 3.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
