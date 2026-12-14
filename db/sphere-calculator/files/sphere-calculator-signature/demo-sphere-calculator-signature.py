"""Demo program for the Sphere Calculator Database (sphere-calculator-signature).
Run: python3 demo-sphere-calculator-signature.py
The calculator computes from the numbers given.
"""
# sphere-calculator-signature record 1: What A Sphere Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
r = 1
volume = (4.0 / 3.0) * math.pi * r ** 3
surface = 4 * math.pi * r * r
print(f"Worked example: radius {r} — volume {fmt(volume)}, surface area {fmt(surface)}.")
print(f"Equation: volume = (4/3) x pi x {r}^3 = {fmt(volume)}.")
