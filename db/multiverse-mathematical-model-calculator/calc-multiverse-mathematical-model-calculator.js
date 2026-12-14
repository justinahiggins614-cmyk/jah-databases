"use strict";
/* Working calculator engine for multiverse-mathematical-model-calculator.
   Formula: scale factor a(t) = e^(H x t) (theoretical model)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {h, t} = input;
  var out = null;
  out = {scale_factor: Math.exp(h * t)};
  return out;
}
function runTests() {
  var cases = [{"input": {"h": 0.1, "t": 10}, "expected": {"scale_factor": 2.718281828459045}}, {"input": {"h": 0.05, "t": 20}, "expected": {"scale_factor": 2.718281828459045}}, {"input": {"h": 0.2, "t": 5}, "expected": {"scale_factor": 2.718281828459045}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
