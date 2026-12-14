"use strict";
/* Working calculator engine for sensitivity-and-specificity-calculator.
   Formula: sensitivity = TP/(TP+FN); specificity = TN/(TN+FP) (informational only)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {tp, fn, fp, tn} = input;
  var out = null;
  out = {sensitivity: (tp + fn) > 0 ? tp / (tp + fn) : null, specificity: (tn + fp) > 0 ? tn / (tn + fp) : null, accuracy: (tp + tn) / (tp + fn + fp + tn)};
  return out;
}
function runTests() {
  var cases = [{"input": {"tp": 90, "fn": 10, "fp": 5, "tn": 95}, "expected": {"sensitivity": 0.9, "specificity": 0.95, "accuracy": 0.925}}, {"input": {"tp": 80, "fn": 20, "fp": 20, "tn": 80}, "expected": {"sensitivity": 0.8, "specificity": 0.8, "accuracy": 0.8}}, {"input": {"tp": 45, "fn": 5, "fp": 10, "tn": 40}, "expected": {"sensitivity": 0.9, "specificity": 0.8, "accuracy": 0.85}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
