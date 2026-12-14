"""Demo program for the Torus Calculator Database (torus-calculator-signature).
Run: python3 demo-torus-calculator-signature.py
The calculator computes from the numbers given.
"""
# torus-calculator-signature record 1: What A Torus Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
R = 3
r = 1
volume = 2 * math.pi * math.pi * R * r * r
surface = 4 * math.pi * math.pi * R * r
print(f"Worked example: major radius {R} and minor radius {r} — volume {fmt(volume)}, surface area {fmt(surface)}.")
print(f"Equation: volume = 2 x pi^2 x {R} x {r}^2 = {fmt(volume)}.")
