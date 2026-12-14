"use strict";
/* Working calculator engine for fractal-calculator.
   Formula: Mandelbrot escape time: iterate z = z^2 + c from z = 0 (max 100)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {re, im} = input;
  var out = null;
  var x = 0, y = 0, it = 0; while (it < 100 && x * x + y * y <= 4) { var nx = x * x - y * y + re; y = 2 * x * y + im; x = nx; it++; } out = {escape_iterations: it};
  return out;
}
function runTests() {
  var cases = [{"input": {"re": 0.25, "im": 0}, "expected": {"escape_iterations": 100}}, {"input": {"re": 2, "im": 0}, "expected": {"escape_iterations": 2}}, {"input": {"re": -0.5, "im": 0.5}, "expected": {"escape_iterations": 100}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
