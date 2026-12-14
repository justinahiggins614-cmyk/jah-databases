"use strict";
/* Working calculator engine for base-conversion-calculator.
   Formula: binary/octal/hex are the same number in bases 2, 8, 16
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {decimal} = input;
  var out = null;
  out = {binary: decimal.toString(2), octal: decimal.toString(8), hex: decimal.toString(16)};
  return out;
}
function runTests() {
  var cases = [{"input": {"decimal": 42}, "expected": {"binary": "101010", "octal": "52", "hex": "2a"}}, {"input": {"decimal": 255}, "expected": {"binary": "11111111", "octal": "377", "hex": "ff"}}, {"input": {"decimal": 10}, "expected": {"binary": "1010", "octal": "12", "hex": "a"}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
