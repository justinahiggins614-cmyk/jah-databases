"""Demo program for the Coordinate Geometry Calculator Database (coordinate-geometry-calculator-signature).
Run: python3 demo-coordinate-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# coordinate-geometry-calculator-signature record 1: What A Coordinate Geometry Calculator Is
import math
import statistics
def fmt(v):
    if isinstance(v, list):
        return ", ".join(fmt(x) for x in v)
    return f"{v:.5f}" if isinstance(v, float) else str(v)
x1 = 0
y1 = 0
x2 = 3
y2 = 4
distance = math.hypot(x2 - x1, y2 - y1)
midpoint_x = (x1 + x2) / 2
midpoint_y = (y1 + y2) / 2
slope = (y2 - y1) / (x2 - x1)
print(f"Worked example: points ({x1}, {y1}) and ({x2}, {y2}) — distance {fmt(distance)}, midpoint x {fmt(midpoint_x)}, midpoint y {fmt(midpoint_y)}, slope {fmt(slope)}.")
print(f"Equation: distance = sqrt(({x2} - {x1}) squared + ({y2} - {y1}) squared) = {fmt(distance)}.")
