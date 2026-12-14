"use strict";
/* Working calculator engine for classification-metrics-calculator.
   Formula: precision = TP/(TP+FP); recall = TP/(TP+FN); F1 = 2PR/(P+R)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {tp, fp, fn} = input;
  var out = null;
  var prec = (tp + fp) > 0 ? tp / (tp + fp) : null; var rec = (tp + fn) > 0 ? tp / (tp + fn) : null; var f1 = (prec !== null && rec !== null && (prec + rec) > 0) ? 2 * prec * rec / (prec + rec) : null; out = {precision: prec, recall: rec, f1: f1};
  return out;
}
function runTests() {
  var cases = [{"input": {"tp": 80, "fp": 20, "fn": 10}, "expected": {"precision": 0.8, "recall": 0.8888888888888888, "f1": 0.8421052631578948}}, {"input": {"tp": 45, "fp": 5, "fn": 5}, "expected": {"precision": 0.9, "recall": 0.9, "f1": 0.9}}, {"input": {"tp": 100, "fp": 0, "fn": 25}, "expected": {"precision": 1.0, "recall": 0.8, "f1": 0.888888888888889}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
