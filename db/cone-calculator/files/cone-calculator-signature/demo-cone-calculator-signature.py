"""Demo program for the Cone Calculator Database (cone-calculator-signature).
Run: python3 demo-cone-calculator-signature.py
The calculator computes from the numbers given.
"""
# cone-calculator-signature record 1: What A Cone Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
r = 3
h = 4
slant = math.sqrt(r * r + h * h)
volume = (math.pi * r * r * h) / 3.0
surface = math.pi * r * (r + slant)
print(f"Worked example: radius {r} and height {h} — slant height {fmt(slant)}, volume {fmt(volume)}, surface area {fmt(surface)}.")
print(f"Equation: slant height = sqrt({r}^2 + {h}^2) = {fmt(slant)}.")
