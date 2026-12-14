"""Demo program for the Algebraic Geometry Calculator Database (algebraic-geometry-calculator-signature).
Run: python3 demo-algebraic-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# algebraic-geometry-calculator-signature record 1: What An Algebraic Geometry Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 5
b = 3
area = math.pi * a * b
focal_distance = math.sqrt(abs(a * a - b * b))
eccentricity = focal_distance / max(a, b) if max(a, b) != 0 else 0
perimeter = math.pi * (3 * (a + b) - math.sqrt((3 * a + b) * (a + 3 * b)))
print(f"Worked example: ellipse of axes {a} and {b} — area {fmt(area)}, eccentricity {fmt(eccentricity)}, focal distance {fmt(focal_distance)}, perimeter {fmt(perimeter)}.")
print(f"Equation: area = pi x {a} x {b} = {fmt(area)}.")
