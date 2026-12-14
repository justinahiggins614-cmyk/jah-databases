"use strict";
/* Working calculator engine for machine-learning-metrics-calculator.
   Formula: accuracy = (TP + TN) / total
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {tp, tn, fp, fn} = input;
  var out = null;
  var total = tp + tn + fp + fn; out = {accuracy: total > 0 ? (tp + tn) / total : null, error_rate: total > 0 ? (fp + fn) / total : null};
  return out;
}
function runTests() {
  var cases = [{"input": {"tp": 90, "tn": 85, "fp": 5, "fn": 10}, "expected": {"accuracy": 0.9210526315789473, "error_rate": 0.07894736842105263}}, {"input": {"tp": 50, "tn": 40, "fp": 10, "fn": 10}, "expected": {"accuracy": 0.8181818181818182, "error_rate": 0.18181818181818182}}, {"input": {"tp": 100, "tn": 100, "fp": 0, "fn": 0}, "expected": {"accuracy": 1.0, "error_rate": 0.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
