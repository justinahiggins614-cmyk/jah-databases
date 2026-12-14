"""Demo program for the Euclidean Geometry Calculator Database (euclidean-geometry-calculator-signature).
Run: python3 demo-euclidean-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# euclidean-geometry-calculator-signature record 1: What A Euclidean Geometry Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
r = 5
theta = 90
area = math.pi * r * r
circumference = 2 * math.pi * r
sector_area = theta / 360 * math.pi * r * r
arc_length = theta / 360 * 2 * math.pi * r
print(f"Worked example: circle of radius {r} and angle {theta} degrees — area {fmt(area)}, circumference {fmt(circumference)}, sector area {fmt(sector_area)}, arc length {fmt(arc_length)}.")
print(f"Equation: area = pi x {r}^2 = {fmt(area)}.")
