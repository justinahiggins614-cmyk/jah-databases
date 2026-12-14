"""Demo program for the Optimization Calculator Database (optimization-calculator-signature).
Run: python3 demo-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# optimization-calculator-signature record 1: What An Optimization Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 2
c = 3
x0 = 1
h = 0.5
vertex_x = -b / (2 * a)
min_value = c - b * b / (4 * a)
gd_x1 = x0 - h * (2 * a * x0 + b)
gd_value = a * gd_x1 * gd_x1 + b * gd_x1 + c
print(f"Worked example: coefficients {a}, {b}, {c}, start {x0} and step {h} — vertex {fmt(vertex_x)}, minimum value {fmt(min_value)}, first descent step {fmt(gd_x1)}, descent value {fmt(gd_value)}.")
print(f"Equation: vertex = -{b} / (2 x {a}) = {fmt(vertex_x)}.")
