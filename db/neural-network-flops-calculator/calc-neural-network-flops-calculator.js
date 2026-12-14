"use strict";
/* Working calculator engine for neural-network-flops-calculator.
   Formula: FLOPs (dense layer) = 2 x in x out
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {in_features, out_features} = input;
  var out = null;
  out = {flops: 2 * in_features * out_features};
  return out;
}
function runTests() {
  var cases = [{"input": {"in_features": 768, "out_features": 3072}, "expected": {"flops": 4718592}}, {"input": {"in_features": 128, "out_features": 10}, "expected": {"flops": 2560}}, {"input": {"in_features": 512, "out_features": 512}, "expected": {"flops": 524288}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
