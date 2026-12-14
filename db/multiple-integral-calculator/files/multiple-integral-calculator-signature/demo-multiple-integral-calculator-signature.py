"""Demo program for the Multiple Integral Calculator Database (multiple-integral-calculator-signature).
Run: python3 demo-multiple-integral-calculator-signature.py
The calculator computes from the numbers given.
"""
# multiple-integral-calculator-signature record 1: What A Multiple Integral Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 4
b = 0
c = 0
d = 0
p = 2
q = 3
term_xy = a * p * p * q * q / 4
term_x = b * p * p * q / 2
term_y = c * p * q * q / 2
term_const = d * p * q
integral = term_xy + term_x + term_y + term_const
print(f"Worked example: coefficients {a}, {b}, {c}, and {d} with sides {p} and {q} — integral {fmt(integral)}, mixed term {fmt(term_xy)}, x term {fmt(term_x)}, y term {fmt(term_y)}, constant term {fmt(term_const)}.")
print(f"Equation: integral = {fmt(term_xy)} + {fmt(term_x)} + {fmt(term_y)} + {fmt(term_const)} = {fmt(integral)}.")
