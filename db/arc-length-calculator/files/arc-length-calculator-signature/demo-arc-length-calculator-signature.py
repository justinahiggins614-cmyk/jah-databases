"""Demo program for the Arc Length Calculator Database (arc-length-calculator-signature).
Run: python3 demo-arc-length-calculator-signature.py
The calculator computes from the numbers given.
"""
# arc-length-calculator-signature record 1: What An Arc Length Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
r = 5
theta = 60
arc = r * theta * math.pi / 180
chord = 2 * r * math.sin(theta * math.pi / 360)
sector = 0.5 * r * r * theta * math.pi / 180
print(f"Worked example: radius {r} and angle {theta} degrees — arc length {fmt(arc)}, chord length {fmt(chord)}, sector area {fmt(sector)}.")
print(f"Equation: arc length = {r} x {theta} x pi / 180 = {fmt(arc)}.")
