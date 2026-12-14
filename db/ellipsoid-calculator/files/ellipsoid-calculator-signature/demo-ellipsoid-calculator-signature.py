"""Demo program for the Ellipsoid Calculator Database (ellipsoid-calculator-signature).
Run: python3 demo-ellipsoid-calculator-signature.py
The calculator computes from the numbers given.
"""
# ellipsoid-calculator-signature record 1: What An Ellipsoid Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 3
b = 2
c = 1
volume = (4.0 / 3.0) * math.pi * a * b * c
surface = 4 * math.pi * ((a ** 1.6075 * b ** 1.6075 + a ** 1.6075 * c ** 1.6075 + b ** 1.6075 * c ** 1.6075) / 3.0) ** (1.0 / 1.6075)
print(f"Worked example: semi-axes {a}, {b} and {c} — volume {fmt(volume)}, surface area {fmt(surface)} (approximation).")
print(f"Equation: volume = (4/3) x pi x {a} x {b} x {c} = {fmt(volume)}.")
