"use strict";
/* Working calculator engine for accounting-calculator.
   Formula: net income = revenue - expenses; equity = assets - liabilities
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {revenue, expenses, assets, liabilities} = input;
  var out = null;
  out = {net_income: revenue - expenses, equity: assets - liabilities};
  return out;
}
function runTests() {
  var cases = [{"input": {"revenue": 100000, "expenses": 70000, "assets": 200000, "liabilities": 80000}, "expected": {"net_income": 30000, "equity": 120000}}, {"input": {"revenue": 50000, "expenses": 60000, "assets": 100000, "liabilities": 40000}, "expected": {"net_income": -10000, "equity": 60000}}, {"input": {"revenue": 250000, "expenses": 150000, "assets": 500000, "liabilities": 300000}, "expected": {"net_income": 100000, "equity": 200000}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
