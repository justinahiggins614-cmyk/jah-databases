"""Demo program for the Engine Performance Calculator Database (engine-performance-calculator-signature).
Run: python3 demo-engine-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# engine-performance-calculator-signature record 25: What An Engine Performance Calculator Is — Worked
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: power in kilowatts = torque x engine speed / 9549; power in horsepower = kilowatts x 1.34102.")
torque = 400
rpm = 3000
power_kw = torque * rpm / 9549
power_hp = power_kw * 1.34102
print(f"Worked example: torque {torque} and engine speed {rpm} — power in kilowatts {fmt(power_kw)}, power in horsepower {fmt(power_hp)}.")
print(f"Equation: power in kilowatts = {torque} x {rpm} / 9549 = {fmt(power_kw)}.")
