"""Demo program for the Quadratic Equation Solver + Factoring Calculator Mix Database (quadratic-equation-factoring-calculator-signature).
Run: python3 demo-quadratic-equation-factoring-calculator-signature.py
The calculator computes from the numbers given.
"""
# quadratic-equation-factoring-calculator-signature record 1: What A Quadratic Equation Solver + Factoring Calculator Mix Is
import math
import datetime
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 5
c = 6
discriminant = b ** 2 - 4 * a * c
root1 = (-b + math.sqrt(discriminant)) / (2 * a)
root2 = (-b - math.sqrt(discriminant)) / (2 * a)
vertex_x = -b / (2 * a)
print(f"Worked example: coefficients {a}, {b} and {c} — discriminant {fmt(discriminant)}, first root {fmt(root1)}, second root {fmt(root2)}, vertex x {fmt(vertex_x)}.")
print(f"Equation: discriminant = {b}^2 - 4 x {a} x {c} = {fmt(discriminant)}.")
