"use strict";
/* Working calculator engine for pid-controller-calculator.
   Formula: output = Kp x e + Ki x integral(e) + Kd x derivative(e)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {kp, ki, kd, error, integral, derivative} = input;
  var out = null;
  out = {output: kp * error + ki * integral + kd * derivative};
  return out;
}
function runTests() {
  var cases = [{"input": {"kp": 1, "ki": 0.1, "kd": 0.5, "error": 2, "integral": 5, "derivative": 0.2}, "expected": {"output": 2.6}}, {"input": {"kp": 2, "ki": 0.5, "kd": 1, "error": 1, "integral": 2, "derivative": 0.5}, "expected": {"output": 3.5}}, {"input": {"kp": 0.5, "ki": 0.05, "kd": 0.2, "error": 4, "integral": 10, "derivative": 0.1}, "expected": {"output": 2.52}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
