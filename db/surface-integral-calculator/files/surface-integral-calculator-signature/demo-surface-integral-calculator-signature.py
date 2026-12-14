"""Demo program for the Surface Integral Calculator Database (surface-integral-calculator-signature).
Run: python3 demo-surface-integral-calculator-signature.py
The calculator computes from the numbers given.
"""
# surface-integral-calculator-signature record 1: What A Surface Integral Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 2
c = 3
square_integral = a / 2 + b / 2 + c
sphere_flux = 4 * math.pi * (a + b + c) / 3
average_value = square_integral
divergence = a + b + c
print(f"Worked example: coefficients {a}, {b} and {c} — square integral {fmt(square_integral)}, sphere flux {fmt(sphere_flux)}, average value {fmt(average_value)}, divergence {fmt(divergence)}.")
print(f"Equation: square integral = {a} / 2 + {b} / 2 + {c} = {fmt(square_integral)}.")
