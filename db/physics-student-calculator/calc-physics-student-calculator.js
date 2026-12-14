"use strict";
/* Working calculator engine for physics-student-calculator.
   Formula: v = u + at; s = ut + 1/2 at^2
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {u, a, t} = input;
  var out = null;
  out = {final_velocity: u + a * t, displacement: u * t + 0.5 * a * t * t};
  return out;
}
function runTests() {
  var cases = [{"input": {"u": 0, "a": 9.8, "t": 2}, "expected": {"final_velocity": 19.6, "displacement": 19.6}}, {"input": {"u": 10, "a": 2, "t": 5}, "expected": {"final_velocity": 20, "displacement": 75.0}}, {"input": {"u": 20, "a": -4, "t": 3}, "expected": {"final_velocity": 8, "displacement": 42.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
