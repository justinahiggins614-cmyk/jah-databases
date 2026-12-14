"""Demo program for the Force Calculator Database (force-calculator-signature).
Run: python3 demo-force-calculator-signature.py
The calculator computes from the numbers given.
"""
# force-calculator-signature record 1: What A Force Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
m = 10
a = 2
force = m * a
weight = m * 9.80665
print(f"Worked example: mass {m} and acceleration {a} — force {fmt(force)} newtons, weight on Earth {fmt(weight)} newtons.")
print(f"Equation: force = {m} x {a} = {fmt(force)}.")
