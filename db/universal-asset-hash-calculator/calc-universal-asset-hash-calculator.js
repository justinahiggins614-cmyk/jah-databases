"use strict";
/* Working calculator engine for universal-asset-hash-calculator.
   Formula: FNV-1a 32-bit hash, hex
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {text} = input;
  var out = null;
  var h = 0x811c9dc5; for (var i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } var hex = ('0000000' + h.toString(16)).slice(-8); out = {fnv1a_hex: hex};
  return out;
}
function runTests() {
  var cases = [{"input": {"text": "signature"}, "expected": {"fnv1a_hex": "5fab696d"}}, {"input": {"text": "jah"}, "expected": {"fnv1a_hex": "e3edd134"}}, {"input": {"text": "universal-asset-manifest"}, "expected": {"fnv1a_hex": "34c17043"}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
