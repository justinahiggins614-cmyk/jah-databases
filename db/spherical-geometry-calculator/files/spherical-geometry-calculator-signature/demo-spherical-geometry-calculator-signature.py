"""Demo program for the Spherical Geometry Calculator Database (spherical-geometry-calculator-signature).
Run: python3 demo-spherical-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# spherical-geometry-calculator-signature record 1: What A Spherical Geometry Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
R = 5
theta = 60
surface_area = 4 * math.pi * R * R
volume = 4 / 3 * math.pi * R * R * R
great_circle_distance = R * theta * math.pi / 180
chord_length = 2 * R * math.sin(theta * math.pi / 360)
print(f"Worked example: sphere of radius {R} and central angle {theta} degrees — surface area {fmt(surface_area)}, volume {fmt(volume)}, great-circle distance {fmt(great_circle_distance)}, chord length {fmt(chord_length)}.")
print(f"Equation: great-circle distance = {R} x pi x {theta} / 180 = {fmt(great_circle_distance)}.")
