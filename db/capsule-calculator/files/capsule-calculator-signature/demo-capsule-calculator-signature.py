"""Demo program for the Capsule Calculator Database (capsule-calculator-signature).
Run: python3 demo-capsule-calculator-signature.py
The calculator computes from the numbers given.
"""
# capsule-calculator-signature record 1: What A Capsule Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
r = 2
h = 5
volume = math.pi * r * r * h + (4.0 / 3.0) * math.pi * r ** 3
surface = 2 * math.pi * r * h + 4 * math.pi * r * r
print(f"Worked example: radius {r} and straight length {h} — volume {fmt(volume)}, surface area {fmt(surface)}.")
print(f"Equation: volume = pi x {r}^2 x {h} + (4/3) x pi x {r}^3 = {fmt(volume)}.")
