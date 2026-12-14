"""Demo program for the Hemisphere Calculator Database (hemisphere-calculator-signature).
Run: python3 demo-hemisphere-calculator-signature.py
The calculator computes from the numbers given.
"""
# hemisphere-calculator-signature record 1: What A Hemisphere Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
r = 2
volume = (2.0 / 3.0) * math.pi * r ** 3
curved = 2 * math.pi * r * r
total = 3 * math.pi * r * r
print(f"Worked example: radius {r} — volume {fmt(volume)}, curved surface area {fmt(curved)}, total surface area {fmt(total)}.")
print(f"Equation: volume = (2/3) x pi x {r}^3 = {fmt(volume)}.")
