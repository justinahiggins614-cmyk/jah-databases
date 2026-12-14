"""Demo program for the Non-Euclidean Geometry Calculator Database (non-euclidean-geometry-calculator-signature).
Run: python3 demo-non-euclidean-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# non-euclidean-geometry-calculator-signature record 1: What A Non-Euclidean Geometry Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
A = 90
B = 90
C = 90
R = 1
angle_sum = A + B + C
excess_deg = angle_sum - 180
excess_rad = excess_deg * math.pi / 180
area = excess_rad * R * R
print(f"Worked example: spherical triangle of angles {A}, {B}, and {C} degrees on a sphere of radius {R} — angle sum {fmt(angle_sum)}, excess in degrees {fmt(excess_deg)}, excess in radians {fmt(excess_rad)}, area {fmt(area)}.")
print(f"Equation: excess = {A} + {B} + {C} - 180 = {fmt(excess_deg)}.")
