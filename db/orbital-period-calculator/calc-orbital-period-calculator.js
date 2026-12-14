"use strict";
/* Working calculator engine for orbital-period-calculator.
   Formula: T = 2pi x sqrt(a^3 / GM)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {a_km} = input;
  var out = null;
  out = {period_s: 2 * Math.PI * Math.sqrt(Math.pow(a_km, 3) / 398600.4418)};
  return out;
}
function runTests() {
  var cases = [{"input": {"a_km": 6771}, "expected": {"period_s": 5544.855095980793}}, {"input": {"a_km": 42164}, "expected": {"period_s": 86163.57055057827}}, {"input": {"a_km": 7000}, "expected": {"period_s": 5828.516637686015}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
