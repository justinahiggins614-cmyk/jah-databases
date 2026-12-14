"use strict";
/* Working calculator engine for signature-binary-identity-calculator.
   Formula: binary form of the decimal number; one-bits counted
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {decimal} = input;
  var out = null;
  var bin = decimal.toString(2); var bits = bin.split('').filter(function (ch) { return ch === '1'; }).length; out = {binary: bin, one_bits: bits};
  return out;
}
function runTests() {
  var cases = [{"input": {"decimal": 42}, "expected": {"binary": "101010", "one_bits": 3}}, {"input": {"decimal": 255}, "expected": {"binary": "11111111", "one_bits": 8}}, {"input": {"decimal": 10}, "expected": {"binary": "1010", "one_bits": 2}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
