"""Demo program for the Pyramid Calculator Database (pyramid-calculator-signature).
Run: python3 demo-pyramid-calculator-signature.py
The calculator computes from the numbers given.
"""
# pyramid-calculator-signature record 1: What A Pyramid Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
b = 4
h = 6
slant = math.sqrt(h * h + (b / 2.0) ** 2)
volume = (b * b * h) / 3.0
surface = b * b + 2 * b * slant
print(f"Worked example: base side {b} and height {h} — slant height {fmt(slant)}, volume {fmt(volume)}, surface area {fmt(surface)}.")
print(f"Equation: volume = (1/3) x {b}^2 x {h} = {fmt(volume)}.")
