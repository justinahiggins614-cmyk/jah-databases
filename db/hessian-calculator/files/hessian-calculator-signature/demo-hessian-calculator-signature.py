"""Demo program for the Hessian Calculator Database (hessian-calculator-signature).
Run: python3 demo-hessian-calculator-signature.py
The calculator computes from the numbers given.
"""
# hessian-calculator-signature record 1: What A Hessian Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 2
c = 3
d = 4
x = 1
y = 2
f_value = a * x * x * x + b * x * x * y + c * x * y * y + d * y * y * y
fxx = 6 * a * x + 2 * b * y
fxy = 2 * b * x + 2 * c * y
fyy = 2 * c * x + 6 * d * y
hessian_det = fxx * fyy - fxy * fxy
print(f"Worked example: coefficients {a}, {b}, {c}, {d} and point ({x}, {y}) — function value {fmt(f_value)}, second x derivative {fmt(fxx)}, mixed derivative {fmt(fxy)}, second y derivative {fmt(fyy)}, Hessian determinant {fmt(hessian_det)}.")
print(f"Equation: Hessian determinant = {fmt(fxx)} x {fmt(fyy)} - {fmt(fxy)}^2 = {fmt(hessian_det)}.")
