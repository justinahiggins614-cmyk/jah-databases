"""Demo program for the Circle Calculator Database (circle-calculator-signature).
Run: python3 demo-circle-calculator-signature.py
The calculator computes from the numbers given.
"""
# circle-calculator-signature record 1: What A Circle Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
r = 1
diameter = 2 * r
circumference = 2 * math.pi * r
area = math.pi * r * r
print(f"Worked example: radius {r} — diameter {fmt(diameter)}, circumference {fmt(circumference)}, area {fmt(area)}.")
print(f"Equation: area = pi x {r}^2 = {fmt(area)}.")
