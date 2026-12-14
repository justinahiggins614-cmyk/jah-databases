"""Demo program for the Multivariable Calculus Calculator Database (multivariable-calculus-calculator-signature).
Run: python3 demo-multivariable-calculus-calculator-signature.py
The calculator computes from the numbers given.
"""
# multivariable-calculus-calculator-signature record 1: What A Multivariable Calculus Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 2
c = 3
x = 1
y = 2
f_value = a * x * x + b * x * y + c * y * y
partial_x = 2 * a * x + b * y
partial_y = b * x + 2 * c * y
laplacian = 2 * a + 2 * c
hessian_det = 4 * a * c - b * b
print(f"Worked example: coefficients {a}, {b}, {c} and point ({x}, {y}) — function value {fmt(f_value)}, partial x {fmt(partial_x)}, partial y {fmt(partial_y)}, Laplacian {fmt(laplacian)}, Hessian determinant {fmt(hessian_det)}.")
print(f"Equation: partial x = 2 x {a} x {x} + {b} x {y} = {fmt(partial_x)}.")
