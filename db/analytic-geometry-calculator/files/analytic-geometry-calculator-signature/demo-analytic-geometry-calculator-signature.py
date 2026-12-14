"""Demo program for the Analytic Geometry Calculator Database (analytic-geometry-calculator-signature).
Run: python3 demo-analytic-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# analytic-geometry-calculator-signature record 1: What A Analytic Geometry Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
x1 = 1
y1 = 2
x2 = 4
y2 = 6
dx = x2 - x1
dy = y2 - y1
distance = math.sqrt(dx * dx + dy * dy)
midpoint_x = (x1 + x2) / 2
midpoint_y = (y1 + y2) / 2
print(f"Worked example: points ({x1}, {y1}) and ({x2}, {y2}) — distance {fmt(distance)}, midpoint x {fmt(midpoint_x)}, midpoint y {fmt(midpoint_y)}, difference in x {fmt(dx)}, difference in y {fmt(dy)}.")
print(f"Equation: distance = sqrt(({x2} - {x1})^2 + ({y2} - {y1})^2) = {fmt(distance)}.")
