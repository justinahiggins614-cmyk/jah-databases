"""Demo program for the Hyperbolic Geometry Calculator Database (hyperbolic-geometry-calculator-signature).
Run: python3 demo-hyperbolic-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# hyperbolic-geometry-calculator-signature record 1: What A Hyperbolic Geometry Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
r = 1
circumference = 2 * math.pi * math.sinh(r)
area = 2 * math.pi * (math.cosh(r) - 1)
diameter = 2 * r
excess_area = area - math.pi * r * r
print(f"Worked example: hyperbolic circle of radius {r} on a plane of curvature minus one — circumference {fmt(circumference)}, area {fmt(area)}, diameter {fmt(diameter)}, excess area {fmt(excess_area)}.")
print(f"Equation: circumference = 2 x pi x sinh({r}) = {fmt(circumference)}.")
