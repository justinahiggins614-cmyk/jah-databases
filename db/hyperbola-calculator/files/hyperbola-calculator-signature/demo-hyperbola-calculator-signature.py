"""Demo program for the Hyperbola Calculator Database (hyperbola-calculator-signature).
Run: python3 demo-hyperbola-calculator-signature.py
The calculator computes from the numbers given.
"""
# hyperbola-calculator-signature record 1: What A Hyperbola Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 3
b = 4
eccentricity = math.sqrt(1 + (b * b) / (a * a))
slope = b / a
focal = math.sqrt(a * a + b * b)
print(f"Worked example: semi-axes {a} and {b} — eccentricity {fmt(eccentricity)}, asymptote slope {fmt(slope)}, focal distance {fmt(focal)}.")
print(f"Equation: eccentricity = sqrt(1 + {b}^2 / {a}^2) = {fmt(eccentricity)}.")
