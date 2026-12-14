"use strict";
/* Working calculator engine for discounted-cash-flow-calculator.
   Formula: discount = price x pct / 100
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {price, pct} = input;
  var out = null;
  out = {discount_amount: price * pct / 100, final_price: price - price * pct / 100};
  return out;
}
function runTests() {
  var cases = [{"input": {"price": 100, "pct": 20}, "expected": {"discount_amount": 20.0, "final_price": 80.0}}, {"input": {"price": 250, "pct": 10}, "expected": {"discount_amount": 25.0, "final_price": 225.0}}, {"input": {"price": 49.99, "pct": 25}, "expected": {"discount_amount": 12.4975, "final_price": 37.4925}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
