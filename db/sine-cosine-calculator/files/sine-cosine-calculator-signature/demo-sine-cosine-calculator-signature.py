"""Demo program for the Sine Calculator + Cosine Calculator Mix Database (sine-cosine-calculator-signature).
Run: python3 demo-sine-cosine-calculator-signature.py
The calculator computes from the numbers given.
"""
# sine-cosine-calculator-signature record 1: What A Sine Calculator + Cosine Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
angle_deg = 30
angle_rad = math.radians(angle_deg)
sine = math.sin(angle_rad)
cosine = math.cos(angle_rad)
tangent = math.tan(angle_rad)
print(f"Worked example: angle {angle_deg} degrees — sine {fmt(sine)}, cosine {fmt(cosine)}, tangent {fmt(tangent)}, angle {fmt(angle_rad)} radians.")
print(f"Equation: sine of {angle_deg} degrees = {fmt(sine)}.")
