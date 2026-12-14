"use strict";
/* Working calculator engine for foreign-exchange-calculator.
   Formula: EUR = USD x 0.92; GBP = USD x 0.79 (reference rates listed 2026-12-06 — check current rates before use)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {usd} = input;
  var out = null;
  out = {eur: usd * 0.92, gbp: usd * 0.79};
  return out;
}
function runTests() {
  var cases = [{"input": {"usd": 100}, "expected": {"eur": 92.0, "gbp": 79.0}}, {"input": {"usd": 50}, "expected": {"eur": 46.0, "gbp": 39.5}}, {"input": {"usd": 250}, "expected": {"eur": 230.0, "gbp": 197.5}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
