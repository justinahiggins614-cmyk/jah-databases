"""Demo program for the Sine Calculator Database (sine-calculator-signature).
Run: python3 demo-sine-calculator-signature.py
The calculator computes from the numbers given.
"""
# sine-calculator-signature record 1: What A Sine Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
theta = 30
sine = math.sin(theta * math.pi / 180)
radians = theta * math.pi / 180
cosine = math.cos(theta * math.pi / 180)
print(f"Worked example: angle {theta} degrees — sine {fmt(sine)}, angle in radians {fmt(radians)}, cosine {fmt(cosine)}.")
print(f"Equation: sine = sin({theta} degrees) = {fmt(sine)}.")
