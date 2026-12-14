"""Demo program for the Differential Geometry Calculator Database (differential-geometry-calculator-signature).
Run: python3 demo-differential-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# differential-geometry-calculator-signature record 1: What A Differential Geometry Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
R = 3
p = 6.283185307179586
c_value = p / (2 * math.pi)
curvature = R / (R * R + c_value * c_value)
torsion = c_value / (R * R + c_value * c_value)
speed = math.sqrt(R * R + c_value * c_value)
print(f"Worked example: helix of radius {R} and pitch {p} per turn — pitch constant {fmt(c_value)}, curvature {fmt(curvature)}, torsion {fmt(torsion)}, speed {fmt(speed)}.")
print(f"Equation: curvature for radius {R} and pitch {p} = {fmt(curvature)}.")
