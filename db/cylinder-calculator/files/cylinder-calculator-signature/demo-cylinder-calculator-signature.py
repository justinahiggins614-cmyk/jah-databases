"""Demo program for the Cylinder Calculator Database (cylinder-calculator-signature).
Run: python3 demo-cylinder-calculator-signature.py
The calculator computes from the numbers given.
"""
# cylinder-calculator-signature record 1: What A Cylinder Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
r = 2
h = 5
volume = math.pi * r * r * h
lateral = 2 * math.pi * r * h
surface = 2 * math.pi * r * (r + h)
print(f"Worked example: radius {r} and height {h} — volume {fmt(volume)}, lateral area {fmt(lateral)}, surface area {fmt(surface)}.")
print(f"Equation: volume = pi x {r}^2 x {h} = {fmt(volume)}.")
