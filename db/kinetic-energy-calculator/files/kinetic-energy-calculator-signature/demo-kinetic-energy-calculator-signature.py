"""Demo program for the Kinetic Energy Calculator Database (kinetic-energy-calculator-signature).
Run: python3 demo-kinetic-energy-calculator-signature.py
The calculator computes from the numbers given.
"""
# kinetic-energy-calculator-signature record 1: What A Kinetic Energy Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
m = 2
v = 3
kinetic_energy = 0.5 * m * v * v
kilojoules = (0.5 * m * v * v) / 1000
print(f"Worked example: mass {m} and velocity {v} — kinetic energy {fmt(kinetic_energy)} joules, energy in kilojoules {fmt(kilojoules)} kilojoules.")
print(f"Equation: kinetic energy = 0.5 x {m} x {v}^2 = {fmt(kinetic_energy)}.")
