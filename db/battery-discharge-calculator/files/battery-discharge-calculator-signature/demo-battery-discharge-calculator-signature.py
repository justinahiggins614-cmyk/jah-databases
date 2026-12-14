"""Demo program for the Battery Discharge Calculator Database (battery-discharge-calculator-signature).
Run: python3 demo-battery-discharge-calculator-signature.py
The calculator computes from the numbers given.
"""
# battery-discharge-calculator-signature record 1: What A Battery Discharge Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: runtime in hours = capacity in amp-hours / current in amps; energy in watt-hours = capacity in amp-hours x voltage in volts.")
capacity_ah = 10
current_a = 2
voltage_v = 12
runtime_hours = capacity_ah / current_a
energy_wh = capacity_ah * voltage_v
print(f"Worked example: capacity {capacity_ah}, current {current_a} and voltage {voltage_v} — runtime {fmt(runtime_hours)} hours, energy {fmt(energy_wh)} watt-hours.")
print(f"Equation: runtime = {capacity_ah} / {current_a} = {fmt(runtime_hours)}.")
