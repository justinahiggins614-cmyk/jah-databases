"""Demo program for the Plane Geometry Calculator Database (plane-geometry-calculator-signature).
Run: python3 demo-plane-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# plane-geometry-calculator-signature record 1: What A Plane Geometry Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
b = 6
h = 4
s1 = 5
s2 = 5
area = 0.5 * b * h
perimeter = b + s1 + s2
semiperimeter = (b + s1 + s2) / 2
inradius = area / semiperimeter if semiperimeter != 0 else 0
print(f"Worked example: triangle of base {b}, height {h}, and sides {s1} and {s2} — area {fmt(area)}, perimeter {fmt(perimeter)}, semi-perimeter {fmt(semiperimeter)}, inradius {fmt(inradius)}.")
print(f"Equation: area = 0.5 x {b} x {h} = {fmt(area)}.")
