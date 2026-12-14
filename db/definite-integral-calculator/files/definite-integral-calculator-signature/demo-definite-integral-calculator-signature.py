"""Demo program for the Definite Integral Calculator Database (definite-integral-calculator-signature).
Run: python3 demo-definite-integral-calculator-signature.py
The calculator computes from the numbers given.
"""
# definite-integral-calculator-signature record 1: What A Definite Integral Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 3
b = 0
c = 0
p = 0
w = 2
f_at_q = a * (p + w) * (p + w) * (p + w) / 3 + b * (p + w) * (p + w) / 2 + c * (p + w)
f_at_p = a * p * p * p / 3 + b * p * p / 2 + c * p
integral = f_at_q - f_at_p
average = integral / w
print(f"Worked example: coefficients {a}, {b}, and {c}, lower limit {p}, and width {w} — integral {fmt(integral)}, upper value {fmt(f_at_q)}, lower value {fmt(f_at_p)}, average value {fmt(average)}.")
print(f"Equation: integral = F({p} + {w}) - F({p}) = {fmt(integral)}.")
