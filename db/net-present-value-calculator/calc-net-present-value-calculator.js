"use strict";
/* Working calculator engine for net-present-value-calculator.
   Formula: NPV = sum of CF_t / (1 + r)^t
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {rate_pct, cashflows} = input;
  var out = null;
  var r = rate_pct / 100; out = {npv: cashflows.reduce(function (s, cf, i) { return s + cf / Math.pow(1 + r, i); }, 0)};
  return out;
}
function runTests() {
  var cases = [{"input": {"rate_pct": 10, "cashflows": [-1000, 300, 300, 300, 300]}, "expected": {"npv": -49.04036609521228}}, {"input": {"rate_pct": 5, "cashflows": [-500, 200, 200, 200]}, "expected": {"npv": 44.64960587409564}}, {"input": {"rate_pct": 8, "cashflows": [-100, 50, 50, 50]}, "expected": {"npv": 28.854849362393928}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
