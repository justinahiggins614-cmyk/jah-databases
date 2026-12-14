"use strict";
/* Working calculator engine for disease-transmission-model-calculator.
   Formula: R0 = beta / gamma (informational model only — no diagnosis)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {beta, gamma} = input;
  var out = null;
  var r0 = gamma !== 0 ? beta / gamma : null; out = {r0: r0, doubling_time: beta > gamma ? Math.log(2) / (beta - gamma) : null};
  return out;
}
function runTests() {
  var cases = [{"input": {"beta": 0.3, "gamma": 0.1}, "expected": {"r0": 2.9999999999999996, "doubling_time": 3.4657359027997265}}, {"input": {"beta": 0.5, "gamma": 0.2}, "expected": {"r0": 2.5, "doubling_time": 2.3104906018664844}}, {"input": {"beta": 0.2, "gamma": 0.1}, "expected": {"r0": 2.0, "doubling_time": 6.931471805599452}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
