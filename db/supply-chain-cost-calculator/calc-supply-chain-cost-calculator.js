"use strict";
/* Working calculator engine for supply-chain-cost-calculator.
   Formula: total cost = unit cost x quantity + shipping + holding
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {unit_cost, qty, shipping, holding} = input;
  var out = null;
  out = {total_cost: unit_cost * qty + shipping + holding};
  return out;
}
function runTests() {
  var cases = [{"input": {"unit_cost": 10, "qty": 100, "shipping": 50, "holding": 25}, "expected": {"total_cost": 1075}}, {"input": {"unit_cost": 2.5, "qty": 1000, "shipping": 200, "holding": 100}, "expected": {"total_cost": 2800.0}}, {"input": {"unit_cost": 100, "qty": 5, "shipping": 30, "holding": 10}, "expected": {"total_cost": 540}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
