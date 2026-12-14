"""Demo program for the Distance Calculator Database (distance-calculator-signature).
Run: python3 demo-distance-calculator-signature.py
The calculator computes from the numbers given.
"""
# distance-calculator-signature record 1: The Distance Calculator at Work
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
x1 = 0
y1 = 0
x2 = 3
y2 = 4
distance = math.hypot(x2 - x1, y2 - y1)
dx = x2 - x1
dy = y2 - y1
print(f"Worked example: points ({x1}, {y1}) and ({x2}, {y2}) — distance {fmt(distance)}, horizontal gap {fmt(dx)}, vertical gap {fmt(dy)}.")
print(f"Equation: distance = sqrt(({x2}-{x1})^2 + ({y2}-{y1})^2) = {fmt(distance)}.")
