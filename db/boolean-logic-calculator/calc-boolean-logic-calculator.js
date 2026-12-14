"use strict";
/* Working calculator engine for boolean-logic-calculator.
   Formula: AND, OR, XOR, NOT truth tables
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {a, b} = input;
  var out = null;
  out = {and: a && b, or: a || b, xor: !!(a ^ b), not_a: !a};
  return out;
}
function runTests() {
  var cases = [{"input": {"a": true, "b": false}, "expected": {"and": false, "or": true, "xor": true, "not_a": false}}, {"input": {"a": true, "b": true}, "expected": {"and": true, "or": true, "xor": false, "not_a": false}}, {"input": {"a": false, "b": false}, "expected": {"and": false, "or": false, "xor": false, "not_a": true}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
