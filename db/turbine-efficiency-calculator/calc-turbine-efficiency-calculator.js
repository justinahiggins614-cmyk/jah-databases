"use strict";
/* Working calculator engine for turbine-efficiency-calculator.
   Formula: efficiency = Pout / Pin x 100
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {p_out, p_in} = input;
  var out = null;
  out = {efficiency_percent: p_in !== 0 ? p_out / p_in * 100 : null};
  return out;
}
function runTests() {
  var cases = [{"input": {"p_out": 850, "p_in": 1000}, "expected": {"efficiency_percent": 85.0}}, {"input": {"p_out": 450, "p_in": 500}, "expected": {"efficiency_percent": 90.0}}, {"input": {"p_out": 90, "p_in": 120}, "expected": {"efficiency_percent": 75.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
