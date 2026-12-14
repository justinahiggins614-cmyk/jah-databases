"""Demo program for the Potential Energy Calculator Database (potential-energy-calculator-signature).
Run: python3 demo-potential-energy-calculator-signature.py
The calculator computes from the numbers given.
"""
# potential-energy-calculator-signature record 1: What A Potential Energy Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
m = 10
h = 5
potential_energy = m * 9.80665 * h
weight = m * 9.80665
print(f"Worked example: mass {m} and height {h} — potential energy {fmt(potential_energy)} joules, weight {fmt(weight)} newtons.")
print(f"Equation: potential energy = {m} x 9.80665 x {h} = {fmt(potential_energy)}.")
