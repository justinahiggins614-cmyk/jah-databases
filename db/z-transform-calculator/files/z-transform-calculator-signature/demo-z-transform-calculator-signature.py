"""Demo program for the Z-Transform Calculator Database (z-transform-calculator-signature).
Run: python3 demo-z-transform-calculator-signature.py
The calculator computes from the numbers given.
"""
# z-transform-calculator-signature record 1: What A Z-Transform Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
A = 1
B = 2
C = 3
z = 2
term0 = A
term1 = B / z
term2 = C / (z * z)
x_value = term0 + term1 + term2
print(f"Worked example: terms {A}, {B}, and {C} at point {z} — transform value {fmt(x_value)}, first term {fmt(term0)}, second term {fmt(term1)}, third term {fmt(term2)}.")
print(f"Equation: transform value = {A} + {B} / {z} + {C} / {z}^2 = {fmt(x_value)}.")
