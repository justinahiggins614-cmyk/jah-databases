"use strict";
/* Working calculator engine for internal-rate-of-return-calculator.
   Formula: IRR = the rate r where NPV(r) = 0 (bisection)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {cashflows} = input;
  var out = null;
  function npv(r) { return cashflows.reduce(function (s, cf, i) { return s + cf / Math.pow(1 + r, i); }, 0); } var lo = -0.9, hi = 10; for (var k = 0; k < 100; k++) { var mid = (lo + hi) / 2; if (npv(lo) * npv(mid) <= 0) hi = mid; else lo = mid; } out = {irr_percent: (lo + hi) / 2 * 100};
  return out;
}
function runTests() {
  var cases = [{"input": {"cashflows": [-100, 110]}, "expected": {"irr_percent": 9.999999999999998}}, {"input": {"cashflows": [-1000, 300, 300, 300, 300]}, "expected": {"irr_percent": 7.713847295208353}}, {"input": {"cashflows": [-500, 200, 200, 200]}, "expected": {"irr_percent": 9.701025740327285}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
