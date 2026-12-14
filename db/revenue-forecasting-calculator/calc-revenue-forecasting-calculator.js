"use strict";
/* Working calculator engine for revenue-forecasting-calculator.
   Formula: forecast = current x (1 + g)^n
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {current, growth_pct, periods} = input;
  var out = null;
  out = {forecast: current * Math.pow(1 + growth_pct / 100, periods)};
  return out;
}
function runTests() {
  var cases = [{"input": {"current": 100000, "growth_pct": 10, "periods": 3}, "expected": {"forecast": 133100.00000000003}}, {"input": {"current": 50000, "growth_pct": 5, "periods": 5}, "expected": {"forecast": 63814.078125000015}}, {"input": {"current": 1000000, "growth_pct": 20, "periods": 2}, "expected": {"forecast": 1440000.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
