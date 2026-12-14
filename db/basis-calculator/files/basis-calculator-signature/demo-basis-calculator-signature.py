"""Demo program for the Basis Calculator Database (basis-calculator-signature).
Run: python3 demo-basis-calculator-signature.py
The calculator computes from the numbers given.
"""
# basis-calculator-signature record 1: What A Basis Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 0
c = 0
d = 1
determinant = a * d - b * c
area = abs(determinant)
v1_length = math.sqrt(a * a + b * b)
v2_length = math.sqrt(c * c + d * d)
is_basis = 1 if determinant != 0 else 0
print(f"Worked example: vectors ({a}, {b}) and ({c}, {d}) — determinant {fmt(determinant)}, area {fmt(area)}, first length {fmt(v1_length)}, second length {fmt(v2_length)}, basis indicator {fmt(is_basis)}.")
print(f"Equation: determinant = {a} x {d} - {b} x {c} = {fmt(determinant)}.")
