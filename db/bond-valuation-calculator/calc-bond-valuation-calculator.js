"use strict";
/* Working calculator engine for bond-valuation-calculator.
   Formula: price = C x (1 - (1+r)^-n)/r + F x (1+r)^-n
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {face, coupon_pct, years, yield_pct} = input;
  var out = null;
  var c = face * coupon_pct / 100; var r = yield_pct / 100; var price = c * (1 - Math.pow(1 + r, -years)) / r + face * Math.pow(1 + r, -years); out = {price: price};
  return out;
}
function runTests() {
  var cases = [{"input": {"face": 1000, "coupon_pct": 5, "years": 10, "yield_pct": 5}, "expected": {"price": 1000.0}}, {"input": {"face": 1000, "coupon_pct": 6, "years": 5, "yield_pct": 4}, "expected": {"price": 1089.036446620324}}, {"input": {"face": 500, "coupon_pct": 4, "years": 20, "yield_pct": 6}, "expected": {"price": 385.30078781434736}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
