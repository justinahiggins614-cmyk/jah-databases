"use strict";
/* Working calculator engine for ac-circuit-calculator.
   Formula: Z = sqrt(R^2 + (XL - XC)^2)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {resistance, xl, xc} = input;
  var out = null;
  out = {impedance_ohms: Math.sqrt(resistance * resistance + (xl - xc) * (xl - xc))};
  return out;
}
function runTests() {
  var cases = [{"input": {"resistance": 30, "xl": 40, "xc": 10}, "expected": {"impedance_ohms": 42.42640687119285}}, {"input": {"resistance": 10, "xl": 5, "xc": 5}, "expected": {"impedance_ohms": 10.0}}, {"input": {"resistance": 50, "xl": 20, "xc": 60}, "expected": {"impedance_ohms": 64.03124237432849}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
