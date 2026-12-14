"use strict";
/* Working calculator engine for 3d-printing-calculator.
   Formula: material volume = L x W x H x infill; mass = volume x density
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {length_cm, width_cm, height_cm, infill_pct, density} = input;
  var out = null;
  var vol = length_cm * width_cm * height_cm * (infill_pct / 100); out = {material_volume_cm3: vol, filament_mass_g: vol * density};
  return out;
}
function runTests() {
  var cases = [{"input": {"length_cm": 10, "width_cm": 10, "height_cm": 5, "infill_pct": 20, "density": 1.24}, "expected": {"material_volume_cm3": 100.0, "filament_mass_g": 124.0}}, {"input": {"length_cm": 5, "width_cm": 5, "height_cm": 5, "infill_pct": 100, "density": 1.24}, "expected": {"material_volume_cm3": 125.0, "filament_mass_g": 155.0}}, {"input": {"length_cm": 20, "width_cm": 10, "height_cm": 2, "infill_pct": 15, "density": 1.04}, "expected": {"material_volume_cm3": 60.0, "filament_mass_g": 62.400000000000006}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
