"use strict";
/* Working calculator engine for semiconductor-circuit-calculator.
   Formula: Ic = beta x Ib (transistor collector current)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {ib, beta} = input;
  var out = null;
  out = {collector_current_ma: ib * beta};
  return out;
}
function runTests() {
  var cases = [{"input": {"ib": 0.1, "beta": 100}, "expected": {"collector_current_ma": 10.0}}, {"input": {"ib": 0.05, "beta": 200}, "expected": {"collector_current_ma": 10.0}}, {"input": {"ib": 0.2, "beta": 50}, "expected": {"collector_current_ma": 10.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
