"""Demo program for the Momentum Calculator Database (momentum-calculator-signature).
Run: python3 demo-momentum-calculator-signature.py
The calculator computes from the numbers given.
"""
# momentum-calculator-signature record 1: What A Momentum Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
m = 5
v = 4
momentum = m * v
kinetic_energy = 0.5 * m * v * v
print(f"Worked example: mass {m} and velocity {v} — momentum {fmt(momentum)} kilogram metres per second, kinetic energy {fmt(kinetic_energy)} joules.")
print(f"Equation: momentum = {m} x {v} = {fmt(momentum)}.")
