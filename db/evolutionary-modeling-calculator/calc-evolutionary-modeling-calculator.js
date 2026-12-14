"use strict";
/* Working calculator engine for evolutionary-modeling-calculator.
   Formula: N = N0 x e^(r x t)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {n0, r, t} = input;
  var out = null;
  out = {population: n0 * Math.exp(r * t)};
  return out;
}
function runTests() {
  var cases = [{"input": {"n0": 100, "r": 0.1, "t": 10}, "expected": {"population": 271.8281828459045}}, {"input": {"n0": 1000, "r": 0.05, "t": 20}, "expected": {"population": 2718.2818284590453}}, {"input": {"n0": 50, "r": 0.2, "t": 5}, "expected": {"population": 135.91409142295225}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
