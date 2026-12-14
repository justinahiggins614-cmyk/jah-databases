"""Demo program for the Horsepower Calculator Database (horsepower-calculator-signature).
Run: python3 demo-horsepower-calculator-signature.py
The calculator computes from the numbers given.
"""
# horsepower-calculator-signature record 1: What A Horsepower Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: power in horsepower = torque x engine speed / 9549 / 0.7457; power in kilowatts = torque x engine speed / 9549.")
torque = 400
rpm = 3000
power_hp = torque * rpm / 9549 / 0.7457
power_kw = torque * rpm / 9549
print(f"Worked example: torque {torque} and engine speed {rpm} — power {fmt(power_hp)} horsepower, power {fmt(power_kw)} kilowatts.")
print(f"Equation: power in horsepower = {torque} x {rpm} / 9549 / 0.7457 = {fmt(power_hp)}.")
