"""Demo program for the Linear Transformation Calculator Database (linear-transformation-calculator-signature).
Run: python3 demo-linear-transformation-calculator-signature.py
The calculator computes from the numbers given.
"""
# linear-transformation-calculator-signature record 1: What A Linear Transformation Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
b = 2
c = 3
d = 4
u = 5
v = 6
image_x = a * u + b * v
image_y = c * u + d * v
determinant = a * d - b * c
trace = a + d
print(f"Worked example: matrix [[{a}, {b}], [{c}, {d}]] and vector ({u}, {v}) — image x {fmt(image_x)}, image y {fmt(image_y)}, determinant {fmt(determinant)}, trace {fmt(trace)}.")
print(f"Equation: image = ({a} x {u} + {b} x {v}, {c} x {u} + {d} x {v}) = ({fmt(image_x)}, {fmt(image_y)}).")
