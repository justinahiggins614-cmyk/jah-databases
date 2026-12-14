"use strict";
/* Working calculator engine for regression-metrics-calculator.
   Formula: MAE = mean |a-p|; MSE = mean (a-p)^2; RMSE = sqrt(MSE)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {actual, predicted} = input;
  var out = null;
  var n = actual.length; var mae = actual.reduce(function (s, v, i) { return s + Math.abs(v - predicted[i]); }, 0) / n; var mse = actual.reduce(function (s, v, i) { return s + (v - predicted[i]) * (v - predicted[i]); }, 0) / n; out = {mae: mae, mse: mse, rmse: Math.sqrt(mse)};
  return out;
}
function runTests() {
  var cases = [{"input": {"actual": [1, 2, 3], "predicted": [1, 2, 3]}, "expected": {"mae": 0.0, "mse": 0.0, "rmse": 0.0}}, {"input": {"actual": [10, 20, 30], "predicted": [12, 18, 33]}, "expected": {"mae": 2.3333333333333335, "mse": 5.666666666666667, "rmse": 2.3804761428476167}}, {"input": {"actual": [5, 5, 5], "predicted": [4, 6, 5]}, "expected": {"mae": 0.6666666666666666, "mse": 0.6666666666666666, "rmse": 0.816496580927726}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
