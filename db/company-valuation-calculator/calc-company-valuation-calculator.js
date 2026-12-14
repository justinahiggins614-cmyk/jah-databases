"use strict";
/* Working calculator engine for company-valuation-calculator.
   Formula: value = FCF / (r - g) (Gordon growth)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {fcf, r_pct, g_pct} = input;
  var out = null;
  out = {value: (r_pct > g_pct) ? fcf / ((r_pct - g_pct) / 100) : null};
  return out;
}
function runTests() {
  var cases = [{"input": {"fcf": 100, "r_pct": 10, "g_pct": 3}, "expected": {"value": 1428.5714285714284}}, {"input": {"fcf": 50, "r_pct": 8, "g_pct": 2}, "expected": {"value": 833.3333333333334}}, {"input": {"fcf": 200, "r_pct": 12, "g_pct": 4}, "expected": {"value": 2500.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
